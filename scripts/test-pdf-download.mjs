import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const html=readFileSync(new URL("../quartz/static/pdf-export/index.html",import.meta.url),"utf8");
const code=html.slice(html.indexOf("function releaseFile()"),html.indexOf("async function exportPDF()"));
assert(code.includes("async function shareFile()"));
let shared, clicked, revoked, noticeCount=0;
const navigator={canShare:({files})=>files[0] instanceof File,share:async data=>{shared=data}};
const ctx=vm.createContext({Blob,File,navigator,URL:{revokeObjectURL:url=>revoked=url},
  $:()=>({value:"Columbina 笔记.pdf"}),document:{createElement:()=>({click(){clicked=this},remove(){}}),body:{append(){}}},
  fileUrl:"blob:fixture",fileBlob:new Blob(["%PDF-test"],{type:"application/pdf"}),state:"success",order:["chapter"],saveNotice:"",
  renderNotice:()=>noticeCount++});
vm.runInContext(code,ctx);
assert.equal(vm.runInContext("canShareFile()",ctx),true);
await vm.runInContext("shareFile()",ctx);
assert.equal(shared.files[0].name,"Columbina 笔记.pdf");
assert.equal(shared.files[0].type,"application/pdf");
assert.equal(await shared.files[0].text(),"%PDF-test");
navigator.share=async()=>{throw Object.assign(new Error("cancel"),{name:"AbortError"})};
await vm.runInContext("shareFile()",ctx);
assert.equal(noticeCount,0);
navigator.share=async()=>{throw new Error("not supported")};
await vm.runInContext("shareFile()",ctx);
assert.equal(noticeCount,1);
assert.match(ctx.saveNotice,/系统分享不可用/);
navigator.canShare=()=>false;
assert.equal(vm.runInContext("canShareFile()",ctx),false);
vm.runInContext("download()",ctx);
assert.equal(clicked.href,"blob:fixture");assert.equal(clicked.download,"Columbina 笔记.pdf");
assert.match(html,/open.href=fileUrl;open.target='_blank'/);
vm.runInContext("releaseFile()",ctx);
assert.equal(revoked,"blob:fixture");assert.equal(ctx.fileBlob,null);assert.equal(ctx.state,"selected");
console.log("PDF download, file share, cancellation, fallback and cleanup passed");
