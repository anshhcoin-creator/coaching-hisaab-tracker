const ACC={
  coaching:{n:"Coaching",inL:"Coaching se mila",out:["Kiraya (Rent)","Bijli / Paani","Printing / Stationery","Staff salary","Marketing / Ad","Travel","Books / Material","Other"],in:["Student fees","Test series / Material","Other"]},
  home:{n:"Ghar",inL:"Ghar se mila",out:["Ration / Kirana","Kiraya / EMI","Bijli / Paani / Gas","Bachchon ki padhai","Dawai / Doctor","Repair / Maintenance","Other"],in:["Ghar se mila","Other"]},
  personal:{n:"Personal",inL:"Salary / mila",out:["Khana / Ghoomna","Shopping","Mobile / Recharge","Petrol / Travel","YouTube channel","Savings / Investment","Other"],in:["Salary","Other income"]}
};
const KEYS=["coaching","home","personal"];
const $=i=>document.getElementById(i);
const inr=n=>"₹"+Math.round(n).toLocaleString("en-IN");
const MN=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
let type="out",items=[],month="all",tab="all";
const acctOf=x=>ACC[x.acct]?x.acct:"coaching";
const today=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const short=n=>n>=100000?(n/100000).toFixed(n%100000?1:0).replace(/\.0$/,"")+"L":n>=1000?(n/1000).toFixed(n%1000?1:0).replace(/\.0$/,"")+"k":String(Math.round(n));
const sum=(a,t)=>a.filter(x=>x.type===t).reduce((s,x)=>s+x.amount,0);
$("dt").value=today();

/* tabs + form setup */
[["all","Sab"],["coaching","Coaching"],["home","Ghar"],["personal","Personal"]].forEach(([k,n])=>{
  const b=document.createElement("button");b.type="button";b.textContent=n;b.dataset.k=k;
  b.onclick=()=>setTab(k);$("tabs").appendChild(b);
});
KEYS.forEach(k=>{const o=document.createElement("option");o.value=k;o.textContent=ACC[k].n;$("fa").appendChild(o)});
function fillCats(){
  const s=$("cat");s.textContent="";
  ACC[$("fa").value][type].forEach(c=>{const o=document.createElement("option");o.textContent=c;s.appendChild(o)});
  $("b-in").textContent=$("fa").value==="personal"?"Salary / Mila ↓":"Mila ↓";
}
function setType(t){type=t;$("b-out").className=t==="out"?"on out":"out";$("b-in").className=t==="in"?"on in":"in";fillCats()}
$("b-out").onclick=()=>setType("out");$("b-in").onclick=()=>setType("in");
$("fa").onchange=fillCats;
function setTab(k){
  tab=k;
  if(k!=="all")$("fa").value=k;
  fillCats();render();
}
fillCats();

function fillMonths(){
  const keys=[...new Set(items.map(x=>x.date.slice(0,7)))].sort().reverse();
  const cur=month;$("mon").textContent="";
  const a=document.createElement("option");a.value="all";a.textContent="Sab";$("mon").appendChild(a);
  keys.forEach(k=>{const o=document.createElement("option");o.value=k;o.textContent=MN[+k.slice(5)-1]+" "+k.slice(0,4);$("mon").appendChild(o)});
  $("mon").value=keys.includes(cur)||cur==="all"?cur:"all";month=$("mon").value;
}
$("mon").onchange=()=>{month=$("mon").value;render()};

/* svg grouped bar chart */
const NS="http://www.w3.org/2000/svg";
function se(t,a,txt){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;return e}
function bars(host,groups,label){
  host.textContent="";
  if(!groups.length||groups.every(g=>g.v[0]+g.v[1]===0)){const e=document.createElement("div");e.className="empty";e.textContent="Graph ke liye entries add karo.";host.appendChild(e);return}
  const W=480,H=220,L=40,B=28,T=16,R=6,ph=H-B-T;
  const mx=Math.max(1,...groups.flatMap(g=>g.v)),p=Math.pow(10,Math.floor(Math.log10(mx))),r=mx/p;
  const top=(r<=1?1:r<=2?2:r<=5?5:10)*p;
  const svg=se("svg",{viewBox:`0 0 ${W} ${H}`,role:"img","aria-label":label});
  [0,.5,1].forEach(f=>{
    const y=T+ph*(1-f);
    svg.appendChild(se("line",{x1:L,x2:W-R,y1:y,y2:y,"stroke-width":1})).style.stroke="var(--line)";
    const t=svg.appendChild(se("text",{x:L-6,y:y+4,"text-anchor":"end","font-size":11},short(top*f)));t.style.fill="var(--mute)";
  });
  const gw=(W-L-R)/groups.length,bw=Math.min(26,gw/2-6);
  groups.forEach((g,i)=>{
    const cx=L+gw*i+gw/2;
    g.v.forEach((val,j)=>{
      const h=ph*val/top,x=cx+(j?2:-bw-2),y=T+ph-h;
      const rc=svg.appendChild(se("rect",{x,y,width:bw,height:Math.max(h,val>0?1:0),rx:3}));rc.style.fill=j?"var(--out)":"var(--in)";
      if(val>0&&groups.length<=6){const t=svg.appendChild(se("text",{x:x+bw/2,y:y-4,"text-anchor":"middle","font-size":10},short(val)));t.style.fill="var(--mute)"}
    });
    const t=svg.appendChild(se("text",{x:cx,y:H-9,"text-anchor":"middle","font-size":12},g.l));t.style.fill="var(--mute)";
  });
  host.appendChild(svg);
}

