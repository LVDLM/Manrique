// ---- Explicación de cada sextilla y reto opcional ----
// f: figuras · v: versos que se resaltan (0-5) · i: ideas · q/r: pregunta del reto (la primera respuesta es la correcta)
const A={
c1a:{f:"Paralelismo y antítesis: «cómo se pasa la vida, / cómo se viene la muerte».",v:[3,4],i:"Exhortación a despertar, paso del tiempo (tempus fugit) y llegada silenciosa de la muerte.",q:"¿Qué figura une «cómo se pasa la vida» y «cómo se viene la muerte»?",r:["Paralelismo","Hipérbaton","Hipérbole"]},
c1b:{f:"Anáfora exclamativa: «cuán…, cómo…, cómo…».",v:[0,1,3],i:"El placer es fugaz y su recuerdo duele. El pasado solo parece mejor «a nuestro parecer».",q:"¿Qué recurso es la repetición de «cómo» al comienzo de varios versos?",r:["Anáfora","Símil","Personificación"]},
c3a:{f:"Metáfora que se prolonga en alegoría: las vidas son ríos y el mar es el morir.",v:[0,1,2],i:"La muerte es el destino común; allí acaban también los señoríos.",q:"«Nuestras vidas son los ríos» es…",r:["Una metáfora","Un símil","Una onomatopeya"]},
camino:{f:"Gradación que recorre la vida: partimos, andamos, llegamos.",v:[0,1,2],i:"La vida como camino (homo viator) y la muerte como descanso.",q:"«Partimos…, andamos…, llegamos…» es una…",r:["Gradación","Paradoja","Hipérbole"]},
edad:{f:"Metáfora «el arrabal de senectud» y enumeración de dones del cuerpo.",v:[4,5],i:"Los bienes físicos se vuelven pesadez con la vejez.",q:"«El arrabal de senectud» es…",r:["Una metáfora","Una antítesis","Una interrogación retórica"]},
fortuna:{f:"Personificación de la Fortuna, que gira su rueda.",v:[0,1,2],i:"Los bienes son prestados e inestables.",q:"¿Qué imagen representa aquí la inestabilidad de los bienes?",r:["La rueda de la Fortuna","El río que va al mar","La flecha"]},
c14:{f:"Antítesis y enumeración: papas, emperadores y prelados frente a pobres pastores.",v:[1,2,4,5],i:"El poder igualador de la muerte.",q:"¿Qué figura enfrenta a «papas y emperadores» con «pobres pastores»?",r:["Antítesis","Símil","Sinestesia"]},
c16:{f:"Interrogaciones retóricas encadenadas, con anáfora de «qué».",v:[0,2,3,4],i:"Ubi sunt: dónde quedaron los poderosos de un pasado reciente.",q:"Estas preguntas que no esperan respuesta son…",r:["Interrogaciones retóricas","Apóstrofes a la Muerte","Exclamaciones irónicas"]},
damas:{f:"Anáfora («¿Qué se hicieron…?»), enumeración sensorial y metáfora de las llamas.",v:[0,3],i:"Ubi sunt del mundo cortesano: belleza, fiestas y amores ya pasados.",q:"Las «llamas» de los amadores son metáfora de…",r:["La pasión amorosa","Las hogueras de la guerra","Los cirios de un funeral"]},
tesoros:{f:"Interrogación retórica y metáfora «rocíos de los prados».",v:[4,5],i:"La riqueza se evapora como el rocío de la mañana.",q:"¿Qué sugiere la imagen «rocíos de los prados»?",r:["Algo que dura muy poco","La fertilidad de las tierras","Las lágrimas del rey"]},
condestable:{f:"Enumeración y paralelismo: «¿qué le fueron…? ¿Qué fueron…?».",v:[3,4],i:"El poder solo trae dolor cuando hay que dejarlo.",q:"«¿Qué le fueron sino lloros? / ¿Qué fueron sino pesares?» es un…",r:["Paralelismo","Símil","Oxímoron"]},
c24:{f:"Apóstrofe: el poeta habla a la Muerte, personificada y armada con su flecha.",v:[3,4,5],i:"Ninguna defensa sirve contra la muerte.",q:"Cuando el poeta dice «si tú vienes airada», usa…",r:["Un apóstrofe","Una metonimia","Una gradación"]},
c26:{f:"Exclamaciones, paralelismo y antítesis entre «amigo» y «enemigo».",v:[0,3],i:"Retrato del caballero ejemplar: leal con los suyos y temible en la guerra.",q:"«Amigo de sus amigos» frente a «enemigo de enemigos» forma una…",r:["Antítesis","Sinestesia","Elipsis"]},
c29:{f:"Contraste «no dejó… ni alcanzó… mas hizo», con enumeración.",v:[0,1,3],i:"El mérito está en los hechos, que darán fama, y no en el lujo.",q:"¿Qué palabra marca el paso de las riquezas a las hazañas?",r:["«mas»","«ni»","«y»"]},
c33:{f:"Personificación: la muerte llama a la puerta como una visitante.",v:[4,5],i:"Tras una vida cumplida llega el momento de morir, sin violencia.",q:"La muerte que llama a la puerta es una…",r:["Personificación","Hipérbole","Antítesis"]},
c35a:{f:"Metáfora de la muerte como «batalla temerosa».",v:[1,2],i:"Nace la segunda vida: la de la fama, más larga que la del cuerpo.",q:"La «batalla temerosa» que espera don Rodrigo es…",r:["Su propia muerte","La guerra de Granada","El pleito por una herencia"]},
c35b:{f:"Antítesis y gradación: la fama no es eterna, pero supera a la vida temporal.",v:[1,2,4,5],i:"Jerarquía de las vidas: la fama queda entre la terrenal y la eterna.",q:"¿A qué vida supera la de la fama?",r:["A la temporal","A la eterna","A ninguna"]},
c36:{f:"Paralelismo: religiosos con oraciones, caballeros con trabajos.",v:[0,1,3,4],i:"La vida eterna se gana según el estamento de cada uno.",q:"La frase de los religiosos y la de los caballeros forman un…",r:["Paralelismo","Oxímoron","Símil"]},
c37:{f:"Acumulación de «confianza», «fe» y «esperanza», y epíteto de la «vida tercera».",v:[0,1,3,4],i:"La tercera vida, la eterna, se alcanza con fe.",q:"¿Cuál es «esta otra vida tercera»?",r:["La eterna","La de la fama","La terrenal"]},
c38:{f:"Antítesis entre «querer vivir» y «querer que muera».",v:[3,4,5],i:"Aceptación serena: la voluntad humana se conforma con la divina.",q:"«Querer hombre vivir / cuando Dios quiere que muera» enfrenta…",r:["La voluntad humana y la divina","La fama y la riqueza","La juventud y la vejez"]},
c40:{f:"Repetición del verbo («dio… dio») y antítesis entre lo perdido y lo que deja.",v:[0,3,4,5],i:"Muerte en paz y consuelo de la memoria.",q:"¿Quién es «quien se la dio»?",r:["Dios","La Muerte","Su hijo Jorge"]}
};
const ultima=v=>(v.match(/[a-zñáéíóúüï]+(?=[^a-zñáéíóúüï]*$)/i)||[""])[0].toLowerCase();
// añade a la estrofa los botones que resaltan cada criterio
function explica(id,est){
  const n=N[id],a=A[id],v=n.o.split("|");
  [...est.children].forEach((s,i)=>{
    const w=ultima(v[i]),p=v[i].toLowerCase().lastIndexOf(w);
    s.textContent=v[i].slice(0,p); s.appendChild(h("span","rima r"+(i%3),v[i].slice(p,p+w.length))); s.append(v[i].slice(p+w.length));
    if(a.v.includes(i))s.classList.add("fig");
  });
  const q=[2,5].map(i=>v[i].replace(/[,;.:)»]+$/,""));
  const comp=[2,5].some(i=>silabas(v[i])===5)?" El de cinco sílabas se admite por compensación.":"";
  const filas=[["medida","Medida",`8 · 8 · 4, dos veces. Pies quebrados: «${q[0]}» y «${q[1]}».${comp}`],
    ["rimas","Rima","Consonante abc abc: "+[0,1,2].map(i=>ultima(v[i])+" / "+ultima(v[i+3])).join(", ")+"."],
    ["figuras","Figuras",a.f],["ideas","Ideas",a.i]];
  const box=h("div","analisis");box.appendChild(h("p","nota","Por qué es de Manrique. Pulsa un criterio para verlo en los versos."));
  filas.forEach(([cls,nom,txt])=>{const b=cls==="ideas"?h("div","criterio fijo"):boton("",()=>{const ya=est.classList.contains(cls);
      est.classList.remove("medida","rimas","figuras","ideas");box.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed","false"));
      if(!ya){est.classList.add(cls);b.setAttribute("aria-pressed","true")}},"criterio");
    if(cls!=="ideas")b.setAttribute("aria-pressed","false");b.appendChild(h("b",null,nom));b.appendChild(h("span",null,txt));box.appendChild(b)});
  return box;
}
