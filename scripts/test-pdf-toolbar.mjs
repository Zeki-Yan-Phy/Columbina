import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

// Exercise the entry script without a browser, keeping the Quartz reader
// element and its original click handler intact across SPA navigation.
class Element {
  constructor(tag, document) {
    Object.assign(this, { tagName:tag, document, children:[], parent:null, attrs:{}, listeners:{}, className:"", hidden:false, style:{}, dataset:{}, rect:{left:260,right:292,top:20,bottom:54}, offsetWidth:184, offsetHeight:96, textContent:"" });
    this.classList={add:n=>{if(!this.className.split(" ").includes(n))this.className+=(this.className?" ":"")+n},remove:n=>{this.className=this.className.split(" ").filter(c=>c!==n).join(" ")},contains:n=>this.className.split(" ").includes(n)};
    if(tag==="iframe") this.contentWindow={};
    if(tag==="dialog")this.showModal=()=>{this.open=true};
  }
  get isConnected(){return this===this.document.documentElement||!!this.parent?.isConnected}
  append(...nodes){for(const n of nodes){n.remove();n.parent=this;this.children.push(n)}}
  remove(){if(this.parent){this.parent.children.splice(this.parent.children.indexOf(this),1);this.parent=null}}
  before(node){const p=this.parent,i=p.children.indexOf(this);node.remove();node.parent=p;p.children.splice(i,0,node)}
  after(node){const p=this.parent,i=p.children.indexOf(this);node.remove();node.parent=p;p.children.splice(i+1,0,node)}
  setAttribute(k,v){this.attrs[k]=String(v)}
  getAttribute(k){return this.attrs[k]??null}
  addEventListener(k,f){(this.listeners[k]??=[]).push(f)}
  emit(k,e={}){for(const f of this.listeners[k]??[])f({target:this,preventDefault(){},...e})}
  click(){this.emit("click")}
  focus(){this.document.activeElement=this;this.document.emit("focusin",{target:this})}
  contains(n){return n===this||this.children.some(x=>x.contains(n))}
  getBoundingClientRect(){return this.rect}
  querySelectorAll(s){const matches=x=>s==="button"?x.tagName==="button":s.startsWith(".")?x.classList.contains(s.slice(1)):x.tagName===s;return this.children.flatMap(x=>[...(matches(x)?[x]:[]),...x.querySelectorAll(s)])}
  querySelector(s){return this.querySelectorAll(s)[0]??null}
  closest(s){return this.classList.contains(s.slice(1))?this:this.parent?.closest(s)??null}
  set innerHTML(v){this.html=v}
  close(){this.open=false}
}
const document={listeners:{},readyState:"complete",activeElement:null,createElement(tag){return new Element(tag,this)},addEventListener(k,f){(this.listeners[k]??=[]).push(f)},emit(k,e={}){for(const f of this.listeners[k]??[])f({preventDefault(){},...e})}};
document.documentElement=document.createElement("html");document.head=document.createElement("head");document.body=document.createElement("body");document.documentElement.append(document.head,document.body);
let side,group,search,reader;
function page(hasReader=true,wrapped=false,standalone=false){
  side=document.createElement("aside");side.className="sidebar left";group=document.createElement("div");group.className="flex-component";search=document.createElement("div");search.className="search";if(wrapped){const slot=document.createElement("div");slot.append(search);group.append(slot)}else if(!standalone)group.append(search);
  reader=hasReader?document.createElement("button"):null;
  if(reader){reader.className="readermode";group.append(reader);reader.addEventListener("click",()=>{document.documentElement.setAttribute("reader-mode",document.documentElement.getAttribute("reader-mode")==="on"?"off":"on");document.emit("readermodechange")})}
  side.append(standalone?search:group);document.body.append(side);
}
page();
document.querySelector=s=>s===".sidebar.left .readermode"?reader:s===".sidebar.left .search"?search:document.documentElement.querySelector(s);
document.currentScript={src:"https://example.test/static/pdf-export/entry.js",dataset:{revision:"test-sha"}};
document.documentElement.setAttribute("reader-mode","off");
const location={origin:"https://example.test",pathname:"/mathematics/linear-algebra/vector-spaces"};
const window={innerWidth:320,innerHeight:640,listeners:{},addEventListener(k,f){(this.listeners[k]??=[]).push(f)},emit(k,e){for(const f of this.listeners[k]??[])f(e)}};
vm.runInNewContext(readFileSync(new URL("../quartz/static/pdf-export/entry.js",import.meta.url),"utf8"),{document,window,location,URL});
let host=group.children[1],toggle=host.children[0],menu=document.body.querySelector(".columbina-tools-menu");
assert.equal(host.className,"columbina-tools");assert.equal(group.children[2],reader);assert(reader.classList.contains("columbina-tools-native-reader"));assert(menu.hidden);
toggle.click();assert(!menu.hidden);assert.equal(toggle.getAttribute("aria-expanded"),"true");
assert(Number.parseFloat(menu.style.left)>=8);assert(Number.parseFloat(menu.style.left)+menu.offsetWidth<=window.innerWidth-8);
assert.equal(menu.children.length,2);const read=menu.children[0],pdf=menu.children[1];
assert.equal(read.getAttribute("aria-pressed"),"false");read.click();assert(menu.hidden);assert.equal(document.documentElement.getAttribute("reader-mode"),"on");
toggle.click();assert.equal(read.getAttribute("aria-pressed"),"true");read.click();assert.equal(document.documentElement.getAttribute("reader-mode"),"off");
toggle.click();document.emit("pointerdown",{target:side});assert(menu.hidden);
toggle.click();document.emit("keydown",{key:"Escape"});assert(menu.hidden);assert.equal(document.activeElement,toggle);
toggle.click();pdf.click();const modal=document.body.querySelector(".columbina-pdf-modal");assert(modal?.open);assert(menu.hidden);assert(new URL(modal.children[0].src).searchParams.get("chapter")==="mathematics/linear-algebra/vector-spaces");
window.emit("message",{source:modal.children[0].contentWindow,origin:location.origin,data:{type:"columbina-pdf-close"}});assert(!modal.isConnected);assert.equal(document.activeElement,toggle);
assert.equal(modal.children[0].allow,undefined);
for(const [platform,userAgent,expected] of [["iOS","Mozilla/5.0 (iPad) Safari",""],["Android","Mozilla/5.0 (Linux; Android 14) Quark","web-share"]]){
  window.navigator={userAgent,userAgentData:{platform}};
  toggle.click();pdf.click();const testModal=document.body.querySelector(".columbina-pdf-modal");
  assert.equal(testModal.children[0].allow||"",expected);
  window.emit("message",{source:testModal.children[0].contentWindow,origin:location.origin,data:{type:"columbina-pdf-close"}});assert(!testModal.isConnected);
}
document.emit("render");assert.equal(document.body.querySelectorAll(".columbina-tools-menu").length,1);
document.emit("prenav");assert(!host.isConnected);assert(!menu.isConnected);assert(!reader.classList.contains("columbina-tools-native-reader"));side.remove();
// Quartz SPA patches the head by removing everything without data-persist.
const style=document.head.querySelector("style");assert.equal(style.getAttribute("data-persist"),"true");assert(style.textContent.includes("var(--headerFont"));
for(const node of [...document.head.children])if(node.getAttribute("data-persist")===null)node.remove();
page(false,true);document.emit("nav");assert(style.isConnected);host=group.children[1];toggle=host.children[0];menu=document.body.querySelector(".columbina-tools-menu");assert.equal(menu.children.length,1);toggle.click();assert(!menu.hidden);
document.emit("prenav");assert.equal(document.body.querySelectorAll(".columbina-tools-menu").length,0);side.remove();
// A standalone search has no Quartz Flex wrapper; mount and unwrap it cleanly.
page(false,false,true);style.remove();document.emit("nav");assert(style.isConnected);
const row=side.children[0];assert.equal(row.className,"columbina-tools-search-row");assert.equal(row.children[0],search);assert.equal(row.children[1].className,"columbina-tools");
document.emit("prenav");assert.equal(side.children[0],search);assert(!row.isConnected);
side.remove();page();location.pathname="/custom-permalink";
const meta=document.createElement("meta");meta.setAttribute("content","new-science/new-course/中文 章节.md");
const previousQuery=document.querySelector;document.querySelector=s=>s==='meta[name="columbina-pdf-source"]'?meta:previousQuery(s);
document.emit("nav");host=group.children[1];toggle=host.children[0];menu=document.body.querySelector(".columbina-tools-menu");
toggle.click();menu.children.at(-1).click();
const newModal=document.body.querySelector(".columbina-pdf-modal");
assert.equal(new URL(newModal.children[0].src).searchParams.get("chapter"),"new-science/new-course/中文 章节");
document.emit("prenav");assert(!newModal.isConnected);

console.log("Toolbar: original reader slot and behavior, mobile menu bounds, dismissal, modal, SPA cleanup, folder fallback passed.");
