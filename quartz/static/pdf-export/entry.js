/* Unified note tools. Keep Quartz's native reader-mode handler and the PDF dialog. */
(() => {
  const script=document.currentScript;
  if(!script||window.__columbinaPdfExport)return;
  window.__columbinaPdfExport=true;
  const url=new URL("./index.html",script.src);
  const revision=script.dataset.revision||"";
  const style=document.createElement("style");
  // Quartz SPA navigation replaces all non-persistent head elements.
  style.setAttribute("data-persist","true");
  style.textContent=`
  .columbina-tools-native-reader{display:none!important}
  .columbina-tools-search-row{display:flex;align-items:center;gap:.5rem;width:100%;min-width:0}
  .columbina-tools-search-row>.search{flex:1 1 0;min-width:0}
  .columbina-tools{display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto;align-self:center;line-height:1}
  .columbina-tools-toggle{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;width:32px;height:34px;flex:0 0 32px;padding:5px;border:0;border-radius:7px;background:transparent;color:var(--darkgray,#47443d);cursor:pointer;font:inherit}
  .columbina-tools-toggle:hover,.columbina-tools-toggle[aria-expanded="true"]{background:var(--highlight,rgba(58,102,136,.08));color:var(--secondary,#3a6688)}
  .columbina-tools-toggle svg,.columbina-tools-action svg{box-sizing:border-box;display:block;width:20px;height:20px;flex-shrink:0;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}
  .columbina-tools-toggle:focus-visible,.columbina-tools-action:focus-visible{outline:2px solid var(--secondary,#3a6688);outline-offset:2px}
  :root[reader-mode="on"] .sidebar.left:has(.columbina-tools-toggle:focus-visible){opacity:1}
  .columbina-tools-menu{box-sizing:border-box;position:fixed;z-index:10010;width:184px;max-width:calc(100vw - 16px);padding:5px;background:var(--light,#fff);border:1px solid var(--lightgray,#e7e5df);border-radius:10px;box-shadow:0 8px 24px rgba(27,33,48,.13);color:var(--dark,#201e1a);font-family:var(--headerFont, 'Noto Serif SC', serif)}
  .columbina-tools-menu[hidden]{display:none!important}
  .columbina-tools-action{box-sizing:border-box;display:flex;align-items:center;gap:10px;width:100%;min-height:42px;padding:8px 10px;border:none;border-radius:6px;text-align:left;background:transparent;color:inherit;cursor:pointer;font:inherit;font-size:14px;font-weight:500;line-height:1.45}
  .columbina-tools-action:hover,.columbina-tools-action[aria-pressed="true"]{background:var(--highlight,rgba(58,102,136,.08));color:var(--secondary,#3a6688)}
  .columbina-tools-action+.columbina-tools-action{margin-top:2px}
  .columbina-tools-check{margin-inline-start:auto;font-size:15px;color:var(--secondary,#3a6688);visibility:hidden}
  .columbina-tools-action[aria-pressed="true"] .columbina-tools-check{visibility:visible}
  .columbina-pdf-modal{position:fixed;inset:0;z-index:2147483000;width:100%;height:100%;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;background:transparent;border:0;overflow:hidden}
  .columbina-pdf-modal::backdrop{background:transparent}
  .columbina-pdf-modal iframe{display:block;width:100%;height:100%;border:0;background:transparent}
  @media(max-width:420px){.columbina-tools-toggle{width:32px;height:36px}}
  `;
  document.head.append(style);
  const icons={
    tools:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94z"/></svg>',
    reader:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 7a6 6 0 0 0-5-3H3v15h4a6 6 0 0 1 5 2 6 6 0 0 1 5-2h4V4h-4a6 6 0 0 0-5 3zM12 7v14"/></svg>',
    pdf:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z M14 3v5h4 M12 10v7 m-3-3 3 3 3-3"/></svg>',
  };
  let modal=null,frame=null,previousFocus=null;
  let host=null,trigger=null,menu=null,nativeReader=null,readerAction=null,searchRow=null;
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
    // The manifest, rather than a fixed list of courses, decides whether
    // the current path identifies an exportable chapter.
    const source=document.querySelector('meta[name="columbina-pdf-source"]')?.getAttribute("content");
    let path=source?.endsWith(".md")?source.slice(0,-3):location.pathname.replace(/^\/+|\/+$/g,"").replace(/\.html$/,"");
    if(!source?.endsWith(".md"))try{path=decodeURIComponent(path);}catch{}
    if(path)u.searchParams.set("chapter",path);
    modal=document.createElement("dialog");modal.className="columbina-pdf-modal";modal.setAttribute("aria-label","导出 PDF");
    frame=document.createElement("iframe");frame.src=u.href;frame.title="Columbina PDF 导出";if(/Android/i.test(window.navigator?.userAgent||"")||window.navigator?.userAgentData?.platform==="Android")frame.allow="web-share";
    modal.append(frame);modal.addEventListener("cancel",e=>{e.preventDefault();close()});document.body.append(modal);
    modal.showModal();frame.focus();
  }
  function syncReader(){
    if(readerAction)readerAction.setAttribute("aria-pressed",String(document.documentElement.getAttribute("reader-mode")==="on"));
  }
  function placeMenu(){
    if(!menu||menu.hidden||!trigger?.isConnected)return;
    const rect=trigger.getBoundingClientRect(),margin=8,gap=6;
    const width=menu.offsetWidth,height=menu.offsetHeight;
    const left=Math.max(margin,Math.min(rect.right-width,window.innerWidth-width-margin));
    const below=rect.bottom+gap,above=rect.top-gap-height;
    const top=below+height<=window.innerHeight-margin?below:Math.max(margin,above);
    menu.style.left=left+"px";menu.style.top=top+"px";
  }
  function hideMenu(focus=false){
    if(!menu||menu.hidden)return;
    menu.hidden=true;trigger?.setAttribute("aria-expanded","false");
    if(focus)trigger?.focus();
  }
  function showMenu(){
    if(!menu||!menu.hidden)return;
    syncReader();menu.hidden=false;trigger.setAttribute("aria-expanded","true");placeMenu();
  }
  function action(label,icon,handler){
    const b=document.createElement("button");b.type="button";b.className="columbina-tools-action";
    b.innerHTML=icons[icon];
    const text=document.createElement("span");text.textContent=label;b.append(text);
    b.addEventListener("click",handler);return b;
  }
  function unmount(){
    hideMenu();menu?.remove();host?.remove();
    nativeReader?.classList.remove("columbina-tools-native-reader");
    if(searchRow){const original=searchRow.querySelector(".search");if(original)searchRow.before(original);searchRow.remove();searchRow=null;}
    host=trigger=menu=nativeReader=readerAction=null;
  }
  function mount(){
    if(!style.isConnected)document.head.append(style);
    const reader=document.querySelector(".sidebar.left .readermode");
    const search=document.querySelector(".sidebar.left .search");
    if(host?.isConnected&&nativeReader===reader){syncReader();return;}
    unmount();
    const anchor=reader||search;if(!anchor)return;
    nativeReader=reader;
    host=document.createElement("span");host.className="columbina-tools";
    trigger=document.createElement("button");trigger.type="button";trigger.className="columbina-tools-toggle";
    trigger.title="工具";trigger.setAttribute("aria-label","工具");
    trigger.setAttribute("aria-expanded","false");trigger.setAttribute("aria-controls","columbina-note-tools");trigger.innerHTML=icons.tools;
    host.append(trigger);
    menu=document.createElement("div");menu.id="columbina-note-tools";menu.className="columbina-tools-menu";
    menu.hidden=true;menu.setAttribute("role","group");menu.setAttribute("aria-label","笔记工具");
    if(reader){
      readerAction=action("阅读模式","reader",()=>{hideMenu(true);nativeReader?.click();syncReader();});
      const check=document.createElement("span");check.className="columbina-tools-check";check.setAttribute("aria-hidden","true");check.textContent="✓";readerAction.append(check);
      menu.append(readerAction);
      // Replace the reader toggle's existing layout slot, but leave the native
      // element in the document so Quartz's own nav/render listeners still work.
      reader.before(host);reader.classList.add("columbina-tools-native-reader");
    }else{
      // Quartz's Flex puts each component inside its own wrapper. Insert beside
      // that wrapper, not beside the search element inside it. On layouts with
      // a standalone search, create a compact row and undo it on navigation.
      const group=search.closest(".flex-component");
      if(group)group.append(host);
      else{
        searchRow=document.createElement("div");searchRow.className="columbina-tools-search-row";
        search.before(searchRow);searchRow.append(search,host);
      }
    }
    menu.append(action("导出 PDF","pdf",()=>{hideMenu();open(trigger);}));
    document.body.append(menu);
    trigger.addEventListener("click",()=>menu.hidden?showMenu():hideMenu(true));
    trigger.addEventListener("keydown",e=>{if(e.key==="ArrowDown"){e.preventDefault();showMenu();menu.querySelector("button")?.focus();}});
    menu.addEventListener("keydown",e=>{
      const buttons=[...menu.querySelectorAll("button")],i=buttons.indexOf(document.activeElement);
      if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();buttons[(i+(e.key==="ArrowDown"?1:-1)+buttons.length)%buttons.length]?.focus();}
    });
    // The menu lives at body level to avoid sidebar clipping. Move keyboard focus
    // into it upon opening; clicking outside or navigating dismisses it.
    trigger.addEventListener("click",()=>{if(!menu.hidden)menu.querySelector("button")?.focus();});
    syncReader();
  }
  document.addEventListener("pointerdown",e=>{if(menu&&!menu.hidden&&!menu.contains(e.target)&&!host.contains(e.target))hideMenu();});
  document.addEventListener("focusin",e=>{if(menu&&!menu.hidden&&!menu.contains(e.target)&&!host.contains(e.target))hideMenu();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu&&!menu.hidden){e.preventDefault();hideMenu(true);}});
  document.addEventListener("readermodechange",syncReader);
  window.addEventListener("resize",placeMenu);
  document.addEventListener("scroll",placeMenu,true);
  document.addEventListener("nav",mount);document.addEventListener("render",mount);
  document.addEventListener("prenav",()=>{close();unmount();});
  window.addEventListener("message",e=>{if(frame&&e.source===frame.contentWindow&&e.origin===location.origin&&e.data?.type==="columbina-pdf-close")close()});
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount,{once:true});else mount();
})();
