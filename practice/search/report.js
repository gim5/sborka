// Lay out the same report used by print. Canvas retains the browser's Cyrillic
// and math glyphs without loading a remote font or sending student data away.
function pages(root,title){
  const canvas=document.createElement('canvas');
  canvas.width=1488;
  canvas.height=2105;
  const ctx=canvas.getContext('2d');
  ctx.scale(2.5,2.5);
  const images=[];
  let y=0;
  const green='#24573c';
  function write(text,x,base,size,bold=false,color='#1c2721'){
    ctx.fillStyle=color;
    ctx.font=(bold?'bold ':'')+size+'px Arial, sans-serif';
    ctx.fillText(text,x,base);
  }
  function next(){
    if(y)images.push(canvas.toDataURL('image/jpeg',.94).split(',')[1]);
    ctx.fillStyle='white';
    ctx.fillRect(0,0,596,843);
    write(title,36,39,14,true,green);
    write(String(images.length+1),540,39,11);
    ctx.fillStyle=green;
    ctx.fillRect(36,49,523,1);
    y=67;
  }
  function wrap(text,width,size,bold){
    ctx.font=(bold?'bold ':'')+size+'px Arial, sans-serif';
    const result=[];
    for(const paragraph of text.split('\n')){
      let line='';
      for(const token of paragraph.split(/( +)/)){
        if(ctx.measureText(line+token).width>width&&line){
          result.push(line);
          line='';
        }
        for(const c of token){
          if(ctx.measureText(line+c).width>width){result.push(line);line=''}
          if(line||c!==' ')line+=c;
        }
      }
      result.push(line);
    }
    return result;
  }
  function paragraph(text,bold=false,heading=false){
    const size=heading?13:11;
    const lines=wrap(text.trim(),522,size,bold);
    if(y+(heading?80:bold?lines.length*15+38:20)>805)next();
    for(const line of lines){
      if(y+17>805)next();
      write(line,36,y+11,size,bold,heading?green:undefined);
      y+=heading?19:15;
    }
    y+=5;
  }
  function table(node){
    const widths=[127,198,198];
    const rows=Array.from(node.rows,row=>Array.from(row.cells,(cell,i)=>
      wrap(Array.from(cell.childNodes,c=>c.textContent).join('\n').trim(),widths[i]-12,10,cell.tagName==='TH')));
    function draw(row,header){
      const h=Math.max(...row.map(lines=>lines.length))*12+5;
      if(y+h>805){next();if(!header)draw(rows[0],true)}
      let x=36;
      row.forEach((lines,i)=>{
        ctx.fillStyle=header?'#dcebe1':'#f3f6f4';
        ctx.fillRect(x,y,widths[i]-1,h-1);
        lines.forEach((line,j)=>write(line,x+6,y+12+j*12,10,header));
        x+=widths[i];
      });
      y+=h;
    }
    rows.forEach((row,i)=>draw(row,i===0));
    y+=7;
  }
  function render(node){
    for(const child of node.childNodes){
      if(child.nodeType===3){if(child.textContent.trim())paragraph(child.textContent);continue}
      if(child.tagName==="H2"&&child.textContent.startsWith("2. ")){
        next();
        paragraph(root.querySelector("p.report").textContent,true);
      }
      if(child.tagName==="SECTION"){
        if(child.querySelector('table')&&y>480)next();
        render(child);
        y+=5;
      }else if(child.tagName==='TABLE')table(child);
      else paragraph(child.textContent,child.matches('h2,b'),child.matches('h2'));
    }
  }
  next();
  render(root);
  next();
  return images;
}

// Each A4 page references one JPEG stream. Offsets are measured in bytes.
function pdf(images){
  const parts=[],offsets=[0];
  let length=0;
  function add(data){parts.push(data);length+=data.length}
  function object(id,body){
    offsets[id]=length;
    add(id+' 0 obj\n');
    body.forEach(add);
    add('\nendobj\n');
  }
  add('%PDF-1.4\n');
  object(1,['<< /Type /Catalog /Pages 2 0 R >>']);
  object(2,['<< /Type /Pages /Count '+images.length+' /Kids ['+images.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>']);
  images.forEach((encoded,i)=>{
    const id=3+i*3;
    const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
    const paint='q 595 0 0 842 0 0 cm /Im Do Q\n';
    object(id,[`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im ${id+1} 0 R >> >> /Contents ${id+2} 0 R >>`]);
    object(id+1,[`<< /Type /XObject /Subtype /Image /Width 1488 /Height 2105 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${bytes.length} >>\nstream\n`,bytes,'\nendstream']);
    object(id+2,[`<< /Length ${paint.length} >>\nstream\n`,paint,'endstream']);
  });
  const start=length;
  add('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
  offsets.slice(1).forEach(n=>add(String(n).padStart(10,'0')+' 00000 n \n'));
  add(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`);
  return new Blob(parts,{type:'application/pdf'});
}
export function download(root,title,surname){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(pdf(pages(root,title)));
  a.download=surname+'_Лабораторная_1_Поисковые_запросы.pdf';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
