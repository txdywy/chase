// Four individual Arsham physical Silkstone sculptures: HPJ27 white 930,
// HPJ31 gray off-road Safari, HPJ33 black Bullitt Mustang, HPJ34 bronze
// patina Deora II. Source photos: official Mattel product pages in metadata.
// Shared period-body cross sections are adapted to each physical casting;
// all erosion placements, hardware and material palettes are distinct.
import{pack as porsche}from'./road100-preferred-g.js?v=4';
import{pack as ford}from'./road100-preferred-l.js?v=3';
import{pack as deora}from'./roaddesigner-hpj34-base.js?v=1';
import{lin,STRIDE}from'./mesh.js?v=5';import{parts26}from'./road26f.js?v=3';import{K}from'./car.js?v=7';
import{mix,unit,smooth,bump}from'./road100-trim.js?v=1';
const P='designer-hpj27',S='designer-hpj31',M='designer-hpj33',D='designer-hpj34';
const ps='100-56575-silver',ms='100-56590-red',ds='designer-hjv83';
const entries={
 [P]:{pack:porsche,base:ps,color:'#e8e5dd',inner:'#a9a7a0',facet:['#aaa9a5','#c6c5bd','#e0ded7','#b5b4ad','#f1eee7'],patches:[
 {face:'top',d:.681,x:.041,du:.273,dv:.334,depth:.107,seed:17},
 {face:'side',d:1.659,y:.566,du:.259,dv:.14,depth:.087,seed:43,sign:1},
 {face:'side',d:2.572,y:.576,du:.267,dv:.133,depth:.089,seed:31,sign:-1},
 {face:'roof',d:2.255,x:.098,du:.164,dv:.219,depth:.080,seed:53}]},
 [S]:{pack:porsche,base:ps,color:'#bfc1bf',inner:'#6f7372',facet:['#747a77','#969b98','#c6cbc6','#a8ada9','#e0e1dc'],patches:[
 {face:'top',d:.78,x:.21,du:.31,dv:.24,depth:.069,seed:27},
 {face:'side',d:1.77,y:.75,du:.24,dv:.16,depth:.069,seed:38,sign:1},
 {face:'side',d:2.20,y:.66,du:.29,dv:.14,depth:.078,seed:62,sign:-1},
 {face:'top',d:3.94,x:.22,du:.19,dv:.16,depth:.060,seed:47},
 {face:'roof',d:2.42,x:-.30,du:.14,dv:.12,depth:.048,seed:71}]},
 [M]:{pack:ford,base:ms,color:'#303335',inner:'#141719',facet:['#15181a','#24292b','#3e4545','#515959','#737b7b'],patches:[
 {face:'top',d:.88,x:-.30,du:.42,dv:.24,depth:.096,seed:19},
 {face:'top',d:1.31,x:.2,du:.20,dv:.17,depth:.074,seed:23},
 {face:'side',d:1.97,y:.70,du:.36,dv:.19,depth:.084,seed:37,sign:1},
 {face:'side',d:2.73,y:.77,du:.25,dv:.17,depth:.079,seed:71,sign:-1},
 {face:'roof',d:2.62,x:.15,du:.19,dv:.13,depth:.063,seed:47},
 {face:'top',d:4.26,x:-.21,du:.26,dv:.22,depth:.076,seed:61}]},
 [D]:{pack:deora,base:ds,color:'#319d97',inner:'#966433',facet:['#956137','#c17938','#dbac62','#b9894a','#7c553a'],patches:[
 {face:'side',d:2.53,y:.65,du:.35,dv:.18,depth:.082,seed:17,sign:1},
 {face:'side',d:2.04,y:.63,du:.28,dv:.20,depth:.084,seed:41,sign:-1},
 {face:'top',d:.57,x:.25,du:.18,dv:.16,depth:.061,seed:43},
 {face:'top',d:3.12,x:-.26,du:.28,dv:.14,depth:.070,seed:51},
 {face:'top',d:4.18,x:.50,du:.20,dv:.17,depth:.074,seed:79},
 {face:'roof',d:1.06,x:.15,du:.15,dv:.17,depth:.052,seed:23}]}
};
const rand=(a,b=0)=>{let v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v);};
const noise=(x,y,z)=>{const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),a=smooth(x-X),b=smooth(y-Y),c=smooth(z-Z),h=(i,j,k)=>rand(i*19.17+j*71.51+k*13.71,97+k*5.83);const plane=k=>mix(mix(h(X,Y,k),h(X+1,Y,k),a),mix(h(X,Y+1,k),h(X+1,Y+1,k),a),b);return mix(plane(Z),plane(Z+1),c);};
const norm=v=>{let r=Math.hypot(...v)||1;return v.map(x=>x/r);};
const sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function triangle(g,a,b,c,col,mat){const n=norm(cross(sub(b,a),sub(c,a)));if(n.every(x=>x===0))return;g.tri(g.add(a,n,col,mat),g.add(b,n,col,mat),g.add(c,n,col,mat));}
function erode(ctx,kit,e,p){
 const {g,G,S,dz,bonnet,side,screen,hero,close,hi,far,paint}=ctx,{grid,range,C}=kit;
 const skin=ctx.paint,dark=lin(e.inner).map((q,j)=>Math.max(.02,Math.min(1,q+skin[j]-lin(e.color)[j]))),colors=e.facet.map(lin),mat=C(.63,.025,.20),mineral=C(.58,.06,.32),sign=p.sign||1;
 // Two directional fractures cross the hood and door stamps.
 const vein=e===entries[P]?a=>1+.39*bump(Math.sin(a*1.5-.4),.28)+.12*Math.sin(5*a):()=>1;
 const v0=p.face==='side'?p.y:p.x,RR=a=>vein(a)*(1+.14*Math.sin(a*3+p.seed)+.095*Math.cos(a*7+p.seed*.73)+.04*Math.sin(a*11-p.seed*.3)+.035*Math.cos(a*17+p.seed));
 // Roof surface parameterization uses the donor's real curved central roof.
 const at=(d,v,l=0)=>{
  if(p.face==='side'){const q=side(d,v,l);return[q[0]*sign,q[1],q[2]];}
  if(p.face==='roof'&&screen){const w=S.cabin.roof||.60,u=unit((d-S.cabin.b)/(S.cabin.c-S.cabin.b)),q=screen(1,u,Math.min(.97,Math.abs(v)/w));return[q[0]*Math.sign(v),q[1]+l,q[2]];}
  return bonnet(d,v,l);
 };
 const radial=(d,v)=>{let x=(d-p.d)/p.du,y=(v-v0)/p.dv,a=Math.atan2(y,x);return Math.hypot(x,y)/RR(a);};
 const radialPoint=(a,r,l)=>at(p.d+p.du*r*RR(a)*Math.cos(a),v0+p.dv*r*RR(a)*Math.sin(a),l);
 // Remove only local shell triangles from the actual physical casting, with a
 // wider hand-shaped rim covering the irregular original tessellation.
 // Far LOD uses a dark shallow relief rather than perforating large triangles.
 // Retain the continuous white shell underneath the mineral bed. Move each
 // shared vertex only once, rolling the perimeter into the original panel.
 if(e===entries[P]&&close){
  for(let k=0;k<g.v.length;k+=STRIDE){
   const x=g.v[k],y=g.v[k+1],d=g.v[k+2]-G.z0,lateral=p.face==='side',v=lateral?y:x;
   if(g.v[k+16]!==0||Math.abs(d-p.d)>p.du*2||Math.abs(v-v0)>p.dv*2)continue;
   const r=radial(d,v);
   if(r>=1.10)continue;
   const surface=at(d,v);
   if(lateral?Math.abs(x-surface[0])>.08:Math.abs(y-surface[1])>.08)continue;
   const fall=p.depth*1.08*(1-smooth((r-.42)/.68));
   if(lateral)g.v[k]-=sign*fall;
   else g.v[k+1]-=fall;
  }
 }else if(close){const kept=[];for(let i=0;i<g.i.length;i+=3){const t=g.i.slice(i,i+3).map(k=>k*STRIDE),q=t.map(k=>[g.v[k],g.v[k+1],g.v[k+2]-G.z0]),m=q.reduce((s,a)=>s.map((x,j)=>x+a[j]/3),[0,0,0]),[x,y,d]=m,v=p.face==='side'?y:x;
   if(t.some(k=>g.v[k+16]!==0)||radial(d,v)>.99||q.some(z=>radial(z[2],p.face==='side'?z[1]:z[0])>1.37)){kept.push(...g.i.slice(i,i+3));continue;}
   const h=at(d,v),outer=p.face==='side'?Math.abs(x-h[0])<.11:Math.abs(y-h[1])<.11;
   if(!outer||p.face==='side'&&Math.sign(x)!==sign){kept.push(...g.i.slice(i,i+3));continue;}
 }g.i=kept;}
 const n=hero?38:close?e.color==='#bfc1bf'?17:20:hi?9:8,depth=close?p.depth:hi?.016:.008,lip=close?.008:.015;
 const colorWall=skin.map((x,j)=>mix(x,dark[j],.65)),floor=dark.map((x,j)=>mix(x,skin[j],.33));
 grid(g,range(n,u=>{let a=u*Math.PI*2;return[radialPoint(a,1.20,lip),radialPoint(a,1.01,lip*.65)];}),skin,mat,false);
 grid(g,range(n,u=>{let a=u*Math.PI*2;return[radialPoint(a,1.01,lip*.65),radialPoint(a,.84,-depth*.35),radialPoint(a,.69,-depth*.78)];}),colorWall,mat,false);
 grid(g,range(n,u=>{let a=u*Math.PI*2;return[radialPoint(a,.69,-depth*.78),radialPoint(a,.46,-depth*.92),radialPoint(a,.002,-depth)];}),floor,mat,false);
 // Unequal faceted crystal prisms. Each has three rings of faceted vertices
 // and a pitched termination; no flat sprite, texture or floating shard.
 const normal=p.face==='side'?[sign,0,0]:[0,1,0],U=[0,0,1],V=p.face==='side'?[0,1,0]:[1,0,0];
 const count=e===entries[P]?(hero?30:close?8:hi?3:2):hero?20:close?e.color==='#bfc1bf'?5:6:hi&&e.base===ps&&e.color==='#bfc1bf'?1:hi?2:1;
 for(let j=0;j<count;j++){
  const a=rand(j,p.seed)*Math.PI*2,r=.54*Math.sqrt(rand(j,p.seed+2)),d=p.d+p.du*r*Math.cos(a),v=v0+p.dv*r*Math.sin(a);
  const base=at(d,v,-depth*.88),A=rand(j,p.seed+4)*Math.PI*2,du=add(scale(U,Math.cos(A)),scale(V,Math.sin(A))),dv=add(scale(U,-Math.sin(A)),scale(V,Math.cos(A))),w=(e===entries[P]&&j%4===0?.057:.020)+.040*rand(j,p.seed+6),h=e===entries[P]&&close?depth*(.84+.48*rand(j,p.seed+7)):close?Math.min(depth*.90+.012,depth*.74+.026*rand(j,p.seed+7)):.019+.012*rand(j,p.seed+7),tilt=scale(du,(rand(j,p.seed+9)-.5)*w),q=5+(j%2),rings=[];
  for(const [yy,rr]of[[0,.76],[h*.72,1],[h,.72]])rings.push(Array.from({length:q},(_,i)=>{const t=i*Math.PI*2/q;return add(add(add(base,scale(normal,yy)),scale(tilt,yy/h)),add(scale(du,rr*w*Math.cos(t)),scale(dv,rr*w*Math.sin(t))));}));
  const apex=add(add(base,scale(normal,h+.007)),tilt);
  for(let i=0;i<q;i++){const k=(i+1)%q;for(let z=0;z<2;z++){let c=colors[(i+j+z)%colors.length];triangle(g,rings[z][i],rings[z][k],rings[z+1][k],c,mineral);triangle(g,rings[z][i],rings[z+1][k],rings[z+1][i],c,mineral);}triangle(g,rings[2][i],rings[2][k],apex,colors[(i+j+2)%colors.length],mineral);}
 }
}

