import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const cwd=fileURLToPath(new URL('../',import.meta.url));
const processes=[spawn(process.execPath,['server/mock-api.mjs'],{cwd,stdio:'inherit'}),spawn(process.execPath,['node_modules/vite/bin/vite.js','--host','0.0.0.0'],{cwd,stdio:'inherit'})];
let stopped=false;
function stop(){if(stopped)return;stopped=true;processes.forEach(p=>p.kill());}
processes.forEach(p=>{p.on('error',e=>{console.error(e);stop();process.exitCode=1;});p.on('exit',code=>{if(!stopped&&code!==0){stop();process.exitCode=code??1;}});});
process.on('SIGINT',stop);process.on('SIGTERM',stop);