function render(){
  [...$("tabs").children].forEach(b=>b.className=b.dataset.k===tab?"on":"");
  const inTab=items.filter(x=>tab==="all"||acctOf(x)===tab);
  const v=inTab.filter(x=>month==="all"||x.date.startsWith(month)).sort((a,b)=>b.date.localeCompare(a.date)||b.ts-a.ts);
  const tin=sum(v,"in"),tout=sum(v,"out"),rem=tin-tout;

  /* hero */
  $("l-in").textContent=tab==="all"?"Total mila":ACC[tab].inL;
  $("rem-l").textContent=(tab==="all"?"Bacha hua (Sab khata)":"Bacha hua — "+ACC[tab].n);
  $("tin").textContent=inr(tin);$("tout").textContent=inr(tout);
  $("rem").textContent=(rem<0?"−":"")+inr(Math.abs(rem));$("rem").className="rem"+(rem<0?" neg":"");
  $("bar").style.width=(tin>0?Math.min(100,tout/tin*100):(tout>0?100:0))+"%";
  $("pct").textContent=!v.length?"Abhi koi entry nahi":tin>0?Math.round(tout/tin*100)+"% mila hua paisa kharch ho chuka"+(rem<0?" — kharch zyada hai!":""):"Abhi tak koi mila hua paisa add nahi hua";

  /* three khata cards (Sab view) */
  const A=$("accs");A.textContent="";A.style.display=tab==="all"?"":"none";
  if(tab==="all")KEYS.forEach(k=>{
    const a=items.filter(x=>acctOf(x)===k&&(month==="all"||x.date.startsWith(month)));
    const i=sum(a,"in"),o=sum(a,"out"),rm=i-o;
    const b=document.createElement("button");b.type="button";b.className="ac";b.onclick=()=>setTab(k);
    const n=document.createElement("div");n.className="n";
    const nb=document.createElement("b");nb.textContent=ACC[k].n;
    const ns=document.createElement("span");ns.textContent="Mila "+inr(i)+" · Kharch "+inr(o);
    n.append(nb,ns);
    const r=document.createElement("div");r.className="r"+(rm<0?" neg":"");r.textContent=(rm<0?"−":"")+inr(Math.abs(rm));
    b.append(n,r);A.appendChild(b);
  });

  /* charts */
  const ms=[...new Set(inTab.map(x=>x.date.slice(0,7)))].sort().slice(-6);
  bars($("ch-month"),ms.map(k=>{const a=inTab.filter(x=>x.date.startsWith(k));return{l:MN[+k.slice(5)-1],v:[sum(a,"in"),sum(a,"out")]}}),"Mahine-wise mila aur kharch");
  $("sec-acc").style.display=tab==="all"?"":"none";
  if(tab==="all"){
    const af=items.filter(x=>month==="all"||x.date.startsWith(month));
    bars($("ch-acc"),KEYS.map(k=>{const a=af.filter(x=>acctOf(x)===k);return{l:ACC[k].n,v:[sum(a,"in"),sum(a,"out")]}}),"Khata-wise mila aur kharch");
  }

  /* category bars */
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

  /* list */
  const L=$("list");L.textContent="";
  if(!v.length){const e=document.createElement("div");e.className="empty";e.textContent="Upar se pehli entry add karo.";L.appendChild(e)}
  v.forEach(x=>{
    const r=document.createElement("div");r.className="it";
    const d=document.createElement("div");d.className="dot "+x.type;d.textContent=x.type==="in"?"↓":"↑";
    const m=document.createElement("div");m.className="mid";
    const b=document.createElement("b");b.textContent=x.category;
    const s=document.createElement("span");const dd=x.date.split("-");
    s.textContent=dd[2]+" "+MN[+dd[1]-1]+(tab==="all"?" · "+ACC[acctOf(x)].n:"")+(x.note?" · "+x.note:"");
    m.append(b,s);
    const a=document.createElement("div");a.className="am "+x.type;a.textContent=(x.type==="in"?"+":"−")+inr(x.amount);
    const del=document.createElement("button");del.className="del";del.textContent="✕";del.setAttribute("aria-label","Delete");
    del.onclick=()=>{if(del.dataset.s){remove(x.id)}else{del.dataset.s=1;del.textContent="Pakka?";del.style.color="var(--out)";setTimeout(()=>{del.dataset.s="";del.textContent="✕";del.style.color=""},2500)}};
    r.append(d,m,a,del);L.appendChild(r);
  });
}

