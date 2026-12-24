// Workers Builds may keep using its default preview command despite a saved
// custom command. Create a root config only in the transient preview checkout.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const branch=process.env.WORKERS_CI_BRANCH;
if(process.env.WORKERS_CI!=="1"||!branch||branch==="main"){
  console.log("Skipping preview-only Wrangler configuration");
}else{
  const root=process.cwd(),output=resolve(root,"wrangler.toml");
  if(["wrangler.toml","wrangler.json","wrangler.jsonc"].some(name=>existsSync(resolve(root,name))))
    throw new Error("Refusing to overwrite an existing root Wrangler configuration");
  if(!existsSync(resolve(root,"public","index.html")))
    throw new Error("Quartz output is missing; run the website build first");
  const template=readFileSync(resolve(root,"scripts/site-preview.wrangler.toml"),"utf8");
  const sourcePath='directory = "../public"';
  if(!template.includes(sourcePath)||!/^\[previews\]\s*$/m.test(template))
    throw new Error("Unexpected preview configuration template");
  const config=template.replace(sourcePath,'directory = "./public"');
  writeFileSync(output,config,{flag:"wx"});
  console.log(`Prepared temporary preview configuration for ${branch}; production is unaffected`);
}
