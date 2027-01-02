const $=s=>document.querySelector(s), HK=window.HK||{}, cycles=Object.keys(HK).sort().reverse();
const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const MODE_IN={basic:"easy",easy:"easy",advanced:"basic",expert:"advanced"}, MODE_OUT={easy:"basic",basic:"advanced",advanced:"expert"};
const qMode=()=>{try{return MODE_IN[new URLSearchParams(location.search).get("mode")]||null}catch(e){return null}};
let _B0=null;
const BASIC0=()=>{if(_B0===null){try{const qs=new URLSearchParams(location.search), q=qMode(); let m=null; try{m=localStorage.getItem("hk_mode")}catch(e){}
  _B0=qs.get("demo")?q==="basic":q?q!=="advanced":m?m!=="advanced":PUB}catch(e){return false}} return _B0};
const fmtc=c=>{if(!BASIC0()) return `${c.slice(6,8)} ${MON[+c.slice(4,6)-1]} ${c.slice(8,10)}Z`;
 const d=new Date(Date.UTC(+c.slice(0,4),+c.slice(4,6)-1,+c.slice(6,8),+c.slice(8,10))+288e5); return `${d.getUTCDate()} ${MON[d.getUTCMonth()]} ${String(d.getUTCHours()).padStart(2,"0")}:00`};
const WH=()=>{const d=(HK[cyc]||{})[ens]; return !!(d&&d.tracks_withheld)};
const LIVEF=["ifsens","aifsens","deepmind"];
let PICKED=false;
let CHOSEN=false, PATHS=null, PATHC=null, MIX=null;
const tUcy=c=>Date.UTC(+c.slice(0,4),+c.slice(4,6)-1,+c.slice(6,8),+c.slice(8,10));
const issuedTxt=(d,c)=>{const H=36e5, p=n=>String(n).padStart(2,"0"), f=t=>{const x=new Date(t+8*H); return `${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][x.getUTCDay()]} ${x.getUTCDate()} ${MON[x.getUTCMonth()]} ${x.getUTCFullYear()}, ${p(x.getUTCHours())}:${p(x.getUTCMinutes())}`};
 const t0=tUcy(c), g=d&&d.generated?Date.parse(String(d.generated).replace(" ","T")+":00Z"):NaN;
 if(g>=t0&&g-t0<=48*H) return `Issued ${f(g)} (Hong Kong time)`;
 return `${ens==="era5"?"From ERA5,":"Forecast started"} ${f(t0)} (Hong Kong time)`+(isFinite(g)?`, chances worked out in ${new Date(g+8*H).getUTCFullYear()}`:"")};
const issuedDiv=(d,c)=>`<div class="iss">${issuedTxt(d,c)}</div>`;
const ZHPG=/^zh/.test(document.documentElement.lang||"");
const pcOf=(dd,sg)=>{if(!dd||dd.quiet)return 0; const E=dd.event, n=E&&E[sg]?E[sg].n:(dd[sg]&&dd[sg].any?dd[sg].any[0]:0);
 return (dd.members||0)<=1?(n?100:0):Math.round(100*n/(dd.members||50))};
function cmpBlock(){if(!LIVEF.includes(ens)||window.HK_DEMO)return "";
 const t0=tUcy(cyc), R=[], cls=c=>ens==="ifsens"?(+c.slice(8,10))%12:0;
 const row=(c,e,lab,me)=>{const dd=(HK[c]||{})[e]; R.push(`<tr${me?' class="me"':""}><td>${me?lab:`<a href="#" data-c="${c}" data-e="${e}">${lab}</a> <span class="note">${fmtc(c)}</span>`}</td>`
  +["No1","No3","No8","No10"].map(sg=>`<td>${pcOf(dd,sg)}%</td>`).join("")+"</tr>")};
 row(cyc,ens,"This run",true);
 const pv=cycles.find(c=>c<cyc&&(HK[c]||{})[ens]&&cls(c)===cls(cyc)); if(pv)row(pv,ens,"Previous run");
 LIVEF.filter(e=>e!==ens).forEach(e=>{const c=cycles.find(x=>(HK[x]||{})[e]&&tUcy(x)<=t0&&tUcy(x)>=t0-432e5); if(c)row(c,e,FCN[e])});
 return R.length>1?`<table class="cmp"><tr><th></th><th>No. 1</th><th>No. 3</th><th>No. 8</th><th>No. 10</th></tr>${R.join("")}</table>`:""}
document.addEventListener("click",ev=>{const a=ev.target.closest&&ev.target.closest(".cmp a[data-c]"); if(!a)return; ev.preventDefault();
 cyc=a.dataset.c; ens=a.dataset.e; mode=modeOf(ens)||mode; PICKED=true; CHOSEN=true; sel=null; selH=null; head(); load()});
