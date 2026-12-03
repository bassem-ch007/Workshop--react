import { execFileSync } from 'node:child_process'
import { cpSync, mkdirSync, rmSync } from 'node:fs'

rmSync('dist', { recursive: true, force: true })
mkdirSync('dist', { recursive: true })
const npm=process.platform==='win32'?'npm.cmd':'npm'
const frontends=['tp1','tp2','tp3','tp4','tp5','tp6','tp7','mern','reels','portfolio']
for(const app of frontends){
  console.log(`Building ${app}...`)
  execFileSync(npm,['run','build','-w',`@workshop/${app}`,'--','--base',`/${app}/`,'--outDir',`../../dist/${app}`],{stdio:'inherit',env:{...process.env,VITE_BASE_PATH:`/${app}`}})
}
cpSync('apps/portal','dist',{recursive:true})
// TP8 requires Node and EJS. Publish an explanatory static entry point, not a fake API.
mkdirSync('dist/tp8',{recursive:true})
cpSync('apps/tp8/public/index.html','dist/tp8/index.html')
