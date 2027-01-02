// Balanco: videos do Samuel x outros do perfil (PREVIA)
(function(){
const A=window.ANALISE;if(!A)return;
const MEUS=window.MEUS||{};   // preenchido sozinho por analise-higor/reconhecer.py
const n=x=>x==null?"—":x.toLocaleString("pt-BR");
const ult=(v,k)=>{for(const d of Object.keys(v.hist).sort().reverse())if(v.hist[d][k]!=null)return v.hist[d][k];return null};
const meio=l=>{l=l.filter(x=>x!=null).sort((a,b)=>a-b);if(!l.length)return null;const i=l.length>>1;return l.length%2?l[i]:Math.round((l[i-1]+l[i])/2)};
function bloco(){
 const vs=Object.entries(A.videos).map(([c,v])=>({c,v,views:ult(v,"views"),cur:ult(v,"curtidas"),com:ult(v,"comentarios")}));
 const reels=vs.filter(x=>x.v.tipo!=="p"), meus=reels.filter(x=>MEUS[x.c]), parc=reels.filter(x=>!MEUS[x.c]&&x.v.dono!=="higorlaus.agro"), outros=reels.filter(x=>!MEUS[x.c]&&x.v.dono==="higorlaus.agro");
 const linha=(nome,l)=>[`<b>${nome}</b>`,n(l.length),n(meio(l.map(x=>x.views))),n(meio(l.map(x=>x.cur))),n(meio(l.map(x=>x.com)))];
 const dias=Object.keys(A.seguidores).sort(),g=A.seguidores[dias.at(-1)]-A.seguidores["2026-12-29"];
 const kpi=[[(g>0?"+":"")+n(g),"seguidores desde 30/12","grafico"],[V.filter(v=>v.p==="higor"||(v.p==="parceria"&&v.sit==="Postado")).length,"vídeos produzidos para ele","filme"],[meus.length,"meus no perfil","enviado"],[vs.length,"publicações no perfil","ver"]];
 return `<section id="balanco"><h2>${ico("grafico")}Balanço do mês · 30/12 a 31/01</h2>
 <div class="kpi">${kpi.map(([a,t,d])=>`<div>${ico(d)}<span><b>${a}</b>${t}</span></div>`).join("")}</div>
 <h2>${ico("filme")}Meus vídeos × os outros</h2>
 ${tab([["Grupo"],["Vídeos","q"],["Visualizações","q"],["Curtidas","q"],["Comentários","q"]],[linha("Meus",meus),linha("Outros dele",outros),linha("Parcerias",parc)],"","bal")}
 <p style="margin:10px 0 0"><small>Valor do meio de cada grupo, para um vídeo viral não distorcer. Fotos ficam fora. ${meus.length<3||meus.some(x=>Date.now()-new Date(x.v.data.replace(" ","T"))<6048e5)?"Vídeos meus no perfil até agora: "+meus.length+". Ainda é cedo para concluir.":""}</small></p></section>`;
}
document.head.insertAdjacentHTML("beforeend",`<style>#balanco{margin-bottom:24px}@media(max-width:700px){table.bal tr{display:grid!important;grid-template-columns:repeat(4,1fr);gap:6px;padding:10px}table.bal td{display:block;width:auto!important;border:0;padding:0!important;text-align:left!important;background:none!important}table.bal td:first-child{grid-column:1/-1}table.bal td:first-child::before{display:none}table.bal td::before{display:block;font-size:9px;letter-spacing:0}}</style>`);
function por(){ if(location.hash==="#analytics"){const t=m.querySelector(".topo");t&&t.insertAdjacentHTML("afterend",bloco())} }
addEventListener("hashchange",por);por();
})();