/* storage: Supabase (login ke baad har device par sync) */
const SUPABASE_URL="https://ocbgicxlnitzptnafjxs.supabase.co";
const SUPABASE_KEY="sb_publishable_PknAumGq7gQwNG8oRWr5MQ_cSoP0GBT";
const db=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
let hasAcctCol=null; /* null=unknown, true/false after first try */
function lsLoad(){try{return JSON.parse(localStorage.getItem("coachingTracker")||"[]")}catch(e){return[]}}
/* acct encode/decode: agar entries table me acct column nahi hai to category me "home::Ration" jaisa encode hota hai */
function encRow(x){
  const r={id:x.id,type:x.type,amount:x.amount,category:x.category,note:x.note||"",date:x.date,ts:x.ts};
  if(hasAcctCol)r.acct=acctOf(x);
  else if(hasAcctCol===false&&acctOf(x)!=="coaching")r.category=acctOf(x)+"::"+x.category;
  return r;
}
function decRow(r){
  let acct=r.acct,category=r.category;
  const m=/^(coaching|home|personal)::([\s\S]*)$/.exec(category||"");
  if(m){acct=acct||m[1];category=m[2]}
  return {...r,amount:+r.amount,acct:ACC[acct]?acct:"coaching",category};
}
async function insertRows(list){
  if(hasAcctCol!==false){
    const rows=list.map(x=>({id:x.id,type:x.type,amount:x.amount,category:x.category,note:x.note||"",date:x.date,ts:x.ts,acct:acctOf(x)}));
    const {error}=await db.from("entries").insert(rows);
    if(!error){hasAcctCol=true;return null}
    if(!/acct/.test(error.message||""))return error;
    hasAcctCol=false; /* column nahi hai, encode karke dobara */
  }
  const {error}=await db.from("entries").insert(list.map(encRow));
  return error||null;
}
async function save(x){
  const error=await insertRows([x]);
  if(error){$("err").textContent="Save nahi hua: "+error.message;return}
  items.push(x);fillMonths();render();
}
async function remove(id){
  const {error}=await db.from("entries").delete().eq("id",id);
  if(error){$("err").textContent="Delete nahi hua: "+error.message;return}
  items=items.filter(x=>x.id!==id);fillMonths();render();
}
$("add").onclick=async()=>{
  const amount=parseFloat($("amt").value);
  if(!(amount>0)){$("err").textContent="Sahi amount daalo.";return}
  if(!$("dt").value){$("err").textContent="Date chuno.";return}
  $("err").textContent="";
  const x={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),acct:$("fa").value,type,amount,category:$("cat").value,note:$("note").value.trim(),date:$("dt").value,ts:Date.now()};
  $("amt").value="";$("note").value="";
  await save(x);
};
function setItems(a){items=a;fillMonths();render()}
async function loadEntries(){
  let {data,error}=await db.from("entries").select("id,type,amount,category,note,date,ts,acct").order("ts",{ascending:false});
  if(error&&/acct/.test(error.message||"")){
    hasAcctCol=false;
    ({data,error}=await db.from("entries").select("id,type,amount,category,note,date,ts").order("ts",{ascending:false}));
  }else if(!error){hasAcctCol=true}
  if(error){$("sync").textContent="Data load nahi hua: "+error.message;return}
  let rows=data.map(decRow);
  const local=lsLoad().filter(l=>!rows.some(r=>r.id===l.id));
  if(local.length){
    const e2=await insertRows(local.map(x=>({...x,acct:acctOf(x)})));
    if(!e2){rows=rows.concat(local.map(x=>({...x,acct:acctOf(x)})));localStorage.removeItem("coachingTracker")}
  }
  setItems(rows);
  $("sync").textContent="Data Supabase me save hota hai — har device par sync rahega.";
}
function showApp(on){$("app").style.display=on?"":"none";$("authwrap").style.display=on?"none":""}
async function authAction(signup){
  const email=$("email").value.trim(),password=$("pass").value;
  if(!email||password.length<6){$("autherr").textContent="Email aur kam se kam 6 akshar ka password daalo.";return}
  $("autherr").textContent="Ruko...";
  const {data,error}=signup?await db.auth.signUp({email,password}):await db.auth.signInWithPassword({email,password});
  if(error){$("autherr").textContent=error.message;return}
  if(signup&&!data.session){$("autherr").textContent="Account ban gaya. Ab Login dabao.";return}
  $("autherr").textContent="";showApp(true);loadEntries();
}
$("login").onclick=()=>authAction(false);
$("signup").onclick=()=>authAction(true);
$("logout").onclick=async()=>{await db.auth.signOut();setItems([]);showApp(false)};
async function boot(){
  const {data}=await db.auth.getSession();
  if(data.session){showApp(true);loadEntries()}else{showApp(false)}
}
boot();
