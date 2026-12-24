// Browser-only PDF assembly; no source content is sent to a server.
const A4 = [595.28, 841.89];
export function planExport(manifest, orderedIds) {
  if (manifest.schema !== 1) throw Error("不支持的 PDF 索引版本");
  const lookup = new Map();
  for (const subject of manifest.tree) for (const course of subject.children)
    for (const chapter of course.children) for (const section of chapter.children)
      lookup.set(section.id, { subject, course, chapter, section });
  if (!orderedIds.length || new Set(orderedIds).size !== orderedIds.length)
    throw Error("请选择不重复的内容");
  const chosen = orderedIds.map(id => { const x=lookup.get(id); if (!x) throw Error("所选内容已不可用"); return x; });
  const chunks=[];
  for (let i=0;i<chosen.length;) {
    const current=chosen[i], all=current.chapter.children;
    // Whole chapter optimization only when the exact complete order is contiguous.
    if (all.every((s,j)=>chosen[i+j]?.section.id===s.id)) {
      chunks.push({asset:current.chapter.whole, items:chosen.slice(i,i+all.length), whole:true});
      i+=all.length;
    } else {
      chunks.push({asset:current.section,items:[current],whole:false});i++;
    }
  }
  return chunks;
}
export async function mergePdf({lib,manifest,order,options={},fetchBytes,onProgress=()=>{},signal}) {
  const {PDFDocument,PDFName,PDFHexString,StandardFonts}=lib;
  const chunks=planExport(manifest,order);
  const doc=await PDFDocument.create();
  const root=[];
  let completed=0, previous=[];
  const abort=()=>{if(signal?.aborted)throw new DOMException("已取消","AbortError")};
  const pagesExpected=chunks.reduce((a,c)=>a+c.asset.pages,0);
  // Limit client-side memory instead of freezing a mobile device on an enormous job.
  const bytesExpected=chunks.reduce((a,c)=>a+(c.asset.bytes||0),0);
  if(bytesExpected>100*1024*1024||pagesExpected>1200)throw Error("所选内容过大，请分批导出");
  const safeFile=options.filename||"Columbina";
  doc.setTitle(safeFile);doc.setAuthor("Columbina");
  function treeItem(x,offset) {
    const nodes=[x.subject,x.course,x.chapter,x.section];
    let siblings=root;
    for(let depth=0;depth<nodes.length;depth++){
      const node=nodes[depth];
      // A new run after reordering must not move the section to an earlier heading.
      let n=previous[depth];
      if(!n||n.id!==node.id||siblings[siblings.length-1]!==n||depth===3){
        n={id:node.id,name:node.name,labelPage:node.labelPage,page:offset,children:[]};
        siblings.push(n);previous=previous.slice(0,depth);previous[depth]=n;
      }
      siblings=n.children;
    }
  }
  for(const chunk of chunks){
    abort();
    onProgress({phase:"loading",completed,total:chunks.length});
    const data=await fetchBytes(chunk.asset.url,signal);
    abort();
    const donor=await PDFDocument.load(data);
    if(donor.getPageCount()!==chunk.asset.pages)throw Error("PDF 页数与索引不一致，请刷新后重试");
    const start=doc.getPageCount();
    const pages=await doc.copyPages(donor,donor.getPageIndices());
    pages.forEach(p=>{
      // Body cross-reference navigation deliberately absent, including stale donor links.
      p.node.delete(PDFName.of("Annots"));doc.addPage(p);
    });
    chunk.items.forEach(x=>treeItem(x,start+(chunk.whole?x.section.wholePage:0)));
    completed++;onProgress({phase:"loading",completed,total:chunks.length});
    await new Promise(resolve=>setTimeout(resolve,0));
  }
  abort();onProgress({phase:"merging",completed,total:chunks.length});
  const rows=[];
  function flatten(nodes,depth=0){for(const n of nodes){rows.push({...n,depth});flatten(n.children,depth+1)}}
  flatten(root);
  const font=await doc.embedFont(StandardFonts.Helvetica);
  const ctx=doc.context;
  const rowsPerPage=29, tocCount=options.toc?Math.ceil(rows.length/rowsPerPage):0;
  const dest=(index)=>ctx.obj([doc.getPage(index).ref,PDFName.of("Fit")]);
  function addLink(page,x,y,w,h,target){
    const annot=ctx.obj({Type:"Annot",Subtype:"Link",Rect:[x,y,x+w,y+h],Border:[0,0,0],Dest:dest(target)});
    page.node.addAnnot(ctx.register(annot));
  }
  if(options.toc){
    const labelDoc=await PDFDocument.load(await fetchBytes(manifest.labels,signal));
    abort();
    const n=labelDoc.getPageCount();
    const ids=[...new Set([manifest.tocLabel,...rows.map(r=>r.labelPage)])];
    if(ids.some(i=>!Number.isInteger(i)||i<0||i>=n))throw Error("目录标签索引无效");
    const labels=await doc.embedPages(ids.map(i=>labelDoc.getPage(i)));
    const map=new Map(ids.map((id,i)=>[id,labels[i]]));
    for(let i=0;i<tocCount;i++)doc.insertPage(i,A4);
    for(let i=0;i<tocCount;i++){
      const page=doc.getPage(i);
      const title=map.get(manifest.tocLabel);
      page.drawPage(title,{x:45,y:775,xScale:1.35,yScale:1.35});
      page.drawLine({start:{x:45,y:767},end:{x:550,y:767},thickness:0.6,color:lib.rgb(.19,.36,.47)});
      rows.slice(i*rowsPerPage,(i+1)*rowsPerPage).forEach((r,j)=>{
        const x=45+r.depth*13,y=737-j*24, label=map.get(r.labelPage);
        const scale=Math.min(1,(515-x)/label.width);
        page.drawPage(label,{x,y,xScale:scale,yScale:scale});
        const number=String(r.page+tocCount+1),width=font.widthOfTextAtSize(number,10);
        page.drawText(number,{x:550-width,y:y+7,size:10,font,color:lib.rgb(.19,.36,.47)});
        addLink(page,x,y,550-x,22,r.page+tocCount);
      });
    }
  }
  if(options.bookmarks){
    const outline=ctx.obj({Type:"Outlines"}), outlineRef=ctx.register(outline);
    let count=0;
    function build(nodes,parent){
      const refs=nodes.map(()=>ctx.nextRef());
      let descendants=0;
      nodes.forEach((n,i)=>{
        const item=ctx.obj({Title:PDFHexString.fromText(n.name),Parent:parent,Dest:dest(n.page+tocCount)});
        if(i)item.set(PDFName.of("Prev"),refs[i-1]);
        if(i+1<refs.length)item.set(PDFName.of("Next"),refs[i+1]);
        if(n.children.length){
          const sub=build(n.children,refs[i]);
          item.set(PDFName.of("First"),sub.first);item.set(PDFName.of("Last"),sub.last);
          item.set(PDFName.of("Count"),ctx.obj(sub.count));descendants+=sub.count;
        }
        ctx.assign(refs[i],item);
      });
      return {first:refs[0],last:refs[refs.length-1],count:nodes.length+descendants};
    }
    const result=build(root,outlineRef);count=result.count;
    outline.set(PDFName.of("First"),result.first);outline.set(PDFName.of("Last"),result.last);
    outline.set(PDFName.of("Count"),ctx.obj(count));doc.catalog.set(PDFName.of("Outlines"),outlineRef);
    doc.catalog.set(PDFName.of("PageMode"),PDFName.of("UseOutlines"));
  }
  if(options.pageNumbers)doc.getPages().forEach((page,i)=>{
    const text=String(i+1),size=10,x=(page.getWidth()-font.widthOfTextAtSize(text,size))/2;
    page.drawText(text,{x,y:22,size,font,color:lib.rgb(.25,.25,.25)});
  });
  abort();const result=await doc.save({useObjectStreams:false});
  abort();onProgress({phase:"success",completed,total:chunks.length});
  return result;
}
