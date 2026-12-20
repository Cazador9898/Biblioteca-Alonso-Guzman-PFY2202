import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const vite=fileURLToPath(new URL('../node_modules/vite/bin/vite.js',import.meta.url));
const result=spawnSync(process.execPath,[vite,'build'],{stdio:'inherit',env:{...process.env,VITE_GITHUB_PAGES:'true',GITHUB_REPOSITORY:process.env.GITHUB_REPOSITORY||'Cazador9898/biblioteca-alonso-guzman-PFY2202'}});
if(result.error) console.error(result.error.message);
process.exit(result.status??1);
