import assert from "node:assert/strict";
import {mkdtempSync,mkdirSync,writeFileSync,readFileSync,copyFileSync,existsSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {fileURLToPath} from "node:url";
import {spawnSync} from "node:child_process";
const root=mkdtempSync(join(tmpdir(),"columbina-preview-"));
const script=fileURLToPath(new URL("./prepare-site-preview.mjs",import.meta.url));
mkdirSync(join(root,"scripts"));mkdirSync(join(root,"public"));
copyFileSync(fileURLToPath(new URL("./site-preview.wrangler.toml",import.meta.url)),join(root,"scripts","site-preview.wrangler.toml"));
writeFileSync(join(root,"public","index.html"),"test");
const cfg=join(root,"wrangler.toml");
function run(branch,cloudflare="1"){
  return spawnSync(process.execPath,[script],{cwd:root,env:{...process.env,WORKERS_CI:cloudflare,WORKERS_CI_BRANCH:branch},encoding:"utf8"});
}
try{
  assert.equal(run("main").status,0);assert(!existsSync(cfg));
  assert.equal(run("feature/custom-pdf-export","0").status,0);assert(!existsSync(cfg));
  assert.equal(run("").status,0);assert(!existsSync(cfg));
  const preview=run("feature/custom-pdf-export");assert.equal(preview.status,0,preview.stderr);
  const contents=readFileSync(cfg,"utf8");assert(contents.includes('directory = "./public"'));assert(contents.includes("[previews]"));
  assert.notEqual(run("feature/custom-pdf-export").status,0);assert.equal(readFileSync(cfg,"utf8"),contents);
  assert.equal(run("main").status,0);assert.equal(readFileSync(cfg,"utf8"),contents);
  console.log("Preview-only config: main/local skip, preview creation, and overwrite prevention passed.");
}finally{rmSync(root,{recursive:true,force:true});}
