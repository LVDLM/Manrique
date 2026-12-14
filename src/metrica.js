function silabas(verso){
  const V="aeiouáéíóúü", fuerte="aeoáéóíú";
  const ws=(verso.toLowerCase().replace(/ï/g,"i|").match(/[a-zñáéíóúü|]+/g)||[]);
  if(!ws.length) return 0;
  let total=0, prevVoc=false, last=null;
  for(const w0 of ws){
    let w=w0.replace(/qu(?=[eéií])/g,"k").replace(/gu(?=[eéií])/g,"g").replace(/y(?![aeiouáéíóú])/g,"i");
    let n=0, idx=[];
    for(let i=0;i<w.length;i++){
      if(!V.includes(w[i])) continue;
      const p=w[i-1];
      if(i>0 && V.includes(p) && !(fuerte.includes(p)&&fuerte.includes(w[i]))) continue;
      n++; idx.push(i);
    }
    if(!n){n=1;}
    // la h que viene de f- latina (hacer, hizo, hazaña…) se aspiraba: no hay sinalefa
    const ini=/^h?[aeiouáéíóú]/.test(w) && !/^h(ie|ue|ac|az|ag|ic|iz|ech|erm)/.test(w);
    total+=n; if(prevVoc&&ini) total--;
    prevVoc=V.includes(w[w.length-1]);
    last={w,n,idx};
  }
  const t=tonica(last.w,last.idx);
  if(last.n===1||t===last.n-1) total++; else if(t<=last.n-3) total--;
  return total;
}
function tonica(w,idx){
  const n=idx.length;
  for(let k=0;k<n;k++){ const fin=k+1<n?idx[k+1]:w.length; if(/[áéíóú]/.test(w.slice(idx[k],fin))) return k; }
  return /[aeiouns]$/.test(w)?Math.max(n-2,0):n-1;
}
function rima(verso){
  const ws=verso.toLowerCase().match(/[a-zñáéíóúüï]+/g); if(!ws) return "";
  let w=ws[ws.length-1].replace(/ï/g,"i");
  const idx=[]; const x=w.replace(/qu(?=[eéií])/g,"k").replace(/gu(?=[eéií])/g,"g");
  for(let i=0;i<x.length;i++){ if("aeiouáéíóúü".includes(x[i]) && !(i>0&&"aeiouáéíóúü".includes(x[i-1]) && !("aeoáéóíú".includes(x[i-1])&&"aeoáéóíú".includes(x[i])))) idx.push(i); }
  if(!idx.length) return x;
  const k=tonica(x,idx); let s=idx[k]; const fin=k+1<idx.length?idx[k+1]:x.length;
  const g=x.slice(s,fin); const m=g.match(/[áéíóúaeo]/); if(m) s+=m.index; else if(/^[iu][iu]/.test(g)) s+=1;
  return x.slice(s).normalize("NFD").replace(/\p{M}/gu,"");
}
