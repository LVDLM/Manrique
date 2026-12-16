// ---- Motor ----
const $=id=>document.getElementById(id);
const KEY="coplas-manrique-v1";
let E=null, raiz=$("escena");
function nuevo(acto){return{acto0:acto,acto,i:0,cola:[],rutas:null,pts:0,max:0,poema:[],fase:null,fin:false,nombre:""}}
function guardar(){try{localStorage.setItem(KEY,JSON.stringify(E))}catch(e){}}
function leer(){try{const s=JSON.parse(localStorage.getItem(KEY));return s&&s.poema?s:null}catch(e){return null}}
const h=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
function estrofa(t,cls){const d=h("div","estrofa "+(cls||""));t.split("|").forEach((v,i)=>d.appendChild(h("span",i%3===2?"v q":"v",v)));return d}
function baraja(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function nodo(){return E.cola.length?buscar(E.cola[0]):ACTOS[E.acto].nodos[E.i]}
function buscar(ref){return ACTOS[ref[0]].nodos[ref[1]].ops[ref[2]][1]}
function avanzar(){
  E.fase=null;
  if(E.cola.length){E.cola.shift(); if(!E.cola.length)E.i++}
  else E.i++;
  if(!E.cola.length && E.i>=ACTOS[E.acto].nodos.length){E.acto++;E.i=0;E.entreacto=true;if(E.acto>=ACTOS.length){E.fin=true;E.entreacto=false}}
  pintar(true);
}
const visto=new Set(); let turno=0; // para que cada uno hable cuando termina el otro
const clave=t=>E?E.acto+":"+E.i+":"+E.cola.length+":"+t:t;
function escribir(el,trozos,paso,k){
  if(visto.has(k))return; visto.add(k); el.classList.add("escribe");
  trozos.forEach((s,i)=>s.style.animationDelay=(turno+i*paso)+"ms");
  turno+=trozos.length*paso+300;
  el.onclick=()=>el.classList.remove("escribe");
}
function palabras(p,txt){return txt.split(" ").map((w,i)=>{if(i)p.append(" ");const s=h("span","trozo",w);p.appendChild(s);return s})}
function jorge(cont){
  const d=h("div","jorge"),t=h("div","parlamento");t.appendChild(h("span","quien","Jorge Manrique"));t.appendChild(cont);d.appendChild(t);
  if(RETRATO_JORGE){const img=h("img","retrato-jorge");img.src=RETRATO_JORGE;img.alt="";d.appendChild(img)}
  return d;
}
function muerte(txt){const d=h("div","muerte"),img=h("img","retrato"),t=h("div","parlamento");img.src=RETRATO;img.alt="";t.appendChild(h("span","quien","La Muerte"));const p=h("p");t.appendChild(p);escribir(p,palabras(p,txt),60,clave(txt));d.append(img,t);return d}
function boton(txt,fn,cls){const b=h("button",cls||"btn",txt);b.type="button";b.onclick=fn;return b}
// Cada rombo se llena poco a poco durante su acto y se completa cuando aparece la idea
const CULMINA=[null,"c29","c37"]; // la primera vida ocupa el acto entero
function llenado(k){
  if(!E||E.acto<k)return 0; if(E.acto>k)return 100;
  const nodos=ACTOS[k].nodos, meta=CULMINA[k]?nodos.findIndex(n=>n.id===CULMINA[k])+1:nodos.length;
  return Math.min(100,Math.round(100*E.i/meta));
}
function marcador(){
  const fin=!!E&&!!E.fin;document.querySelector("aside").hidden=fin;document.querySelector(".cuerpo").classList.toggle("solo",fin);
  $("puntos").textContent=E?E.pts+" / "+E.max+(E.extra?" · +"+E.extra+" extra":""):"0 / 0";
  ["v0","v1","v2"].forEach((id,k)=>{const p=llenado(k),v=$(id);v.style.setProperty("--lleno",p+"%");v.title=p+" %";
    v.classList.toggle("on",p>0);v.classList.toggle("completo",p===100)});
  const p=$("poema");p.innerHTML="";
  if(!E||!E.poema.length){p.appendChild(h("p","vacio","La página está en blanco. Cada respuesta tuya escribirá aquí media copla."));return}
  E.poema.forEach(x=>{const n=N[x.id];const w=h("div","hoja");w.appendChild(h("span","num","Copla "+n.k));
    const t=x.tag==="o"?n.o:n[x.tag].t;w.appendChild(estrofa(t,x.tag==="o"?"":"taller"));
    if(x.tag!=="o")w.appendChild(h("span","aviso","Verso de taller, no es de Manrique"));p.appendChild(w)});
}
function puntosDe(n,tag){
  if(tag==="o")return[3,2,3,2];
  const p=n[tag].p.slice();
  if(tag==="b"){p[0]=Math.min(p[0],2);p[1]=Math.min(p[1],1)} // parecerse a Manrique sin ser Manrique: la forma impecable solo es de la copla original
  const v=n[tag].t.split("|");
  p[1]=[0,1,2].every(i=>rima(v[i])===rima(v[i+3]))?Math.min(p[1],tag==="b"?1:2):Math.min(p[1],1);
  return p;
}
const suma=a=>a.reduce((x,y)=>x+y,0);
// reparte las frases de una lista sin repetir ninguna hasta haberlas usado todas
function frase(nombre,lista){
  E.bolsas=E.bolsas||{};
  let b=E.bolsas[nombre];
  if(!b||!b.quedan.length){const ult=b&&b.ultima;const quedan=baraja(lista.map((_,i)=>i));
    if(quedan[quedan.length-1]===ult)quedan.unshift(quedan.pop());b=E.bolsas[nombre]={quedan,ultima:ult}}
  b.ultima=b.quedan.pop();return lista[b.ultima];
}
function pintar(mover){
  turno=0; guardar(); raiz.innerHTML=""; marcador(); raiz.classList.toggle("nueva",!!mover);
  if(E.fin){final();}
  else if(E.entreacto){
    const a=ACTOS[E.acto];raiz.appendChild(h("p","acto",a.t));raiz.appendChild(h("h2",null,a.s));raiz.appendChild(h("p","nota",a.c));
    raiz.appendChild(boton("Seguir",()=>{E.entreacto=false;pintar(true)}));
  } else {
    const a=ACTOS[E.acto];raiz.appendChild(h("p","acto",a.t+" · "+a.s));
    ({habla,eleccion,ruta,verso,reto})[nodo().tipo](nodo());
  }
  if(mover){$("escena").scrollIntoView({block:"start"});$("escena").focus({preventScroll:true})}
}
function habla(n){raiz.appendChild(muerte(n.m));raiz.appendChild(boton("Responderle",avanzar))}
function eleccion(n){
  raiz.appendChild(muerte(n.m));
  if(E.fase){const p=h("p");const dicho=n.ops[E.fase.k][0];escribir(p,palabras(p,dicho),60,clave(dicho));raiz.appendChild(jorge(p));raiz.appendChild(muerte(n.ops[E.fase.k][1]));raiz.appendChild(boton("Continuar",avanzar));return}
  const g=h("div","ops una");n.ops.forEach((o,k)=>g.appendChild(boton(o[0],()=>{E.fase={k};if(n.clave)E[n.clave]=o[0];pintar()},"op")));raiz.appendChild(g);
}
function ruta(n){
  E.rutas=E.rutas||[];
  raiz.appendChild(muerte(n.m));
  const g=h("div","ops una");
  n.ops.forEach((o,k)=>{const pos=E.rutas.indexOf(k);const b=boton((pos>=0?(pos+1)+". ":"")+o[0],()=>{
     if(pos>=0)E.rutas.splice(pos,1);else E.rutas.push(k);
     if(E.rutas.length===n.n){const i=E.i;E.cola=E.rutas.map(r=>[E.acto,i,r]);E.rutas=null;pintar(true)}else pintar()},"op");
     b.setAttribute("aria-pressed",pos>=0);g.appendChild(b)});
  raiz.appendChild(g);
}
function verso(v){
  const n=N[v.id]; raiz.appendChild(muerte(v.m));
  if(!E.fase){E.fase={orden:baraja(["o","b","c"]),intentos:[]};E.max+=10;marcador();guardar()}
  const f=E.fase, ult=f.intentos[f.intentos.length-1];
  if(!ult || f.enmienda){
    raiz.appendChild(h("p","nota",f.enmienda?"Enmienda tu verso. Si aciertas, recuperas la mitad de lo perdido.":"¿Con qué versos respondes? Fíjate en la medida, la rima, las figuras y las ideas."));
    const g=h("div","ops");
    f.orden.filter(t=>!f.intentos.includes(t)).forEach(t=>{const b=boton("",()=>elegir(v.id,t),"op verso");b.appendChild(estrofa(t==="o"?n.o:n[t].t));g.appendChild(b)});
    raiz.appendChild(g);return;
  }
  const tag=ult, p=puntosDe(n,tag), tot=suma(p);
  const res=h("div","juicio");
  const mia=estrofa(tag==="o"?n.o:n[tag].t,tag==="o"?"":"taller");
  escribir(mia,[...mia.children],450,clave(v.id+tag));
  res.appendChild(jorge(mia));
  const nivel=tot===10?"alta":tot>=6?"media":"baja";
  f.reaccion=f.reaccion||{};
  if(!f.reaccion[tag]){f.reaccion[tag]=frase(nivel,REACCION[nivel]);guardar()}
  res.appendChild(muerte(f.reaccion[tag]));
  if(tag!=="o"){
    const ul=h("ul","rubrica");[["Medida y pie quebrado",3],["Rima",2],["Figuras",3],["Ideas y léxico",2]].forEach(([nom,m],i)=>{
      const li=h("li");li.appendChild(h("span",null,nom));li.appendChild(h("b",null,p[i]+" de "+m));ul.appendChild(li)});
    res.appendChild(ul);
    if(tag==="b"){f.cercano=f.cercano||frase("cercano",CERCANO);res.appendChild(h("p","cercano",f.cercano))}
    res.appendChild(h("p",null,n[tag].w));
  }
  const puedeEnmendar=tag!=="o"&&f.intentos.length===1;
  if(tag==="o"||!puedeEnmendar){
    let original=mia;
    if(tag!=="o"){res.appendChild(h("p","nota","Manrique escribió:"));original=estrofa(n.o);res.appendChild(original)}
    const sigue=boton("Continuar",avanzar);
    const a=A[v.id];
    // el reto solo tiene sentido si ha reconocido los versos: en otro caso se explica directamente
    if(tag==="o"&&!f.ver&&f.k===undefined){
      const c=h("div","glosa");c.appendChild(h("span","quien","Reto opcional: 2 puntos extra"));
      if(!f.reto){c.appendChild(h("p",null,"¿Te atreves a analizar tus versos antes de ver la explicación?"));
        const fila=h("div","fila");fila.appendChild(boton("Acepto el reto",()=>{f.reto=baraja([0,1,2]);pintar()},"btn sec"));
        fila.appendChild(boton("Ver la explicación",()=>{f.ver=true;pintar()},"btn sec"));c.appendChild(fila)}
      else{c.appendChild(h("p",null,a.q));const g=h("div","ops una");
        f.reto.forEach(k=>g.appendChild(boton(a.r[k],()=>{f.k=k;f.dicho=k===0?frase("acierto",ACIERTO):frase("fallo",FALLO);E.rt=E.rt||{ok:0,tot:0};E.rt.tot++;if(k===0){E.extra=(E.extra||0)+2;E.rt.ok++}pintar()},"op")));c.appendChild(g)}
      res.appendChild(c);
    } else {
      if(f.k!==undefined)res.appendChild(veredicto(f.k===0,f.dicho,f.k===0?"Reto superado: 2 puntos extra.":`La respuesta es: ${a.r[0]}.`));
      res.appendChild(explica(v.id,original));
      const c=h("div","glosa");c.appendChild(h("span","quien","Glosa a la copla "+n.k));c.appendChild(h("p",null,n.n));res.appendChild(c);
    }
    res.appendChild(sigue);
  } else {
    const fila=h("div","fila");
    fila.appendChild(boton("Enmendar el verso",()=>{f.enmienda=true;pintar()}));
    fila.appendChild(boton("Dejarlo así y ver el original",()=>{f.intentos.push(tag);pintar()},"btn sec"));
    res.appendChild(fila);
  }
  raiz.appendChild(res);
}
function elegir(id,t){
  const n=N[id], f=E.fase, tot=suma(puntosDe(n,t));
  if(!f.intentos.length){E.pts+=tot;f.primero=tot;E.poema.push({id,tag:t,t1:t,primera:tot===10})}
  else { if(tot>f.primero)E.pts+=Math.ceil((tot-f.primero)/2); const x=E.poema[E.poema.length-1]; if(tot>f.primero)x.tag=t }
  f.intentos.push(t);f.enmienda=false;pintar();
}
function veredicto(bien,titulo,detalle){
  const d=h("div","veredicto "+(bien?"si":"no"));d.setAttribute("role","status");
  d.appendChild(h("b",null,titulo||(bien?ACIERTO[0]:FALLO[0])));d.appendChild(h("span",null,detalle));return d;
}
function reto(n){
  raiz.appendChild(muerte(n.m));
  if(!E.fase){E.fase={orden:baraja([0,1,2]),k:null};E.max+=5;marcador();guardar()}
  const f=E.fase;const g=h("div","ops una");
  f.orden.forEach(k=>{const b=boton(n.ops[k],()=>{f.k=k;f.dicho=k===n.ok?frase("acierto",ACIERTO):frase("fallo",FALLO);E.rt=E.rt||{ok:0,tot:0};E.rt.tot++;if(k===n.ok){E.pts+=5;E.rt.ok++}pintar()},"op");
    if(f.k!==null){b.disabled=true;if(k===n.ok)b.classList.add("bien");else if(k===f.k)b.classList.add("mal")}g.appendChild(b)});
  raiz.appendChild(g);
  if(f.k!==null){const c=h("div","glosa");c.appendChild(h("p",null,n.n));raiz.appendChild(veredicto(f.k===n.ok,f.dicho,f.k===n.ok?"Has sumado 5 puntos.":`La respuesta es: ${n.ops[n.ok]}.`));raiz.appendChild(c);raiz.appendChild(boton("Continuar",avanzar))}
}
const CRITERIOS=[["Medida y pie quebrado",3],["Rima",2],["Figuras",3],["Ideas y léxico",2]];
const CLAVE_LOGROS="coplas-manrique-logros-v1";
function logrosPrevios(){try{return JSON.parse(localStorage.getItem(CLAVE_LOGROS))||{}}catch(e){return {}}}
function guardarLogros(l){try{localStorage.setItem(CLAVE_LOGROS,JSON.stringify({...logrosPrevios(),...Object.fromEntries(Object.entries(l).filter(([,v])=>v))}))}catch(e){}}
function resumen(){
  const pc=E.max?Math.round(100*E.pts/E.max):0;
  const g=pc>=90?3:pc>=75?2:pc>=55?1:0;
  const prim=E.poema.map(x=>({x,p:puntosDe(N[x.id],x.t1||x.tag)}));
  const falta=CRITERIOS.map((c,i)=>prim.reduce((a,{p})=>a+(c[1]-p[i]),0));
  const posible=CRITERIOS.map(c=>c[1]*prim.length);
  const peor=falta.some(x=>x>0)?falta.map((x,i)=>x/(posible[i]||1)).reduce((m,x,i,a)=>x>a[m]?i:m,0):-1;
  const mitad=i=>R_posible(i)>0&&(posible[i]-falta[i])*2>posible[i]; // más del 50 % de los puntos posibles del criterio
  const R_posible=i=>posible[i];
  const todo=i=>posible[i]>0&&falta[i]===0;
  const previos=logrosPrevios();
  const insignias=[
    ["Primera conversación con la Muerte","Recorriste el diálogo entero, desde el primer acto.",E.acto0===0||!!previos.conv],
    ["Primera partida terminada","Llegaste al final de tu primera partida.",true],
    ["Compás de trovador","Más de la mitad de los puntos de medida y pie quebrado.",mitad(0)],
    ["Compás de oro","Todos los puntos de medida y pie quebrado.",todo(0)],
    ["Oído de trovador","Más de la mitad de los puntos de rima.",mitad(1)],
    ["Oído de oro","Todos los puntos de rima.",todo(1)],
    ["Ojo de glosador","Más de la mitad de los puntos de figuras.",mitad(2)],
    ["Ojo de oro","Todos los puntos de figuras.",todo(2)],
    ["Mente despierta","Más de la mitad de los puntos de ideas y léxico.",mitad(3)],
    ["Mente de oro","Todos los puntos de ideas y léxico.",todo(3)],
    ["Ubi sunt","Todos los retos respondidos correctamente.",!!E.rt&&E.rt.tot>0&&E.rt.ok===E.rt.tot],
    ["Alma despierta","Reconociste a Manrique a la primera en todas las coplas.",prim.length>0&&E.poema.every(x=>x.primera)]];
  guardarLogros({conv:insignias[0][2],partida:true});
  let pendientes=0;
  for(let a=E.acto0;a<ACTOS.length;a++)ACTOS[a].nodos.forEach(n=>{if(n.tipo==="ruta")pendientes+=n.ops.length-n.n});
  return{pc,g,grado:["Alma todavía dormida","Aprendiz de la glosa","Trovador de cancionero","Heredero de los Manrique"][g],prim,falta,posible,peor,insignias,pendientes,
    propios:E.poema.filter(x=>x.primera).length};
}
const DESPEDIDAS=[
 "Aún duermes, don Jorge, pero has oído. Eso ya es empezar a despertar. Vuelve cuando quieras y te cuento cómo suena de verdad.",
 "Sabes escuchar, y eso en un poeta vale mucho. Te falta oído para la música de tu padre. Vuelve a probarlo.",
 "Dices las cosas como se decían en tu casa. Casi no distingo tus versos de los de la corte, y eso es un elogio.",
 "Me voy sin ti, don Jorge, y te dejo lo que yo no puedo llevarme: lo que has dicho esta noche. Volveré a su hora."];
function final(){
  const R=resumen(), et=E.finEtapa||0;
  if(et===0){
    raiz.appendChild(h("p","acto","Fin del diálogo"));raiz.appendChild(h("h2",null,R.grado));
    raiz.appendChild(muerte(DESPEDIDAS[R.g]));
    const ep=h("div","glosa");ep.appendChild(h("span","quien","Fuera del juego"));
    [ "Jorge Manrique murió el 24 de abril de 1479, herido en el asalto al castillo de Garcimuñoz, en la actual Santa María del Campo Rus (Cuenca). Las Coplas son su obra más célebre.",
      "Una tradición cuenta que le hallaron en el seno dos coplas; suele identificarse la primera con «O mundo pues que nos matas». La noticia procede de una rúbrica atribuida a Rodrigo Osorio, y los estudiosos no pueden reconstruir qué hay de cierto. Conviene tratarla como leyenda, no como dato.",
      "Recuerda también que en las Coplas la Muerte habla con don Rodrigo, no con Jorge. Este diálogo era una ficción para aprender cómo está hecho el poema."
    ].forEach(t=>ep.appendChild(h("p",null,t)));
    raiz.appendChild(ep);
    const ver=boton("Ver mi cancionero",()=>{
      const m=raiz.querySelector(".muerte"),sigue=()=>{E.finEtapa=1;pintar(true)};
      if(!m||matchMedia("(prefers-reduced-motion: reduce)").matches)return sigue();
      ver.disabled=true;m.classList.add("se-va");setTimeout(sigue,1000)});
    raiz.appendChild(ver);
    return;
  }
  raiz.appendChild(h("p","acto","Tu cancionero"));raiz.appendChild(h("h2",null,R.grado));
  raiz.appendChild(h("p",null,`${E.pts} de ${E.max} puntos (${R.pc} %) y ${E.extra||0} puntos extra. Reconociste a la primera ${R.propios} de ${E.poema.length} sextillas de Manrique.`));
  if(typeof E.respVidas==="string")raiz.appendChild(h("p","nota",`Al empezar dijiste que un hombre tiene: «${E.respVidas.replace(/[.\s]+$/,"")}». Al final de la noche has nombrado tres.`));
  const t=h("div","glosa");t.appendChild(h("span","quien","Las tres vidas"));
  [["Terrenal","«Este mundo es el camino / para el otro». Breve, mudable, igualada por la muerte."],["De la fama","«Otra vida más larga»: el recuerdo de las obras. Mejor que la terrenal, tampoco eterna."],["Eterna","«El vivir que es perdurable»: se gana con fe y obras, según el estado de cada uno."]].forEach(([a,b])=>{const p=h("p");p.appendChild(h("b",null,a+". "));p.append(b);t.appendChild(p)});
  raiz.appendChild(t);
  // cancionero: las coplas que reconoció, en el orden del poema
  raiz.appendChild(h("h3",null,"Las coplas de tu noche"));
  const orden=E.poema.map((x,i)=>[x,i]).sort((a,b)=>parseInt(N[a[0].id].k)-parseInt(N[b[0].id].k)||a[1]-b[1]);
  const cg=h("div","cancionero");
  orden.forEach(([x])=>{const n=N[x.id],c=h("div","hoja "+(x.primera?"si":"no"));
    c.appendChild(h("span","num","Copla "+n.k));c.appendChild(estrofa(n.o));
    c.appendChild(h("span","marca",x.primera?"✓ La reconociste a la primera":"✗ Te costó: repásala"));cg.appendChild(c)});
  raiz.appendChild(cg);
  if(R.pendientes>0)raiz.appendChild(h("p","nota",`Las sendas que no elegiste esconden ${R.pendientes} sextillas más. Vuelve a jugar para recorrerlas.`));
  // estadísticas útiles
  raiz.appendChild(h("h3",null,"Qué dominas y qué repasar"));
  const ul=h("ul","rubrica");CRITERIOS.forEach(([nom],i)=>{const li=h("li");li.appendChild(h("span",null,nom));
    li.appendChild(h("b",null,`${R.posible[i]-R.falta[i]} de ${R.posible[i]}`));ul.appendChild(li)});raiz.appendChild(ul);
  raiz.appendChild(h("p",null,R.peor<0?"En las coplas que eligieron tus manos no has perdido ni un punto en ningún criterio.":`Criterio a reforzar: ${CRITERIOS[R.peor][0].toLowerCase()}.`));
  const falladas=E.poema.filter(x=>!x.primera).map(x=>N[x.id].k);
  if(falladas.length)raiz.appendChild(h("p","nota","Coplas para repasar: "+[...new Set(falladas)].join(", ")+"."));
  raiz.appendChild(h("h3",null,"Insignias obtenidas"));
  const lista=(arr,cls)=>{const ul=h("ul","insignias");arr.forEach(([nom,txt])=>{const li=h("li",cls);
    li.appendChild(h("b",null,(cls==="ganada"?"◆ ":"◇ ")+nom));li.appendChild(h("span",null,txt));ul.appendChild(li)});return ul};
  const ganadas=R.insignias.filter(x=>x[2]),pend=R.insignias.filter(x=>!x[2]);
  raiz.appendChild(ganadas.length?lista(ganadas,"ganada"):h("p","nota","Todavía ninguna. Prueba otra partida."));
  if(pend.length){const d=h("details","porconseguir");d.appendChild(h("summary",null,`Por conseguir (${pend.length})`));d.appendChild(lista(pend,"bloqueada"));raiz.appendChild(d)}
  taller();
  const rep=()=>`Coplas: diálogo con la Muerte\nAlumno/a: ${$("nombre").value||"(sin nombre)"}\nResultado: ${E.pts}/${E.max} (${R.pc} %) · ${R.grado}\nPuntos extra de los retos opcionales: ${E.extra||0}\nDesde el acto ${E.acto0+1}\nSextillas originales a la primera: ${R.propios}/${E.poema.length}\nCoplas falladas: ${E.poema.filter(x=>!x.primera).map(x=>N[x.id].k).join(", ")||"ninguna"}\nCriterio a reforzar: ${R.peor<0?"ninguno":CRITERIOS[R.peor][0].toLowerCase()}\nInsignias: ${R.insignias.filter(i=>i[2]).map(i=>i[0]).join(", ")||"ninguna"}\n\nMi sextilla:\n${$("mia").value||"(sin escribir)"}`;
  const lab=h("label",null,"Tu nombre, para entregar el resultado");lab.htmlFor="nombre";const inp=h("input");inp.id="nombre";inp.value=E.nombre;inp.oninput=()=>{E.nombre=inp.value;guardar()};
  const out=h("textarea");out.id="informe";out.readOnly=true;out.rows=10;out.hidden=true;
  raiz.appendChild(lab);raiz.appendChild(inp);
  const msg=h("p","nota");
  raiz.appendChild(boton("Copiar mi informe",()=>{out.value=rep();out.hidden=false;const falla=()=>{out.select();msg.textContent="Selecciona el texto y cópialo."};
    try{navigator.clipboard.writeText(out.value).then(()=>msg.textContent="Informe copiado.",falla)}catch(e){falla()}}));
  raiz.appendChild(msg);raiz.appendChild(out);
  raiz.appendChild(boton("Empezar de nuevo",inicio,"btn sec"));
}
function taller(){
  const s=h("section","taller-propio");s.appendChild(h("h3",null,"Ahora, tu sextilla"));
  s.appendChild(h("p","nota","Responde tú a la Muerte: seis versos, 8a 8b 4c 8a 8b 4c. La cuenta es orientativa (no detecta todos los hiatos ni diéresis) y no puntúa."));
  const l=h("label",null,"Tus seis versos, uno por línea");l.htmlFor="mia";const ta=h("textarea");ta.id="mia";ta.rows=6;ta.value=E.mia||"";const o=h("ol","cuenta");
  const upd=()=>{E.mia=ta.value;guardar();o.innerHTML="";const v=ta.value.split("\n").filter(x=>x.trim()).slice(0,6);
    v.forEach((x,i)=>{const n=silabas(x),q=i%3===2,ok=q?n===4||n===5:n===8;let t=`${n} sílabas ${ok?"✓":q?"(se esperan 4)":"(se esperan 8)"}`;
      if(i>=3)t+=rima(x)===rima(v[i-3])?` · rima con el verso ${i-2} ✓`:` · no rima con el verso ${i-2}`;o.appendChild(h("li",ok?"ok":"no",t))})};
  ta.oninput=upd;s.appendChild(l);s.appendChild(ta);s.appendChild(o);raiz.appendChild(s);upd();
}
function empezar(a){E=nuevo(a);E.entreacto=true;pintar(true)}
function inicio(){
  visto.clear();const g=leer();E=null;raiz.innerHTML="";marcador();
  raiz.appendChild(h("p",null,"Ocaña, 1476. Don Rodrigo Manrique, maestre de Santiago, ha muerto. Tú eres su hijo Jorge, poeta y soldado. Esta noche la Muerte se sienta a tu mesa, y de vuestra conversación nacerá un poema."));
  raiz.appendChild(h("p","nota","En cada turno elige la sextilla que mejor suene a Manrique. Se puntúan la medida, la rima, las figuras y las ideas. En las Coplas la Muerte habla con don Rodrigo; este diálogo con Jorge es una ficción para aprender cómo está hecho el poema."));
  const f=h("div","fila");
  if(g&&!g.fin)f.appendChild(boton("Seguir donde lo dejé",()=>{E=g;pintar(true)}));
  f.appendChild(boton("Empezar el diálogo",()=>empezar(0),g&&!g.fin?"btn sec":"btn"));
  raiz.appendChild(f);
  const d=h("p","nota","¿Una sesión por acto? Empieza en el ");d.appendChild(boton("segundo",()=>empezar(1),"link"));d.append(" o en el ");d.appendChild(boton("tercero",()=>empezar(2),"link"));d.append(".");raiz.appendChild(d);
}
inicio();
// Código Konami: muestra un botón (solo para el profesor) que salta al final de la partida
(function(){
  const K=["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];let i=0;
  addEventListener("keydown",e=>{
    const t=e.key.length===1?e.key.toLowerCase():e.key;
    i=t===K[i]?i+1:(t===K[0]?1:0);
    if(i<K.length||document.getElementById("salto-final"))return;i=0;
    const b=boton("Ir al final del juego",()=>{
      if(!E)E=nuevo(2);
      E.fin=true;E.entreacto=false;E.fase=null;E.cola=[];E.finEtapa=0;b.remove();pintar(true)},"btn");
    b.id="salto-final";
    b.style.cssText="position:fixed;right:max(16px,env(safe-area-inset-right,0px));bottom:max(16px,env(safe-area-inset-bottom,0px));z-index:50;box-shadow:0 2px 10px rgba(0,0,0,.35)";
    document.body.appendChild(b)});
})();
