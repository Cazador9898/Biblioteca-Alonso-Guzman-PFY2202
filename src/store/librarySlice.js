import {createAsyncThunk,createSlice} from '@reduxjs/toolkit';
import {fetchBooks,fetchGenres,fetchSummary,fetchBookDetail,fetchUsers,fetchUserDetail} from '../services/api.js';
export const loadLibrary=createAsyncThunk('library/loadLibrary',async()=>{
 const [books,genres,stats]=await Promise.all([fetchBooks(),fetchGenres(),fetchSummary()]);
 return {books,genres,stats};
},{condition:(_,api)=>api.getState().library.catalogStatus==='idle'});
export const loadBook=createAsyncThunk('library/loadBook',fetchBookDetail);
export const loadUsers=createAsyncThunk('library/loadUsers',fetchUsers,{condition:(_,api)=>api.getState().library.usersStatus==='idle'});
export const loadUser=createAsyncThunk('library/loadUser',fetchUserDetail);
const initialState={books:[],genres:[],stats:null,genre:'Todos',query:'',catalogStatus:'idle',catalogError:null,
 book:null,bookStatus:'idle',bookError:null,users:[],usersStatus:'idle',usersError:null,
 user:null,userStatus:'idle',userError:null};
const librarySlice=createSlice({name:'library',initialState,reducers:{
 setGenre:(state,action)=>{state.genre=action.payload;},
 setSearch:(state,action)=>{state.query=action.payload;},
 resetFilters:state=>{state.genre='Todos';state.query='';},
 resetBook:state=>{state.book=null;state.bookStatus='idle';state.bookError=null;},
 resetUser:state=>{state.user=null;state.userStatus='idle';state.userError=null;},
 retryLibrary:state=>{state.catalogStatus='idle';state.catalogError=null;},
 retryUsers:state=>{state.usersStatus='idle';state.usersError=null;},
 },extraReducers:builder=>{
  builder.addCase(loadLibrary.pending,state=>{state.catalogStatus='loading';state.catalogError=null;});
  builder.addCase(loadLibrary.fulfilled,(state,action)=>{Object.assign(state,action.payload);state.catalogStatus='succeeded';});
  builder.addCase(loadLibrary.rejected,(state,action)=>{if(action.meta.condition)return;state.catalogStatus='failed';state.catalogError=action.error.message;});
  builder.addCase(loadBook.pending,state=>{state.bookStatus='loading';state.book=null;state.bookError=null;});
  builder.addCase(loadBook.fulfilled,(state,action)=>{state.book=action.payload;state.bookStatus='succeeded';});
  builder.addCase(loadBook.rejected,(state,action)=>{state.bookStatus='failed';state.bookError=action.error.message;});
  builder.addCase(loadUsers.pending,state=>{state.usersStatus='loading';state.usersError=null;});
  builder.addCase(loadUsers.fulfilled,(state,action)=>{state.users=action.payload;state.usersStatus='succeeded';});
  builder.addCase(loadUsers.rejected,(state,action)=>{if(action.meta.condition)return;state.usersStatus='failed';state.usersError=action.error.message;});
  builder.addCase(loadUser.pending,state=>{state.userStatus='loading';state.user=null;state.userError=null;});
  builder.addCase(loadUser.fulfilled,(state,action)=>{state.user=action.payload;state.userStatus='succeeded';});
  builder.addCase(loadUser.rejected,(state,action)=>{state.userStatus='failed';state.userError=action.error.message;});
 }});
export const {setGenre,setSearch,resetFilters,resetBook,resetUser,retryLibrary,retryUsers}=librarySlice.actions;
export const libraryReducer=librarySlice.reducer;
export const selectVisibleBooks=state=>{
 const {books,genre,query}=state.library;
 const q=query.trim().toLocaleLowerCase('es');
 const counters={};
 return books.filter(book=>{
  if(genre!=='Todos'&&book.genero!==genre)return false;
  if(q&&!`${book.titulo} ${book.autor} ${book.isbn}`.toLocaleLowerCase('es').includes(q))return false;
  counters[book.genero]=(counters[book.genero]||0)+1;
  return counters[book.genero]<=10;
 });
};