const HKOTC={TC1:[1,"Standby Signal No. 1","一號戒備信號"],TC3:[3,"Strong Wind Signal No. 3","三號強風信號"],
 TC8NE:[8,"No. 8 Northeast Gale or Storm Signal","八號東北烈風或暴風信號"],TC8SE:[8,"No. 8 Southeast Gale or Storm Signal","八號東南烈風或暴風信號"],
 TC8SW:[8,"No. 8 Southwest Gale or Storm Signal","八號西南烈風或暴風信號"],TC8NW:[8,"No. 8 Northwest Gale or Storm Signal","八號西北烈風或暴風信號"],
 TC9:[9,"Increasing Gale or Storm Signal No. 9","九號烈風或暴風風力增強信號"],TC10:[10,"Hurricane Signal No. 10","十號颶風信號"]};
function hkoNow(){const box=document.getElementById("hkonow"); if(!box||window.HK_DEMO)return;
 fetch("https://data.weather.gov.hk/weatherAPI/opendata/weather.php?dataType=warnsum&lang=en",{cache:"no-store"}).then(r=>r.json()).then(j=>{
  const w=j&&j.WTCSGNL, s=w&&w.actionCode!=="CANCEL"&&HKOTC[w.code];
  if(!s){box.style.display="none"; box.innerHTML=""; return}
  const t=w.issueTime?Date.parse(w.issueTime):NaN, x=isNaN(t)?null:new Date(t+288e5), p=n=>String(n).padStart(2,"0");
  const hm=x?`${p(x.getUTCHours())}:${p(x.getUTCMinutes())}`:"";
  box.style.borderLeftColor=SIGV[s[0]]||"var(--no3)";
  box.innerHTML=ZHPG?`香港天文台的<b>${s[2]}</b>現正生效${x?`（${x.getUTCMonth()+1}月${x.getUTCDate()}日 ${hm} 發出）`:""}。 <a href="https://www.hko.gov.hk/tc/index.html">香港天文台網頁</a>`
   :`The Hong Kong Observatory has the <b>${s[1]}</b> in force${x?` (issued ${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][x.getUTCDay()]} ${x.getUTCDate()} ${MON[x.getUTCMonth()]} ${hm})`:""}. <a href="https://www.hko.gov.hk/en/index.html">HKO website</a>`;
  box.style.display=""}).catch(()=>{})}
{const fh=document.getElementById("feedh"); if(fh&&ZHPG){fh.href="../data/feed-zh.xml"; fh.title="香港熱帶氣旋警告信號預測"}}
const hktS=t=>{const d=new Date(t+8*36e5), z=n=>String(n).padStart(2,"0"); return `${d.getUTCDate()} ${MON[d.getUTCMonth()]} ${z(d.getUTCHours())}:${z(d.getUTCMinutes())}`};
function etaOf(e,c){const rs=cycles.filter(x=>(HK[x]||{})[e]&&HK[x][e].generated); if(!rs.length)return null;
 let D=rs.filter(x=>tUcy(rs[0])-tUcy(x)<=5*864e5).map(x=>[x.slice(8,10),(Date.parse(HK[x][e].generated.replace(" ","T")+":00Z")-tUcy(x))/36e5]).filter(x=>x[1]>0&&x[1]<48);
 if(!D.length)return null; const lo=Math.min(...D.map(x=>x[1])); D=D.filter(x=>x[1]<=lo+12);
 const med=a=>{a=a.slice().sort((p,q)=>p-q); return a[Math.floor(a.length/2)]}, same=D.filter(x=>x[0]===c.slice(8,10)).map(x=>x[1]);
 return tUcy(c)+med(same.length>=2?same:D.map(x=>x[1]))*36e5}
function nextRun(e){const last=cycles.find(x=>(HK[x]||{})[e]); if(!last)return null;
 const step=h=>new Date(tUcy(last)+h*36e5).toISOString().slice(0,13).replace(/[-T]/g,"");
 let c=step(6); if(e==="ifsens"&&/(06|18)$/.test(c)&&c<"2026101906") c=step(12);
 const t=etaOf(e,c); return t?{c,t}:null}
const NAv=d=>!!d&&d.ens==="deepmind"&&!!d.quiet;
const EMPTYR=x=>!!x&&Array.isArray(x.storms)&&!x.storms.length;
const DEFE=c=>{const a=HK[c]||{}; return a.deepmind&&!a.deepmind.quiet?"deepmind":a.ifsens?"ifsens":a.tigge?"tigge":a.gefs?"gefs":a.era5?"era5":BASIC?null:a.aifsens?"aifsens":a.pangu?"pangu":a.deepmind?"deepmind":null};
const DEFR=c=>{const a=HK[c]||{}; return !!(a.deepmind&&!a.deepmind.quiet||a.ifsens||a.tigge)};
const OPEN=()=>{const r=cycles.filter(RECENT), dm=r.find(c=>(HK[c]||{}).deepmind); return dm&&!HK[dm].deepmind.quiet?dm:r.find(c=>(HK[c]||{}).ifsens)||null};
const PHINT=()=>`Each line is one possible path from ECMWF physics (IFS)${PATHC===cyc?"":", its run of "+fmtc(PATHC)}; its colour shows the signal expected along it. Everything else on this page is Google DeepMind's forecast: Google's terms don't allow showing its paths while the forecast is live. Click a line to see that path on its own.`;
const pathRun=c=>{const t=tUcy(c), ok=x=>!!(HK[x]||{}).ifsens&&Math.abs(tUcy(x)-t)<=12*36e5; if(ok(c))return c;
 return cycles.filter(ok).sort((x,y)=>Math.abs(tUcy(x)-t)-Math.abs(tUcy(y)-t)||(x<y?-1:1))[0]||null};