// Safari's larger physical all-terrain tires require correspondingly lifted
// suspension, broader cut fenders and the separate protruding rally gear.
const elevated=base=>({...base,body:base.body.map(([d,c,h,w])=>[d,c+.10,h+.10,w+.016]),roof:base.roof.map(([d,y])=>[d,y+.10]),
 cabin:{...base.cabin,base:base.cabin.base+.10},nose:base.nose.map(([y,d])=>[y+.09,d]),tail:base.tail.map(([y,d])=>[y+.08,d]),sill:base.sill+.08,well:base.well+.07,
 shoulder:[.115,.085],flare:[.012,.57,.70]});
// HPJ27. The 930's white Silkstone body has a solid tea-tray base,
// raised front lamp nacelles and a deep two-step molded bumper.
const white930={
 elitePrecisionLOD:true,columns:16,fan:22,shoulder:[.093,.067],
 body:[[0,.435,.472,.753],[.074,.461,.496,.787],[.158,.507,.612,.808],[.25,.552,.739,.838],[.39,.593,.791,.854],[.60,.64,.828,.862],[.935,.705,.843,.855],[1.21,.762,.842,.823],[1.42,.793,.839,.796],[1.73,.812,.835,.79],[2.16,.825,.841,.798],[2.48,.847,.873,.826],[2.78,.871,.897,.872],[3.12,.877,.916,.897],[3.33,.853,.903,.90],[3.61,.799,.828,.883],[3.95,.703,.747,.847],[4.18,.653,.685,.82],[4.291,.606,.632,.768]],
 length:4.291,
 nose:[[.16,.10],[.215,.056],[.26,.042],[.294,.061],[.328,.021],[.37,.012],[.417,.019],[.441,.044],[.49,.096]],
 tail:[[.163,.11],[.242,.062],[.305,.026],[.372,.019],[.413,.037],[.469,.069],[.548,.059],[.612,.044]],sweep:[.131,.136],
 roof:[[1.36,.819],[1.52,1.012],[1.73,1.234],[1.866,1.302],[2.032,1.333],[2.225,1.342],[2.43,1.324],[2.64,1.266],[2.84,1.18],[3.055,1.049],[3.34,.873]],
 shoulderAt(d){return [.091+.054*bump(d-.68,.54)+.109*bump(d-3.26,.65),.062+.036*bump(d-.65,.52)+.056*bump(d-3.23,.56)];},
 bonnet(d,x,{yc,yh,f}){
  const arch=smooth((Math.abs(x)-.416)/.219)*(1-smooth((d-1.05)/.35));
  return mix(yc,yh,mix(f*f,1,arch))+.026*bump(d-.41,.34)*bump(Math.abs(x)-.615,.13);
 },
 sideWidth(d,y,{w,t}){
  return w-.034*t*t-.039*smooth((.44-y)/.26)+.022*bump(d-.94,.46)*bump(y-.59,.19)
   +.024*bump(d-3.24,.49)*bump(y-.59,.206)-.015*bump(d-1.99,.69)*bump(y-.438,.161);
 }
};
function silkstone930(ctx,kit){
 const {g,paint:p,dz,bonnet,hi,close,hero,side,line,prow,stern,twin,screen}=ctx;
 const {grid,range,C}=kit,m=C(.54,.022,.28),shade=p.map(q=>q*.58),edge=p.map(q=>q*.82);
 const cast=(x,rows,e=4)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:hero?36:close?20:hi?12:8,sub:1,c:p,m});
 cast(0,[[3.228,1.07,.804,.961],[3.359,1.167,.771,.979],[3.662,1.20,.708,.971],[3.904,1.236,.648,.962],[4.013,1.129,.644,.893]]);
 cast(0,[[3.308,1.151,.915,.984],[3.432,1.364,.909,.992],[3.865,1.427,.898,.989],[4.034,1.402,.908,1.002],[4.108,1.331,.941,1.016],[4.133,1.253,.968,1.007]],6);
 if(hi){
  const tray=(d,x,l)=>[x,.992+l-.011*(d-3.44),dz(d)];
  grid(g,range(6,u=>range(8,v=>tray(3.44+.545*u,1.119*(v-.5),.002))),edge,m,false);
  const bars=close?15:7;
  for(let i=0;i<bars;i++){
   const d=3.463+.493*i/(bars-1);
   line(tray,[[d,-.55],[d,0],[d,.55]],.011,p,m,.012);
  }
  for(const x of[-.564,.564])line(tray,[[3.442,x],[3.991,x]],.017,p,m,.010);
 }
 twin(()=>{
  const n=hero?32:close?21:hi?11:7;
  const ring=(profile,c)=>grid(g,range(n,t=>{
   const a=t*Math.PI*2;
   return profile.map(([r,l])=>[.624+r*Math.cos(a),.649+.89*r*Math.sin(a)+.456*l,dz(.204+.456*r*Math.sin(a)-.89*l)]);
  }),c,m,true);
  ring([[.137,-.133],[.126,-.076],[.116,-.034],[.101,.014]],p);
  ring([[.101,.014],[.096,.013],[.091,.007]],edge);
  ring([[.091,.007],[.075,.016],[.046,.021],[.001,.023]],p);
  const roll=(f,w,section,c)=>grid(g,range(close?18:hi?8:4,u=>section.map(([y,l])=>f(u*w,y+.016*smooth((u-.79)/.21),l))),c,m,f===prow);
  roll(prow,.90,[[.307,0],[.321,.017],[.364,.023],[.396,.019],[.404,.002]],p);
  roll(prow,.87,[[.215,0],[.232,.019],[.266,.021],[.276,.002]],p);
  roll(stern,.894,[[.247,0],[.283,.018],[.358,.023],[.385,.015],[.396,.002]],p);
  roll(stern,.823,[[.441,0],[.458,.017],[.557,.017],[.572,0]],edge);
  if(!hi)return;
  roll(stern,.234,[[.245,.016],[.258,.023],[.368,.025],[.38,.015]],p);
  line(stern,[[.356,.221],[.345,.308],[.343,.410]],.041,p,m,.016);
  line(stern,[[.54,.459],[.541,.546]],.007,shade,m,.025);
  line(stern,[[.684,.459],[.686,.546]],.007,shade,m,.025);
  line(side,[[3.63,.337],[3.85,.337],[4.083,.341],[4.20,.362]],.028,p,m,.012);
  line(side,[[.083,.354],[.232,.357],[.486,.356],[.561,.356]],.024,p,m,.009);
  line(side,[[1.41,.82],[1.406,.596],[1.418,.346],[1.484,.292],[2.352,.292],[2.417,.344],[2.462,.836]],.005,shade,m,.008);
  line(side,[[1.33,.233],[1.86,.228],[2.364,.226],[2.817,.244]],.028,p,m,.014);
  line(side,[[2.21,.761],[2.309,.763],[2.351,.748]],.015,edge,m,.017);
  line(bonnet,[[.238,.362],[.492,.398],[.867,.435],[1.314,.466]],.005,shade,m,.007);
  cast(.781,[[1.546,.061,.861,.948],[1.589,.154,.862,.966],[1.638,.135,.867,.958]]);
  g.tube([[.681,.837,dz(1.65)],[.752,.891,dz(1.611)]],.021,.021,{c:p,m,sides:7});
  if(close){
   for(let i=0;i<5;i++){
    const d=.248+.041*i;
    line(side,[[d,.307],[d,.398]],.011,edge,m,.008);
   }
   for(const [d,y,r] of [[.935,.295,.349],[3.207,.305,.361]])
    line(side,range(24,t=>[d-r*Math.cos(t*Math.PI),y+r*Math.sin(t*Math.PI)]),.012,p,m,.004);
   const at=(d,y,l)=>{const [x,h,z]=ctx.pane(d,y);return[x+l,h,z];};
   line(at,[[1.633,.875],[1.747,1.016],[1.926,1.219],[2.015,1.252],[2.224,1.262],[2.39,1.244],[2.584,1.178],[2.751,1.082],[2.874,.967],[2.917,.919],[2.894,.902],[2.461,.876],[2.099,.861],[1.633,.875]],.006,edge,m,.008);
   line(at,[[2.416,.871],[2.411,1.054],[2.402,1.26]],.012,shade,m,.01);
  }
 });
 if(!close)return;
 for(const k of [0,2]){
  const s=(u,v,l)=>{const [x,y,z]=screen(k,u,v);return[x,y+l,z];};
  for(const v of [-.857,.857])line(s,range(13,u=>[mix(.087,.901,u),v]),.009,shade,m,.006);
  for(const u of [.087,.901])line(s,range(17,v=>[u,mix(-.857,.857,v)]),.009,shade,m,.006);
  if(k===0)for(const v of [-.43,.386])line(s,[[.093,v-.356],[.129,v],[.148,v+.343]],.012,p,m,.018);
 }
}
const shape=(key,e)=>{let base=e.pack.shapes[e.base];return{...(key===S?elevated(base):base),...(key===D?{roof:base.roof.map(([d,y])=>[d,y?y-.06:y])}:{}),eliteCompactLOD:true,thin:true,fan:key===S?16:19,columns:key===S?12:14,...(key===P?white930:{}),
 cabin:{...base.cabin,...(key===S?{base:base.cabin.base+.10}:key===D?{roof:.59,round:.20,crown:.052}:{}),solo:true},trimming:[e.color,e.color,true]};};
