// Resultados do perfil do Higor desde 30/12 (dados publicos, ver analise-higor/coletar.py)
(function(){
const A=window.ANALISE;if(!A)return;
const br=d=>d.slice(8,10)+"/"+d.slice(5,7), n=x=>x==null?"—":x.toLocaleString("pt-BR");
const ult=(v,k)=>{for(const d of Object.keys(v.hist).sort().reverse())if(v.hist[d][k]!=null)return v.hist[d][k];return null};
function bloco(){
 const vs=Object.entries(A.videos).map(([c,v])=>({c,v,views:ult(v,"views"),cur:ult(v,"curtidas"),com:ult(v,"comentarios")})).sort((a,b)=>(b.views??-1)-(a.views??-1)||b.cur-a.cur);
 const dias=Object.keys(A.seguidores).sort(),s0=A.seguidores["2026-12-29"],s1=A.seguidores[dias.at(-1)],g=s1-s0;
 const media=f=>{const l=dias.map((d,i)=>i&&f(d)?A.seguidores[d]-A.seguidores[dias[i-1]]:null).filter(x=>x!=null);return l.length?Math.round(l.reduce((a,b)=>a+b,0)/l.length):0};
 const kpi=[[n(s1),"seguidores hoje","dupla"],[(g>0?"+":"")+n(g),"ganhos desde 30/12","grafico"],[vs.length,"publicações desde 30/12","filme"],[n(vs.reduce((s,x)=>s+(x.views||0),0)),"visualizações somadas","ver"]];
 return `<section id="resultados"><h2>${ico("grafico")}Resultados desde 30/12</h2>
 <div class="kpi">${kpi.map(([a,t,d])=>`<div>${ico(d)}<span><b>${a}</b>${t}</span></div>`).join("")}</div>
 <h2>${ico("agenda")}Seguidores dia a dia</h2>
 <div class="avisos" style="margin:0 0 14px"><div class="aviso"><b>Antes (19 a 29/12)</b>Média de ${n(media(d=>d<"2026-12-30"))} seguidores novos por dia</div><div class="aviso"><b>A partir de 30/12</b>Média de ${n(media(d=>d>="2026-12-30"))} seguidores novos por dia</div></div>
 ${tab([["Data"],["Período"],["Seguidores","q"],["Ganho no dia","q"]],dias.map((d,i)=>{const dif=i?A.seguidores[d]-A.seguidores[dias[i-1]]:null;return[`<span class="dt">${br(d)}</span>`,d<"2026-12-30"?"Antes":`<span class="selo">Desde 30/12</span>`,n(A.seguidores[d]),dif==null?"—":(dif>0?"+":"")+n(dif)]}).reverse(),"","dias seg")}
 <h2>${ico("ver")}Os que mais viralizaram</h2>
 ${tab([["Nº","n"],["Capa"],["Vídeo"],["Data","data"],["Visualizações","q"],["Curtidas","q"],["Comentários","q"],["Ações","ac",""]],
  vs.map((x,i)=>[i+1,`<img class="mini" src="ig/${x.c}.jpg" alt="">`,`<b>${$((!x.v.texto||/^(Video|Photo) (by|shared)/.test(x.v.texto)?"Vídeo sem legenda":x.v.texto).slice(0,70))}</b>${x.v.dono!=="higorlaus.agro"?"<br><small>Colaboração com o Uilis</small>":""}`,`<span class="dt">${br(x.v.data)}</span>`,x.v.tipo==="p"&&x.views==null?"<small>Foto, sem contagem</small>":n(x.views),n(x.cur),n(x.com),`<a class="bx" href="https://www.instagram.com/${x.v.tipo==="p"?"p":"reel"}/${x.c}/" target="_blank" rel="noopener">${ico("seta")}Abrir</a>`]),"","res")}
 <p style="margin-top:12px"><small>Dados públicos do Instagram, sem acesso à conta. Seguidores de 19/12 a 31/12: Social Blade. Atualizado em ${A.atualizado}. Não inclui stories, retenção nem alcance.</small></p></section>`;
}
document.head.insertAdjacentHTML("beforeend",`<style>@media(max-width:700px){
#nav a[href="#analytics"]{grid-column:1/-1}
table.res tr{display:grid;grid-template-columns:72px 1fr 1fr 1fr;gap:6px 8px;padding:10px}
table.res td{display:block;width:auto!important;border:0;padding:0;text-align:left;background:none!important}
table.res td::before{display:block;font-size:9px;letter-spacing:0}table.res td.n{display:none}
table.res td:nth-child(2){grid-column:1;grid-row:1/span 4}table.res td:nth-child(2)::before,table.res td:nth-child(3)::before,table.res td.ac::before{display:none}
table.seg tr{display:grid!important;grid-template-columns:52px 1fr auto auto!important;column-gap:10px;align-items:center}table.seg td{grid-row:1!important;grid-column:auto!important}table.seg td.q{font-size:16px!important;text-align:right!important}
table.res .mini{width:72px;height:104px}table.res td:nth-child(3){grid-column:2/-1;font-size:14px}
table.res td.data{display:none}table.res td.q{font-size:18px!important}table.res td.ac{grid-column:2/-1}table.res td.ac .bx{margin:0}}</style>`);
function por(){
 const k=location.hash.slice(1);
 nav.insertAdjacentHTML("beforeend",`<a href="#analytics" class="${k==="analytics"?"on":""}">${ico("grafico")}Analytics</a>`);
 if(k==="analytics"){nav.querySelectorAll("a:not([href='#analytics'])").forEach(a=>a.classList.remove("on"));
  m.innerHTML=`<div class="topo"><img src="fotos/${P.higor.foto}.jpg" alt=""><div><h1>Analytics do perfil</h1><p>${P.higor.nome} · @higorlaus.agro</p></div></div>`+bloco();}
 else if(k==="higor"){const a=document.querySelector("#m .avisos");a&&a.insertAdjacentHTML("afterend",`<a class="colab" href="#analytics">${ico("grafico")}<span><b>Analytics do perfil</b><small>Seguidores e vídeos desde 30/12</small></span>${ico("seta")}</a>`)}
}
addEventListener("hashchange",por);por();
})();
