import { execFileSync } from 'node:child_process'
import { cpSync, mkdirSync, rmSync } from 'node:fs'

rmSync('dist', { recursive: true, force: true })
mkdirSync('dist', { recursive: true })
const npm=process.platform==='win32'?'npm.cmd':'npm'
const frontends=['tp1','tp2','tp3','tp4','tp5','tp6','tp7','portfolio']
for(const app of frontends){
  console.log(`Building ${app}...`)
  execFileSync(npm,['run','build','-w',`@workshop/${app}`,'--','--base',`/${app}/`,'--outDir',`../../dist/${app}`],{stdio:'inherit',env:{...process.env,VITE_BASE_PATH:`/${app}`}})
}
// Reels is published as /social/ instead of /reels/.
execFileSync(npm,['run','build','-w','@workshop/reels','--','--base','/social/','--outDir','../../dist/social'],{stdio:'inherit',env:{...process.env,VITE_BASE_PATH:'/social/'}})
cpSync('apps/portal','dist',{recursive:true})
// TP8 and MERN backends run separately with Docker Compose; neither is deployed to Vercel.