const wheel=(key,e)=>({...e.pack.wheels[e.base],count:5,width:key===S?.051:.032,holes:key===S?[.11,.026]:key===P?[.118,.048,1.07]:undefined,tone:e.color,cap:e.color,wall:undefined,matt:true,polished:false,bright:false,hub:true,...(key===P?{lip:.016,dish:.024}: {})});
function safari(ctx,kit){
 const {g,G,dz,hi,close}=ctx,{C,grid,range}=kit,p=ctx.paint,c=C(.54,.045,.28),dark=p.map(v=>v*.65);
 // Four hood-mounted fixed rally spots in addition to the main 930 lamps.
 for(const x of[-.39,-.13,.13,.39]){const d=.38,y=ctx.bonnet(d,x)[1]+.10;
  g.box(x,y-.05,dz(d+.025),.08,.10,.09,dark,c);
  const ring=(r,z,a)=>[x+r*Math.cos(a),y+r*Math.sin(a),dz(d)+z];
  grid(g,range(close?20:7,t=>[ring(.112,.035,t*Math.PI*2),ring(.108,-.06,t*Math.PI*2),ring(.086,-.078,t*Math.PI*2)]),dark,c,false);
  grid(g,range(close?20:7,t=>[ring(.087,-.079,t*Math.PI*2),ring(.001,-.084,t*Math.PI*2)]),p,c,false);}
 // Gray shell body-color front protective tube and small bumper plates.
 g.tube([[-.70,.43,dz(.05)],[-.58,.36,dz(-.015)],[.58,.36,dz(-.015)],[.70,.43,dz(.05)]],.028,.028,{sides:hi?10:6,c:p,m:c});
 for(const x of[-.38,.38])g.tube([[x,.36,dz(.0)],[x,.60,dz(.029)]],.021,.021,{sides:hi?9:5,c:p,m:c});
 // Small molded roof-mounted rectangular rally storage pod, attached to
 // a pair of low cross bars rather than a floating shape.
 const roof=G.S.roof.reduce((v,row)=>Math.max(v,row[1]),0),hh=roof+.025;
 for(const d of[1.94,2.39])g.box(0,hh-.015,dz(d),1.04,.042,.09,p,c);
 g.loft([{z:dz(1.82),w:.42,bot:hh,top:hh+.085,e:4},{z:dz(1.96),w:.49,bot:hh,top:hh+.104,e:4},{z:dz(2.37),w:.49,bot:hh,top:hh+.104,e:4},{z:dz(2.49),w:.43,bot:hh,top:hh+.085,e:4}],{seg:close?16:8,sub:1,c:p,m:c});
 for(const x of[-.82,.82])g.tube([[x,.33,dz(1.31)],[x,.30,dz(1.55)],[x,.30,dz(2.76)],[x,.40,dz(2.96)]],.022,.022,{sides:hi?9:5,c:p,m:c});
}
export const pack={shapes:Object.fromEntries(Object.entries(entries).map(([k,e])=>[k,shape(k,e)])),
 wheels:Object.fromEntries(Object.entries(entries).map(([k,e])=>[k,wheel(k,e)])),
 features:kit=>Object.fromEntries(Object.entries(entries).map(([key,e])=>[key,ctx=>{
  const orig=ctx.spec;
  if(key!==P){const fn=e.pack.features(kit)[e.base];ctx.spec={...orig,key:e.base};try{fn(ctx);}finally{ctx.spec=orig;}}
  if(key===S)safari(ctx,kit);
  const{g}=ctx,p=ctx.paint,base=lin(e.color),shadow=lin(e.inner).map((q,j)=>Math.max(.02,Math.min(1,q+p[j]-base[j]))),metal=kit.METAL;
  const kept=[];for(let k=0;k<g.i.length;k+=3){let ix=g.i.slice(k,k+3);if(ix.every(j=>g.v[j*STRIDE+16]===3))continue;kept.push(...ix);}g.i=kept;
  // Bronze Deora's turquoise verdigris and darker pitting are continuous
  // vertex pigment on the actual shell, contrasted with copper crystals.
  for(let k=0;k<g.v.length;k+=STRIDE){const v=g.v,flag=v[k+16],kind=v[k+9],x=v[k],y=v[k+1],d=v[k+2]-ctx.G.z0;
   let avg=(v[k+6]+v[k+7]+v[k+8])/3,fac=kind===K.RUBBER?.82:kind===K.GLASS?.72:avg<.04?.68:kind===K.METAL?.92:1;
   if(key===D&&kind!==K.RUBBER){const n=.60*noise(x*23+7,y*23,d*23)+.40*noise(x*63,y*63+5,d*63);fac=.48+.54*n;}
   for(let j=0;j<3;j++)v[k+6+j]=mix(shadow[j],p[j],fac);
   if(key===D&&kind!==K.RUBBER){const q=.64*noise(x*12+5,y*12,d*12+2)+.36*noise(x*41,y*41+13,d*41);const patina=lin('#165a58'),nick=lin('#9b7043');for(let j=0;j<3;j++)v[k+6+j]=mix(mix(patina[j],v[k+6+j],.38+q*.62),nick[j],Math.max(0,q-.87)*1.2);}
   if(key===P&&kind===K.DISC)for(let j=0;j<3;j++)v[k+6+j]=shadow[j]*.42;
   if(flag===3){v[k+16]=0;v[k+13]=v[k+14]=v[k+15]=0;}
   if(kind===K.RUBBER){v[k+10]=.78;v[k+11]=0;v[k+12]=.04;continue;}
   if(kind===K.METAL&&(v[k+1]<.28||flag>0&&flag<3)){v[k+10]=.56;v[k+11]=.17;v[k+12]=.16;continue;}
   v[k+9]=K.COLOR;v[k+10]=.57;v[k+11]=.025;v[k+12]=.27;
  }
  // Recessed opaque lamp rings and fine body-colored seam show on the
  // physical sculptures. Integrate them into the Porsche's fender surface
  // before applying the irregular erosions, so the crystal can cut a ring.
  if(key===P)silkstone930(ctx,kit);
  if(key===S&&ctx.close){
   const {grid,range,C}=kit,dim=p.map((v,j)=>mix(shadow[j],v,.55)),bright=p.map(v=>Math.min(1,v*1.08)),m=C(.56,.025,.26);
   for(const side of[-1,1]){const at=(r,h,t)=>{let q=ctx.bonnet(.255+.103*r/.11*Math.sin(t),side*(.605+r*Math.cos(t)));let raise=.063*Math.max(0,1-(r/.126)**2)**.75;return[q[0],q[1]+h+raise,q[2]];};const n=ctx.close?22:10;
    grid(g,range(n,u=>[at(.131,.002,u*Math.PI*2),at(.112,.008,u*Math.PI*2),at(.105,.008,u*Math.PI*2)]),p,m,false);
    grid(g,range(n,u=>[at(.105,.008,u*Math.PI*2),at(.088,.014,u*Math.PI*2)]),dim,m,false);
    grid(g,range(n,u=>[at(.088,.015,u*Math.PI*2),at(.072,.017,u*Math.PI*2),at(.001,.015,u*Math.PI*2)]),bright,m,false);
   }
  }
  if(key===S&&ctx.hero){
   const{turning,block}=parts26(kit),G=ctx.G,tone=p.map(v=>v*.82);
   for(const k of[0,1])for(const side of[-1,1])turning(ctx,k,side,()=>{
    const r=k?G.rR:G.rF,z=k?G.zr:G.zf,X=side*(k?G.trackR:G.trackF)/2,w=k?G.wR:G.wF,N=20;
    for(let i=0;i<N;i++)for(const q of[-1,1]){const a=(i+(q>0?.5:0))*2*Math.PI/N;
     // Axially staggered raised ribs with a small central groove.
     const start=g.n;
     block(g,(u,v,h)=>{const b=a+u/r,rr=r-.009+h*.35;return[X+q*w*.23+v,Math.max(0,r+rr*Math.cos(b)),z+rr*Math.sin(b)];},.055,w*.42,.014);
     for(let j=start*STRIDE;j<g.v.length;j+=STRIDE){for(let c=0;c<3;c++)g.v[j+6+c]=tone[c];g.v[j+9]=K.RUBBER;g.v[j+10]=.78;g.v[j+11]=0;g.v[j+12]=.04;}
    }
   });
  }
  if((key===M||key===D)&&ctx.close){
   const{grid,range,C}=kit,mat=C(.58,.025,.20),pale=p.map((v,j)=>Math.min(1,v*1.40+.012)),deep=p.map(v=>v*.32),edge=p.map(v=>v*.68);
   const patch=(surf,x0,x1,y0,y1,c,l=.032)=>grid(g,range(9,u=>range(3,v=>surf(mix(x0,x1,u),mix(y0,y1,v),l))),c,mat,false);
   if(key===M){
    // Bullitt's broad recessed grille and divided rear tail housings in
    // dark gray physical relief. No bright headlamp or plate material.
    patch(ctx.prow,-.53,.53,.43,.649,deep,.041);
    for(let j=0;j<5;j++)patch(ctx.prow,-.53,.53,.438+j*.039,.446+j*.039,edge,.045);
    for(const sign of[-1,1]){
     const ring=(r,a,z)=>ctx.prow(sign*.65+r*Math.cos(a),.61+r*Math.sin(a),z);
     grid(g,range(20,t=>[ring(.103,t*Math.PI*2,.041),ring(.088,t*Math.PI*2,.046),ring(.068,t*Math.PI*2,.043)]),pale,mat,false);
     grid(g,range(20,t=>[ring(.068,t*Math.PI*2,.044),ring(.001,t*Math.PI*2,.044)]),edge,mat,false);
     for(let j=0;j<3;j++){const x=sign*(.47+j*.09);patch(ctx.stern,x-.032,x+.032,.52,.70,pale,.040);patch(ctx.stern,x-.023,x+.023,.535,.685,edge,.043);}
    }
   }else{
    // The Deora II's sculpted vented rear panel and oval lamp openings
    // remain visible under the bronze patina. Match the source casting's
    // four central dark molded recesses rather than a blank pickup tail.
    for(let j=0;j<4;j++){let x=-.48+j*.32;patch(ctx.stern,x-.115,x+.115,.31,.445,deep,.030);patch(ctx.stern,x-.104,x+.104,.319,.337,edge,.034);}
    for(const sign of[-1,1]){patch(ctx.stern,sign*.64-.078,sign*.64+.078,.48,.615,edge,.037);patch(ctx.prow,sign*.63-.10,sign*.63+.10,.41,.485,deep,.035);}
   }
  }
  // Real gray ZAMAC chassis; no driving cockpit or fictitious lamp glow.
  g.box(0,key===S?.205:.170,ctx.dz(ctx.G.L*.51),Math.min(1.03,orig.dims.width*.57),.026,ctx.G.L*.62,p,metal);
  let maxX=0;for(let k=0;k<g.v.length;k+=STRIDE)maxX=Math.max(maxX,Math.abs(g.v[k]));const start=g.n;
  for(const a of e.patches)erode(ctx,kit,e,a);
  for(let k=start*STRIDE;k<g.v.length;k+=STRIDE)g.v[k]=Math.max(-maxX,Math.min(maxX,g.v[k]));
 }])) ,openers:()=>({})};
