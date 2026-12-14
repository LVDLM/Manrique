// Comprueba medida y rima de las sextillas. Uso: cd src && node check.js
const fs=require('fs');eval(fs.readFileSync('metrica.js','utf8')+fs.readFileSync('data.js','utf8')+fs.readFileSync('analisis.js','utf8')+`
for(const id of Object.keys(N)) if(!A[id]||A[id].r.length!==3) console.log('falta análisis',id);
for(const [id,x] of Object.entries(N)) for(const [tag,t] of [['o',x.o],['b',x.b.t],['c',x.c.t]]){
 const v=t.split('|'), s=v.map(silabas), r=v.map(rima);
 const q=[2,5].every(i=>s[i]>=4&&s[i]<=5), l=[0,1,3,4].every(i=>s[i]===8), rm=[0,1,2].every(i=>r[i]===r[i+3]);
 if(tag!=='c'&&!(q&&l&&rm)) console.log(id,tag,s.join(' '),rm?'':r.join(','));
 if(tag==='c') console.log(id,'c',s.join(' '),rm?'RIMA OK':'rima rota','p='+x.c.p);
}`);
