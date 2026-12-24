/* Mount the approved export interface without changing rendered note content. */
(() => {
  const script=document.currentScript;
  if(!script||window.__columbinaPdfExport)return;
  window.__columbinaPdfExport=true;
  const url=new URL("./index.html",script.src);
  const revision=script.dataset.revision||"";
  const style=document.createElement("style");
  style.textContent=`
  .columbina-pdf-entry{display:inline-flex;align-items:center;justify-content:center;gap:.35rem;flex:0 0 auto;height:36px;min-width:36px;padding:5px 7px;border:1px solid var(--lightgray,#ddd);border-radius:8px;background:var(--light,#fff);color:var(--secondary,#3a6688);cursor:pointer;line-height:1;font:inherit}
  .columbina-pdf-entry:hover{background:var(--highlight, #e4eff8)}
  .columbina-pdf-entry svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.7}
  .columbina-pdf-entry:focus-visible{outline:2px solid var(--secondary,#3a6688);outline-offset:2px}
  .columbina-pdf-modal{position:fixed;inset:0;z-index:2147483000;width:100%;height:100%;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;background:transparent;border:0;overflow:hidden}
  .columbina-pdf-modal::backdrop{background:transparent}
  .columbina-pdf-modal iframe{display:block;width:100%;height:100%;border:0;background:transparent}
  .columbina-pdf-phone{display:none}
  @media(max-width:600px){.columbina-pdf-entry:not(.columbina-pdf-phone){display:none}.columbina-pdf-phone{display:inline-flex;margin-inline-start:auto}}
  `;
  document.head.append(style);
  let modal=null, frame=null, previousFocus=null;
  const close=()=>{
    if(!modal)return;
    modal.close?.();modal.remove();modal=null;frame=null;
    previousFocus?.focus?.();previousFocus=null;
  };
  function open(button){
    if(modal)return;
    previousFocus=button;
    const u=new URL(url);
    const theme=document.documentElement.getAttribute("saved-theme")||document.documentElement.dataset.theme;
    if(theme==="dark")u.searchParams.set("theme","dark");
    if(revision)u.searchParams.set("revision",revision);
    const path=location.pathname.replace(/^\/+|\/+$/g,"").replace(/\.html$/,"");
    if(/^(mathematics\/(calculus|linear-algebra)|physics\/mechanics)\//.test(path))u.searchParams.set("chapter",path);
    modal=document.createElement("dialog");modal.className="columbina-pdf-modal";modal.setAttribute("aria-label","导出 PDF");
    frame=document.createElement("iframe");frame.src=u.href;frame.title="Columbina PDF 导出";
    modal.append(frame);modal.addEventListener("cancel",e=>{e.preventDefault();close()});document.body.append(modal);
    modal.showModal();frame.focus();
  }
  function button(phone=false){
    const b=document.createElement("button");b.type="button";b.className="columbina-pdf-entry"+(phone?" columbina-pdf-phone":"");
    b.setAttribute("aria-label","导出 PDF");b.title="导出 PDF";
    b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z M14 3v5h4 M12 10v7 m-3-3 3 3 3-3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    if(phone)b.append(document.createTextNode("PDF"));
    b.addEventListener("click",()=>open(b));return b;
  }
  function mount(){
    const search=document.querySelector(".sidebar.left .search");
    if(search&&!search.parentElement.querySelector(".columbina-pdf-entry"))search.after(button());
    const heading=document.querySelector(".center .article-title")||document.querySelector(".center .page-header");
    if(heading&&!document.querySelector(".columbina-pdf-phone")){
      if(heading.matches("h1"))heading.after(button(true));else heading.append(button(true));
    }
    // Home or folder routes may not expose a toolbar; use a compact button near the header.
    if(!document.querySelector(".columbina-pdf-entry:not(.columbina-pdf-phone)")&&heading){
      heading.append(button());
    }
  }
  document.addEventListener("nav",mount);document.addEventListener("render",mount);
  document.addEventListener("prenav",()=>{close();document.querySelectorAll(".columbina-pdf-entry").forEach(el=>el.remove())});
  window.addEventListener("message",e=>{if(frame&&e.source===frame.contentWindow&&e.origin===location.origin&&e.data?.type==="columbina-pdf-close")close()});
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();
