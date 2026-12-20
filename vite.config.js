import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig({
 plugins:[react()],
 base: process.env.VITE_GITHUB_PAGES === 'true' ? `/${process.env.GITHUB_REPOSITORY?.split('/')[1] || 'biblioteca-alonso-guzman-PFY2202'}/` : '/',
 server:{host:'0.0.0.0',proxy:{'/api':'http://127.0.0.1:3001','/graphql':'http://127.0.0.1:3001'}},
 preview:{proxy:{'/api':'http://127.0.0.1:3001','/graphql':'http://127.0.0.1:3001'}}
});
