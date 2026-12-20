/** Reglas de consulta de la biblioteca, sin operaciones de escritura. */
export function activeLoans(data, bookId = null) {
  return data.prestamos.filter(p => p.estado === 'activo' && (!bookId || p.libroId === bookId));
}
export function listBooks(data, genre = '', search = '') {
  const term = search.trim().toLocaleLowerCase('es');
  return data.libros.filter(book => (!genre || genre === 'Todos' || book.genero === genre)
    && (!term || `${book.titulo} ${book.autor} ${book.isbn}`.toLocaleLowerCase('es').includes(term)))
    .map(book => {
      const loans = activeLoans(data, book.id);
      return {
        ...book,
        copiasPrestadas: loans.length,
        copiasDisponibles: Math.max(0, book.copiasTotales - loans.length),
        prestatarios: loans.map(p => ({
          id: p.usuarioId,
          nombre: data.usuarios.find(u => u.id === p.usuarioId)?.nombre ?? 'Usuario no disponible',
          fechaPrestamo: p.fechaPrestamo,
          fechaDevolucion: p.fechaDevolucion,
        })),
      };
    });
}
export function limitByGenre(books, max = 10) {
  const counts = {};
  return books.filter(book => {
    counts[book.genero] = (counts[book.genero] || 0) + 1;
    return counts[book.genero] <= max;
  });
}
export function getBook(data, id) {
  const book = listBooks(data).find(b => b.id === id);
  if (!book) return null;
  return {
    ...book,
    prestamosActivos: activeLoans(data, id).map(p => ({
      ...p,
      usuario: data.usuarios.find(u => u.id === p.usuarioId) ?? null,
    })),
  };
}
export function listUsers(data) {
  return data.usuarios.map(user => ({
    ...user,
    prestamosActivos: activeLoans(data).filter(p => p.usuarioId === user.id).map(p => ({
      ...p,
      libro: data.libros.find(b => b.id === p.libroId) ?? null,
    })),
  }));
}
export function getUser(data, id) {
  return listUsers(data).find(u => u.id === id) ?? null;
}
export function summary(data) {
  const books = listBooks(data);
  return {
    titulos: books.length,
    usuarios: data.usuarios.length,
    prestamosActivos: activeLoans(data).length,
    copiasDisponibles: books.reduce((total, book) => total + book.copiasDisponibles, 0),
    generos: data.generos.length,
  };
}