const GZ=true;
const gzInflate=u=>{const n=u.length; if(n<18||u[0]!==31||u[1]!==139||u[2]!==8)throw Error("not gzip");
 let p=10, bb=0, bc=0, op=0, last=0, FIX=null; const fl=u[3];
 if(fl&4)p+=2+(u[10]|u[11]<<8); if(fl&8)while(u[p++]); if(fl&16)while(u[p++]); if(fl&2)p+=2;
 const size=(u[n-4]|u[n-3]<<8|u[n-2]<<16|u[n-1]<<24)>>>0; let o=new Uint8Array(size||1024);
 const room=k=>{if(op+k>o.length){const t=new Uint8Array(Math.max(2*o.length,op+k)); t.set(o.subarray(0,op)); o=t}};
 const bits=k=>{let v=bb; while(bc<k){if(p>=n)throw Error("gzip cut short"); v|=u[p++]<<bc; bc+=8} bb=v>>>k; bc-=k; return v&((1<<k)-1)};
 const huff=L=>{const cnt=new Uint16Array(16), off=new Uint16Array(16), sym=new Uint16Array(L.length); L.forEach(l=>cnt[l]++); cnt[0]=0;
  for(let i=1;i<15;i++)off[i+1]=off[i]+cnt[i]; L.forEach((l,s)=>{if(l)sym[off[l]++]=s}); return [cnt,sym]};
 const dec=([cnt,sym])=>{let code=0, first=0, idx=0;
  for(let len=1;len<16;len++){code|=bits(1); const c=cnt[len]; if(code-c<first)return sym[idx+code-first]; idx+=c; first+=c; first<<=1; code<<=1}
  throw Error("bad gzip code")};
 const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258], LX=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],
  DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577], DX=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13];
 while(!last){last=bits(1); const ty=bits(2); let lc, dc;
  if(ty===0){bb=0; bc=0; if(p+4>n)throw Error("gzip cut short"); const k=u[p]|u[p+1]<<8; p+=4; if(p+k>n)throw Error("gzip cut short");
   room(k); o.set(u.subarray(p,p+k),op); op+=k; p+=k; continue}
  if(ty===1){if(!FIX){const L=[]; for(let i=0;i<288;i++)L.push(i<144?8:i<256?9:i<280?7:8); FIX=[huff(L),huff(new Array(30).fill(5))]} [lc,dc]=FIX}
  else if(ty===2){const nl=bits(5)+257, nd=bits(5)+1, nc=bits(4)+4, O=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15], C=new Array(19).fill(0);
   for(let i=0;i<nc;i++)C[O[i]]=bits(3); const ch=huff(C), L=[];
   while(L.length<nl+nd){const s=dec(ch); if(s<16){L.push(s); continue} if(s===16&&!L.length)throw Error("bad gzip lengths");
    const v=s===16?L[L.length-1]:0; let r=s===16?3+bits(2):s===17?3+bits(3):11+bits(7); while(r--)L.push(v)}
   if(L.length>nl+nd)throw Error("bad gzip lengths"); lc=huff(L.slice(0,nl)); dc=huff(L.slice(nl))}
  else throw Error("bad gzip block");
  for(;;){let s=dec(lc); if(s<256){room(1); o[op++]=s; continue} if(s===256)break; s-=257; if(s>28)throw Error("bad gzip length");
   const k=LB[s]+bits(LX[s]), d=dec(dc); if(d>29)throw Error("bad gzip distance"); const dist=DB[d]+bits(DX[d]); if(dist>op)throw Error("bad gzip distance");
   room(k); for(let i=0;i<k;i++,op++)o[op]=o[op-dist]}}
 if(op!==size)throw Error("gzip size mismatch"); return o.subarray(0,op)};
const gzText=async b=>{const u=new Uint8Array(b); if(u[0]!==31||u[1]!==139)return new TextDecoder().decode(u);
 if(window.DecompressionStream){try{return await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).text()}catch(e){}}
 return new TextDecoder().decode(gzInflate(u))};
const RJ={};
function runJS(name,ok,bad){
 if(!GZ){const s=document.createElement("script"); s.src=`../data/${name}.js`; if(ok)s.onload=()=>ok(); if(bad)s.onerror=()=>bad(); document.head.appendChild(s); return}
 const p=RJ[name]||(RJ[name]=fetch(`../data/${name}.js.gz`).then(r=>{if(!r.ok)throw Error("no file "+name); return r.arrayBuffer()}).then(gzText)
  .then(t=>{const s=document.createElement("script"); s.text=t; document.head.appendChild(s)}).finally(()=>{delete RJ[name]}));
 p.then(()=>{if(ok)ok()},()=>{if(bad)bad()})}
