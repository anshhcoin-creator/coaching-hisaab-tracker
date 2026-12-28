const CATS={out:["Kiraya (Rent)","Bijli / Paani","Printing / Stationery","Staff salary","Marketing / Ad","Travel","Books / Material","Other"],in:["Student fees","Test series / Material","Other"]};
const $=i=>document.getElementById(i);
const inr=n=>"₹"+Math.round(n).toLocaleString("en-IN");
const MN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
let type="out",items=[],month="all";
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
$("dt").value=today();

function fillCats(){const s=$("cat");s.textContent="";CATS[type].forEach(c=>{const o=document.createElement("option");o.textContent=c;s.appendChild(o)})}
function setType(t){type=t;$("b-out").className=t==="out"?"on out":"out";$("b-in").className=t==="in"?"on in":"in";fillCats()}
$("b-out").onclick=()=>setType("out");$("b-in").onclick=()=>setType("in");fillCats();

function fillMonths(){
  const keys=[...new Set(items.map(x=>x.date.slice(0,7)))].sort().reverse();
  const cur=month;$("mon").textContent="";
  const a=document.createElement("option");a.value="all";a.textContent="Sab";$("mon").appendChild(a);
  keys.forEach(k=>{const o=document.createElement("option");o.value=k;o.textContent=MN[+k.slice(5)-1]+" "+k.slice(0,4);$("mon").appendChild(o)});
  $("mon").value=keys.includes(cur)||cur==="all"?cur:"all";month=$("mon").value;
}
$("mon").onchange=()=>{month=$("mon").value;render()};

function render(){
  const v=items.filter(x=>month==="all"||x.date.startsWith(month)).sort((a,b)=>b.date.localeCompare(a.date)||b.ts-a.ts);
  const tin=v.filter(x=>x.type==="in").reduce((s,x)=>s+x.amount,0);
  const tout=v.filter(x=>x.type==="out").reduce((s,x)=>s+x.amount,0);
  const rem=tin-tout;
  $("tin").textContent=inr(tin);$("tout").textContent=inr(tout);
  $("rem").textContent=(rem<0?"−":"")+inr(Math.abs(rem));$("rem").className="rem"+(rem<0?" neg":"");
  const p=tin>0?Math.min(100,tout/tin*100):(tout>0?100:0);
  $("bar").style.width=p+"%";
  $("pct").textContent=!v.length?"Abhi koi entry nahi":tin>0?Math.round(tout/tin*100)+"% kamai kharch ho chuki"+(rem<0?" — kharch zyada hai!":""):"Abhi tak koi income add nahi hui";
  const L=$("list");L.textContent="";
  if(!v.length){const e=document.createElement("div");e.className="empty";e.textContent="Upar se pehli entry add karo.";L.appendChild(e)}
  v.forEach(x=>{
    const r=document.createElement("div");r.className="it";
    const d=document.createElement("div");d.className="dot "+x.type;d.textContent=x.type==="in"?"↓":"↑";
    const m=document.createElement("div");m.className="mid";
    const b=document.createElement("b");b.textContent=x.category;
    const s=document.createElement("span");const dd=x.date.split("-");s.textContent=dd[2]+" "+MN[+dd[1]-1]+(x.note?" · "+x.note:"");
    m.append(b,s);
    const a=document.createElement("div");a.className="am "+x.type;a.textContent=(x.type==="in"?"+":"−")+inr(x.amount);
    const del=document.createElement("button");del.className="del";del.textContent="✕";del.setAttribute("aria-label","Delete");
    del.onclick=()=>{if(del.dataset.s){remove(x.id)}else{del.dataset.s=1;del.textContent="Pakka?";del.style.color="var(--out)";setTimeout(()=>{del.dataset.s="";del.textContent="✕";del.style.color=""},2500)}};
    r.append(d,m,a,del);L.appendChild(r);
  });
  const by={};v.filter(x=>x.type==="out").forEach(x=>by[x.category]=(by[x.category]||0)+x.amount);
  const C=$("cats");C.textContent="";const ks=Object.keys(by).sort((a,b)=>by[b]-by[a]);
  $("catsec").style.display=ks.length?"":"none";
  ks.forEach(k=>{
    const w=document.createElement("div");w.style.margin="8px 0";
    const t=document.createElement("div");t.style.cssText="display:flex;justify-content:space-between;font-size:13px";
    const n=document.createElement("span");n.textContent=k;const q=document.createElement("b");q.textContent=inr(by[k]);t.append(n,q);
    const br=document.createElement("div");br.className="bar";br.style.height="6px";const f=document.createElement("i");f.style.width=(by[k]/tout*100)+"%";br.appendChild(f);
    w.append(t,br);C.appendChild(w);
  });
}

/* storage: db when available, else this browser only */
function lsLoad(){try{return JSON.parse(localStorage.getItem("coachingTracker")||"[]")}catch(e){return[]}}
function lsSave(){try{localStorage.setItem("coachingTracker",JSON.stringify(items))}catch(e){}}
async function save(x){
  items.push(x);lsSave();fillMonths();render();
}
async function remove(id){
  items=items.filter(x=>x.id!==id);lsSave();fillMonths();render();
}
$("add").onclick=async()=>{
  const amount=parseFloat($("amt").value);
  if(!(amount>0)){$("err").textContent="Sahi amount daalo.";return}
  if(!$("dt").value){$("err").textContent="Date chuno.";return}
  $("err").textContent="";
  const x={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),type,amount,category:$("cat").value,note:$("note").value.trim(),date:$("dt").value,ts:Date.now()};
  $("amt").value="";$("note").value="";
  await save(x);
};
function setItems(a){items=a;fillMonths();render()}
async function boot(){
  setItems(lsLoad());$("sync").textContent="Data isi browser/phone me save hota hai (localStorage).";
}
boot();
