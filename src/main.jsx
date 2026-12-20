import React from 'react';
import {createRoot} from 'react-dom/client';
import {Provider} from 'react-redux';
import {BrowserRouter,HashRouter} from 'react-router-dom';
import {store} from './store/index.js';
import App from './App.jsx';
import {runtimeEnv} from './config/runtimeEnv.js';
import './styles.css';

const pagesMode=runtimeEnv.VITE_GITHUB_PAGES==='true';
const base=runtimeEnv.BASE_URL||'/';
async function setupBrowserMock(){
 if(!pagesMode)return;
 if(!('serviceWorker' in navigator)){console.warn('Navegador sin Service Worker: se utilizará copia JSON como respaldo.');return;}
 try{
  await navigator.serviceWorker.register(`${base}graphql-worker.js`,{scope:base});
  await navigator.serviceWorker.ready;
  if(!navigator.serviceWorker.controller){
   await new Promise(resolve=>{
    let completed=false;
    const done=()=>{if(completed)return;completed=true;navigator.serviceWorker.removeEventListener('controllerchange',done);resolve();};
    navigator.serviceWorker.addEventListener('controllerchange',done);
    setTimeout(done,2500);
   });
  }
 }catch(error){console.warn('Mock Service Worker no disponible: usando copia JSON.',error);}
}
setupBrowserMock().finally(()=>{
 const Router=pagesMode?HashRouter:BrowserRouter;
 createRoot(document.getElementById('root')).render(<React.StrictMode><Provider store={store}><Router><App/></Router></Provider></React.StrictMode>);
});
