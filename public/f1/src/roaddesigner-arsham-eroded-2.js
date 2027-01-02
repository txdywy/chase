// Four individual Arsham physical Silkstone sculptures: HPJ27 white 930,
// HPJ31 gray off-road Safari, HPJ33 black Bullitt Mustang, HPJ34 bronze
// patina Deora II. Source photos: official Mattel product pages in metadata.
// Shared period-body cross sections are adapted to each physical casting;
// all erosion placements, hardware and material palettes are distinct.
import{pack as porsche}from'./road100-preferred-g.js?v=5';
import{pack as ford}from'./road100-preferred-l.js?v=4';
import{pack as deora}from'./roaddesigner-hpj34-base.js?v=2';
import{lin,STRIDE}from'./mesh.js?v=5';import{parts26}from'./road26f.js?v=4';import{K}from'./car.js?v=7';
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
 {face:'top',d:.856,x:.112,du:.284,dv:.227,depth:.085,seed:27},
 {face:'side',d:1.794,y:.607,du:.274,dv:.143,depth:.079,seed:38,sign:1},
 {face:'side',d:2.198,y:.611,du:.252,dv:.155,depth:.081,seed:62,sign:-1},
 {face:'tray',d:3.907,x:.16,du:.096,dv:.174,depth:.036,seed:47},
 {face:'side',d:1.343,y:.829,du:.113,dv:.069,depth:.051,seed:71,sign:-1}]},
 [M]:{pack:ford,base:ms,color:'#303335',inner:'#141719',facet:['#15181a','#24292b','#3e4545','#515959','#737b7b'],patches:[
 {face:'top',d:.155,x:.448,du:.127,dv:.143,depth:.081,seed:12},
 {face:'top',d:.869,x:.339,du:.291,dv:.18,depth:.087,seed:19},
 {face:'top',d:1.184,x:-.256,du:.396,dv:.274,depth:.116,seed:23},
 {face:'side',d:1.526,y:.657,du:.168,dv:.177,depth:.084,seed:37,sign:1},
 {face:'side',d:2.655,y:.605,du:.204,dv:.151,depth:.077,seed:27,sign:1},
 {face:'side',d:1.753,y:.643,du:.166,dv:.172,depth:.084,seed:17,sign:-1},
 {face:'side',d:2.753,y:.677,du:.232,dv:.154,depth:.079,seed:71,sign:-1},
 {face:'side',d:4.235,y:.79,du:.201,dv:.125,depth:.076,seed:45,sign:-1},
 {face:'roof',d:2.656,x:.035,du:.149,dv:.313,depth:.079,seed:47},
 {face:'top',d:4.455,x:-.313,du:.173,dv:.197,depth:.076,seed:61}]},
 [D]:{pack:deora,base:ds,color:'#319d97',inner:'#966433',facet:['#956137','#c17938','#dbac62','#b9894a','#7c553a'],patches:[
 {face:'front',d:-.576,y:.541,du:.156,dv:.247,slope:.44,depth:.061,seed:72},
 {face:'front',d:.715,y:.466,du:.093,dv:.142,slope:.30,depth:.041,seed:65},
 {face:'side',d:2.44,y:.585,du:.385,dv:.185,slope:-.465,depth:.081,seed:17,sign:1},
 {face:'side',d:3.125,y:.756,du:.134,dv:.101,slope:.53,depth:.052,seed:87,sign:1},
 {face:'side',d:1.411,y:.733,du:.285,dv:.089,slope:-.54,depth:.057,seed:41,sign:-1},
 {face:'side',d:2.708,y:.748,du:.189,dv:.177,slope:.237,depth:.078,seed:51,sign:-1},
 {face:'side',d:4.262,y:.693,du:.115,dv:.18,depth:.055,seed:68,sign:-1},
 {face:'top',d:3.943,x:.789,du:.189,dv:.082,depth:.049,seed:79},
 {face:'roof',d:1.068,x:.053,du:.134,dv:.314,slope:.31,depth:.067,seed:23}]}
};
const rand=(a,b=0)=>{let v=Math.sin(a*127.1+b*311.7)*43758.5453;return v-Math.floor(v);};
const noise=(x,y,z)=>{const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),a=smooth(x-X),b=smooth(y-Y),c=smooth(z-Z),h=(i,j,k)=>rand(i*19.17+j*71.51+k*13.71,97+k*5.83);const plane=k=>mix(mix(h(X,Y,k),h(X+1,Y,k),a),mix(h(X,Y+1,k),h(X+1,Y+1,k),a),b);return mix(plane(Z),plane(Z+1),c);};
const norm=v=>{let r=Math.hypot(...v)||1;return v.map(x=>x/r);};
const sub=(a,b)=>a.map((x,i)=>x-b[i]),add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,k)=>a.map(x=>x*k),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function triangle(g,a,b,c,col,mat){const n=norm(cross(sub(b,a),sub(c,a)));if(n.every(x=>x===0))return;g.tri(g.add(a,n,col,mat),g.add(b,n,col,mat),g.add(c,n,col,mat));}
function erode(ctx,kit,e,p){
 const {g,G,S:shapeSpec,dz,bonnet,side,screen,hero,close,hi,far,paint}=ctx,{grid,range,C}=kit;
 const skin=ctx.paint,dark=lin(e.inner).map((q,j)=>Math.max(.02,Math.min(1,q+skin[j]-lin(e.color)[j]))),colors=e.facet.map(lin),mat=C(.63,.025,.20),mineral=e===entries[D]?C(.268,.64,.52):C(.58,.06,.32),sign=p.sign||1;
 // Two directional fractures cross the hood and door stamps.
 const vein=e===entries[P]?a=>1+.39*bump(Math.sin(a*1.5-.4),.28)+.12*Math.sin(5*a):()=>1;
 const front=p.face==='front',slope=p.slope||0;
 const v0=p.face==='side'||front?p.y:p.x,RR=a=>vein(a)*(1+.14*Math.sin(a*3+p.seed)+.095*Math.cos(a*7+p.seed*.73)+.04*Math.sin(a*11-p.seed*.3)+.035*Math.cos(a*17+p.seed));
 // Roof surface parameterization uses the donor's real curved central roof.
 const at=(d,v,l=0)=>{
  if(front)return ctx.prow(d,v,l);
  if(p.face==='tray')return[v,1.108+.041*smooth((d-3.87)/.19)+l,dz(d)];
  if(p.face==='side'){const q=side(d,v,l);return[q[0]*sign,q[1],q[2]];}
  if(p.face==='roof'&&screen){const w=shapeSpec.cabin.roof||.60,u=unit((d-shapeSpec.cabin.b)/(shapeSpec.cabin.c-shapeSpec.cabin.b)),q=screen(1,u,Math.min(.97,Math.abs(v)/w));return[q[0]*Math.sign(v),q[1]+l,q[2]];}
  return bonnet(d,v,l);
 };
 const radial=(d,v)=>{let x=(d-p.d)/p.du,y=(v-v0-slope*(d-p.d))/p.dv,a=Math.atan2(y,x);return Math.hypot(x,y)/RR(a);};
 const radialPoint=(a,r,l)=>at(p.d+p.du*r*RR(a)*Math.cos(a),v0+p.dv*r*RR(a)*Math.sin(a)+slope*p.du*r*RR(a)*Math.cos(a),l);
 // Keep the original surface under each pocket to avoid cracks at low angles.
 if(e!==entries[S]&&close){
  for(let k=0;k<g.v.length;k+=STRIDE){
   const x=g.v[k],y=g.v[k+1],d=front?x:g.v[k+2]-G.z0,lateral=p.face==='side',v=lateral||front?y:x;
   if(g.v[k+16]!==0||Math.abs(d-p.d)>p.du*2||Math.abs(v-v0-slope*(d-p.d))>p.dv*2)continue;
   const r=radial(d,v);
   if(r>=1.10)continue;
   const surface=at(d,v);
   if(front?Math.abs(g.v[k+2]-surface[2])>.085:lateral?Math.abs(x-surface[0])>.08:Math.abs(y-surface[1])>.08)continue;
   const fall=p.depth*1.08*(1-smooth((r-.42)/.68));
   // Fine hardware such as the oval corner lamp crosses the fracture.
   // Oxidation ends at the same boundary on the hardware and the casting.
   if(e===entries[D]&&r<.965){
    const tint=colors[Math.floor(rand(k,p.seed)*colors.length)];
    for(let channel=0;channel<3;channel++)g.v[k+6+channel]=tint[channel];
    g.v[k+10]=.376;g.v[k+11]=.50;
   }
   if(front)g.v[k+2]+=fall;
   else if(lateral)g.v[k]-=sign*fall;
   else g.v[k+1]-=fall;
  }
 }else if(close){const kept=[];for(let i=0;i<g.i.length;i+=3){const t=g.i.slice(i,i+3).map(k=>k*STRIDE),q=t.map(k=>[g.v[k],g.v[k+1],g.v[k+2]-G.z0]),m=q.reduce((s,a)=>s.map((x,j)=>x+a[j]/3),[0,0,0]),[x,y,d]=m,v=p.face==='side'?y:x;
   if(t.some(k=>g.v[k+16]!==0)||radial(d,v)>.99||q.some(z=>radial(z[2],p.face==='side'?z[1]:z[0])>1.37)){kept.push(...g.i.slice(i,i+3));continue;}
   const h=at(d,v),outer=p.face==='side'?Math.abs(x-h[0])<.11:Math.abs(y-h[1])<.11;
   if(!outer||p.face==='side'&&Math.sign(x)!==sign){kept.push(...g.i.slice(i,i+3));continue;}
 }g.i=kept;}
 const n=hero?38:close?e.color==='#bfc1bf'?17:20:hi?9:8,depth=close?p.depth:hi?.016:.008,lip=close?.008:.015;
 const bronze=e===entries[D],flip=bronze&&(front||p.face==='side'&&sign>0);
 const colorWall=bronze?colors[0]:skin.map((x,j)=>mix(x,dark[j],.65)),floor=bronze?colors[4]:dark.map((x,j)=>mix(x,skin[j],.33));
 grid(g,range(n,u=>{let a=u*Math.PI*2;return[radialPoint(a,bronze?1.11:1.20,bronze?.001:lip),radialPoint(a,1.01,lip*.65)];}),bronze?colors[3]:skin,mat,flip);
 grid(g,range(n,u=>{let a=u*Math.PI*2;return[radialPoint(a,1.01,lip*.65),radialPoint(a,.84,-depth*.35),radialPoint(a,.69,-depth*.78)];}),colorWall,bronze?mineral:mat,flip);
 grid(g,range(n,u=>{let a=u*Math.PI*2;return[radialPoint(a,.69,-depth*.78),radialPoint(a,.46,-depth*.92),radialPoint(a,.002,-depth)];}),floor,bronze?mineral:mat,flip);
 // Unequal faceted crystal prisms. Each has three rings of faceted vertices
 // and a pitched termination; no flat sprite, texture or floating shard.
 const normal=front?[0,0,-1]:p.face==='side'?[sign,0,0]:[0,1,0],U=front?[1,0,0]:[0,0,1],V=p.face==='side'||front?[0,1,0]:[1,0,0];
 const count=e===entries[D]?(hero?15:close?5:hi?2:1):e===entries[M]?(hero?(p.du>.24?17:13):close?5:hi?2:1):e===entries[P]?(hero?30:close?8:hi?3:2):hero?20:close?e.color==='#bfc1bf'?5:6:hi&&e.base===ps&&e.color==='#bfc1bf'?1:hi?2:1;
 for(let j=0;j<count;j++){
  const a=rand(j,p.seed)*Math.PI*2,r=(bronze?.755:.54)*Math.sqrt(rand(j,p.seed+2)),d=p.d+p.du*r*Math.cos(a),v=v0+p.dv*r*Math.sin(a)+slope*(d-p.d);
  const base=at(d,v,-depth*.88),A=rand(j,p.seed+4)*Math.PI*2,du=add(scale(U,Math.cos(A)),scale(V,Math.sin(A))),dv=add(scale(U,-Math.sin(A)),scale(V,Math.cos(A))),w=((e===entries[D]&&p.dv>.13||e===entries[M]&&p.du>.16||e===entries[P])&&j%4===0?.057:.020)+.040*rand(j,p.seed+6),h=(bronze||e===entries[P])&&close?depth*(.84+.48*rand(j,p.seed+7)):close?Math.min(depth*.90+.012,depth*.74+.026*rand(j,p.seed+7)):.019+.012*rand(j,p.seed+7),tilt=scale(du,(rand(j,p.seed+9)-.5)*w),q=5+(j%2),rings=[];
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
// HPJ33. Continuous roof-to-deck fall, raised quarter over the rear axle
// and a concave belt below the shoulder of the Bullitt casting.
const bullBody={
 elitePrecisionLOD:true,fan:24,columns:18,shoulder:[.071,.059],
 body:[[0,.757,.788,.797],[.064,.795,.831,.836],[.203,.837,.879,.86],[.444,.864,.921,.882],[.712,.882,.941,.895],[.94,.896,.947,.901],[1.27,.915,.947,.884],[1.54,.927,.943,.863],[1.78,.938,.946,.851],[2.13,.946,.954,.849],[2.52,.95,.966,.851],[2.80,.961,.991,.863],[3.06,.976,1.029,.892],[3.39,.998,1.069,.905],[3.683,1.004,1.081,.912],[3.987,.987,1.06,.905],[4.22,.964,1.026,.899],[4.53,.939,.981,.878],[4.684,.936,.967,.856],[4.76,.925,.951,.837]],
 nose:[[.16,.156],[.242,.106],[.297,.056],[.355,.039],[.422,.015],[.468,.024],[.532,.074],[.637,.077],[.71,.045],[.77,.022]],tail:[[.171,.136],[.237,.096],[.325,.065],[.409,.028],[.472,.015],[.557,.058],[.68,.081],[.772,.057],[.829,.032],[.923,.018]],
 sweep:[.103,.087],
 roof:[[1.715,.946],[1.94,1.127],[2.17,1.31],[2.31,1.382],[2.48,1.405],[2.71,1.409],[2.934,1.385],[3.16,1.333],[3.432,1.245],[3.71,1.128],[3.98,1.004]],
 bonnet(d,x,{yc,yh,f}){
  const hood=smooth((d-.088)/.188)*(1-smooth((d-1.445)/.233));
  return mix(yc,yh,smooth(f))+hood*(.035*bump(x,.22)+.011*bump(Math.abs(x)-.565,.048));
 },
 sideWidth(d,y,{w,t}){
  const door=smooth((d-1.21)/.4)*(1-smooth((d-3.02)/.21));
  return w-.023*t*t-.046*smooth((.422-y)/.215)-.044*door*bump(y-.581,.189)
   +.014*bump(y-(.831+.096*smooth((d-2.71)/.54)),.039)+.014*bump(y-.344,.037)*door
   +.018*(bump(d-.94,.419)+bump(d-3.68,.47))*bump(y-.638,.174);
 }
};
function bullitt(ctx,kit){
 const {g,dz,side,twin,bonnet,prow,stern,screen,line,blob,hi,close,hero}=ctx,{C,range,grid}=kit;
 const p=ctx.paint,c=C(.425,.072,.39),deep=p.map(v=>v*.18),edge=p.map(v=>v*.76),polish=C(.31,.128,.50),lip=p.map(v=>v*1.52);
 const band=(face,w,rows,tone,mat)=>grid(g,range(close?22:hi?10:5,t=>rows.map(([y,h])=>face(w*t,y+.012*smooth((t-.84)/.16),h))),tone,mat,face===prow);
 twin(()=>{
  // Hood lip, concave lamp cups and a slightly pinched grille opening.
  blob(prow,[[0,.498,.729],[.353,.505,.736],[.485,.517,.714],[.54,.562,.687]],deep,c,.012,{n:hi?16:6,across:4,r0:0,r1:.012,rim:hi?[.015,p,polish,.008]:null});
  const lamp=(profile,tone,mat)=>grid(g,range(hero?32:close?22:hi?12:7,t=>{
   const a=Math.PI*2*t;
   return profile.map(([r,l])=>prow(.668+r*Math.cos(a),.619+r*Math.sin(a),l));
  }),tone,mat,true);
  lamp([[.132,.004],[.119,.023],[.107,.027],[.10,.014]],p,polish);
  lamp([[.10,.014],[.095,.015],[.085,.024],[.001,.028]],lip,c);
  band(prow,.855,[[.373,-.001],[.397,.042],[.43,.049],[.459,.035],[.471,-.003]],p,polish);
  band(stern,.871,[[.394,-.003],[.415,.033],[.454,.038],[.481,.022],[.499,0]],p,polish);
  band(stern,.819,[[.535,.007],[.57,.017],[.755,.018],[.791,.007]],edge,c);
  for(let i=0;i<3;i++){
   const x=.477+i*.106;
   blob(stern,[[x-.043,.578,.741],[x,.558,.764],[x+.045,.574,.754]],deep,c,.034,{n:close?8:3,across:2,r0:.009,r1:.006,rim:hi?[.009,lip,polish,.044]:null});
   if(hi)line(stern,[[x-.013,.58],[x+.01,.741]],.023,lip,polish,.048);
  }
  if(!hi)return;
  line(stern,[[0,.76],[.259,.764],[.612,.774],[.812,.769]],.01,lip,polish,.017);
  line(side,[[1.691,.902],[1.667,.74],[1.699,.325],[1.788,.277],[2.821,.275],[2.93,.348],[2.969,.683],[2.997,.91]],.006,deep,c,.007);
  line(side,[[1.356,.232],[1.537,.227],[2.96,.23],[3.267,.241]],.018,p,polish,.006);
  line(side,[[2.751,.843],[2.837,.851],[2.916,.84]],.015,p,polish,.018);
  line(bonnet,[[.068,.574],[.302,.599],[.946,.617],[1.491,.579],[1.645,.537]],.006,deep,c,.008);
  if(close){
   line(stern,[[.446,.285],[.534,.289],[.582,.316]],.032,deep,c,.012);
   line(prow,[[.46,.28],[.57,.288],[.61,.31]],.023,edge,c,.016);
  }
  // Recessed stamped quarter vent and rolled wheel arch returns.
  blob(side,[[2.951,.491,.768],[3.061,.47,.793],[3.158,.483,.782]],edge,c,.006,{n:close?10:4,across:3,r0:.016,r1:.028});
  if(close){
   for(let j=0;j<6;j++)line(side,[[3.007,.521+j*.044],[3.117,.524+j*.044]],.009,p,polish,.014);
   for(const d of [.94,3.683])line(side,range(24,u=>[d-.39*Math.cos(Math.PI*u),.337+.394*Math.sin(Math.PI*u)]),.012,p,polish,.007);
   const glass=(d,y,h)=>{const [x,b,z]=ctx.pane(d,y);return [x+h,b,z];};
   line(glass,[[1.965,.969],[2.232,1.199],[2.398,1.307],[2.528,1.335],[2.762,1.329],[2.863,1.286],[3.014,1.024],[2.917,1.009],[2.477,.987],[1.965,.969]],.009,deep,c,.009);
   for(let j=0;j<11;j++){
    const d=2.984+.036*j;
    line(glass,[[d,1.046],[d+.041,1.279-j*.011]],.009,edge,polish,.011);
   }
   for(let j=0;j<16;j++){
    const x=.079+j*.028;
    line(bonnet,[[1.474,x],[1.614,x]],.006,deep,c,.007);
   }
   for(let j=0;j<5;j++)line(prow,[[0,.532+j*.04],[.407,.537+j*.04]],.007,edge,c,.018);
  }
 });
 if(!hi)return;
 blob(bonnet,[[.454,-.124,.124],[.499,-.153,.153],[.741,-.14,.14],[.855,-.108,.108]],p,c,.023,{n:close?15:5,across:5,r0:.019,r1:.031});
 line(bonnet,[[.476,-.115],[.476,0],[.476,.115]],.016,deep,c,.032);
 const cap=(a,r,h)=>stern(.064*r*Math.cos(a),.648+.064*r*Math.sin(a),h);
 grid(g,range(close?24:10,t=>[[1,.023],[.965,.046],[.77,.049],[.69,.04],[.001,.041]].map(([r,h])=>cap(t*2*Math.PI,r,h))),p,polish,false);
 blob(stern,[[-.162,.233,.351],[.162,.233,.351]],deep,c,.009,{n:9,across:3,r0:.011,r1:.011});
 if(close)for(const k of [0,2]){
  const at=(t,x,h)=>{const [a,b,z]=screen(k,t,x);return [a,b+h,z];};
  const w=k===0?.867:.734;
  for(const u of [-w,w])line(at,range(18,t=>[mix(.084,.915,t),u]),.009,deep,c,.008);
  for(const t of [.084,.915])line(at,range(18,u=>[t,mix(-w,w,u)]),.009,deep,c,.008);
 }
}
const shape=(key,e)=>{let base=e.pack.shapes[e.base];return{...(key===S?elevated({...base,...white930}):base),...(key===D?{elitePrecisionLOD:true}:{}),eliteCompactLOD:true,thin:true,fan:key===S?16:19,columns:key===S?12:14,...(key===P?white930:key===M?bullBody:{}),
 cabin:{...base.cabin,...(key===S?{base:.704,roof:.556,round:.065}:key===M?{b:2.304,c:2.953,d:3.993,base:.744,roof:.604,round:.055,margin:[.919,.758]}:key===D?{roof:.619,round:.152,crown:.035}:{}),solo:true},trimming:[e.color,e.color,true]};};
const wheel=(key,e)=>({...e.pack.wheels[e.base],count:5,width:key===S?.051:.032,holes:key===S?[.112,.039,1.09]:key===P?[.118,.048,1.07]:undefined,tone:e.color,cap:e.color,wall:undefined,matt:true,polished:false,bright:false,hub:true,...(key===P?{lip:.016,dish:.024}:key===S?{lip:.024,dish:.036}: {})});
function safari(ctx,kit){
 const {g,dz,twin,hi,close,hero,side,line,bonnet,screen,prow,stern}=ctx,{C,grid,range}=kit;
 const p=ctx.paint,c=C(.54,.045,.28),dark=p.map(v=>v*.54),soft=p.map(v=>v*.82);
 const cast=(x,rows,tone=p)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:4})),{seg:hero?24:close?14:hi?9:6,sub:1,c:tone,m:c});
 const tube=(path,r,tone=p)=>g.tube(path.map(([x,y,d])=>[x,y,dz(d)]),r,r,{sides:close?9:5,c:tone,m:c,up:[0,1,0]});
 // Six distinct closed lamp cups. Outer units grow out of the raised fenders.
 const bowl=(x,y,d,r,tilt)=>{
  const a=Math.cos(tilt),b=Math.sin(tilt),n=hero?28:close?18:hi?10:7;
  const lathe=(rows,tone)=>grid(g,range(n,t=>{
   const u=Math.PI*2*t;
   return rows.map(([w,h])=>[x+r*w*Math.cos(u),y+r*(a*w*Math.sin(u)+b*h),dz(d+r*(b*w*Math.sin(u)-a*h))]);
  }),tone,c,true);
  lathe(hi?[[.001,-1.15],[.76,-.91],[1,-.49],[1,.035],[.90,.13],[.81,.115]]:[[.001,-1],[1,-.31],[.9,.13]],p);
  lathe(hi?[[.81,.115],[.76,.06],[.44,.083],[.001,.097]]:[[.9,.13],[.001,.097]],soft);
 };
 cast(0,[[.141,.79,.556,.637],[.214,.88,.575,.704],[.369,.834,.604,.738],[.453,.785,.632,.711]],soft);
 for(const x of [-.348,-.116,.116,.348])bowl(x,.797,.187+.24*x*x,.111,.087);
 // The roof basket consists of four feet, a wind deflector, raised side
 // rails and spaced crossbars. The roof itself is visible through the gaps.
 cast(0,[[1.732,.98,1.548,1.574],[1.762,1.056,1.493,1.59],[1.83,1.083,1.433,1.555],[1.865,1.054,1.443,1.494]]);
 for(let i=0;i<4;i++)g.box(0,1.49,dz(1.945+.182*i),1.011,.042,.09,p,c);
 cast(0,[[2.548,1.022,1.463,1.508],[2.614,1.032,1.468,1.54],[2.639,1.013,1.496,1.539]]);
 // The sloped support meets the rear deck beneath a shallow upturned rim.
 cast(0,[[3.197,1.028,.922,1.062],[3.39,1.145,.861,1.09],[3.78,1.192,.785,1.071],[3.957,1.153,.759,.977]]);
 cast(0,[[3.332,1.104,1.044,1.095],[3.46,1.325,1.024,1.112],[3.87,1.393,1.001,1.101],[4.012,1.371,1.042,1.135],[4.056,1.283,1.081,1.146]]);
 if(hi)for(let i=0;i<(close?11:5);i++){
  const d=3.446+i*(close?.043:.105);
  tube([[-.49,1.111,d],[.49,1.111,d]],.012,soft);
 }
 // Skid plates and angled lower braces, front and rear.
 cast(0,[[.023,1.13,.425,.477],[.086,1.32,.383,.508],[.194,1.26,.265,.448],[.337,1.076,.235,.338]],soft);
 cast(0,[[4.046,1.116,.30,.48],[4.204,1.185,.324,.538],[4.262,.982,.403,.511]],soft);
 tube([[-.781,.51,.172],[-.724,.535,.079],[-.48,.554,.017],[0,.553,.006],[.48,.554,.017],[.724,.535,.079],[.781,.51,.172]],.029);
 grid(g,range(hi?24:10,u=>{
  const x=1.58*u-.79,bend=smooth((Math.abs(x)-.51)/.28);
  return [[.418,4.209],[.43,4.283],[.454,4.299],[.474,4.285],[.487,4.209]].map(([y,d])=>[x,y,dz(d-.146*bend)]);
 }),soft,c,false);
 twin(()=>{
  bowl(.624,.741,.197,.127,.415);
  tube([[.255,.266,.184],[.309,.334,.046],[.394,.538,.012],[.36,.603,.108]],.032);
  tube([[.184,.253,.246],[.301,.26,.172],[.409,.295,.129]],.022);
  if(close){
   tube([[.611,.511,.101],[.775,.514,.177],[.803,.506,.245]],.033);
   line(stern,[[.411,.368],[.439,.432],[.442,.54]],.028,soft,c,.021);
  }
  tube([[.827,.376,1.31],[.853,.336,1.466],[.856,.333,2.718],[.816,.389,2.851]],.033);
  cast(.496,[[1.776,.047,1.465,1.538],[1.851,.064,1.46,1.539],[2.514,.064,1.461,1.539],[2.625,.047,1.477,1.543]]);
  for(const d of [1.925,2.438])cast(.438,[[d-.058,.088,1.368,1.498],[d+.054,.088,1.366,1.499]],soft);
  // Behind each wheel the flap bends backwards towards its free edge.
  for(const d of (hi?[1.35,2.757,3.639]:[1.35,3.639])){
   cast(.746,[[d-.021,.221,.323,.443],[d+.013,.247,.212,.447],[d+.058,.241,.105,.299],[d+.083,.226,.102,.135]],soft);
  }
  if(!hi)return;
  const strip=(face,a,b,y,h,l,tone)=>grid(g,range(close?10:4,t=>[face(mix(a,b,t),y,l),face(mix(a,b,t),h,l)]),tone,c,face===prow);
  strip(prow,.482,.827,.429,.524,.023,p);
  strip(stern,0,.814,.559,.68,.015,soft);
  strip(stern,0,.208,.423,.521,.033,dark);
  line(side,[[1.383,.926],[1.375,.603],[1.442,.405],[2.304,.405],[2.43,.486],[2.468,.94]],.006,dark,c,.009);
  line(side,[[2.197,.843],[2.283,.848],[2.334,.833]],.017,soft,c,.016);
  line(bonnet,[[.429,.397],[.91,.432],[1.304,.474]],.006,soft,c,.009);
  cast(.797,[[1.557,.057,.949,1.028],[1.61,.158,.944,1.044],[1.685,.106,.945,1.037]],soft);
  tube([[.688,.93,1.68],[.773,.992,1.61]],.022);
  if(!close)return;
  const pane=(d,y,l)=>{const [x,h,z]=ctx.pane(d,y);return[x+l,h,z];};
  line(pane,[[1.61,.96],[1.8,1.194],[1.98,1.331],[2.196,1.354],[2.418,1.322],[2.655,1.251],[2.886,1.082],[2.922,1.023],[2.761,.988],[1.61,.96]],.009,dark,c,.008);
  line(pane,[[2.441,.966],[2.423,1.146],[2.407,1.33]],.013,soft,c,.013);
  for(let j=0;j<5;j++){
   const d=.245+j*.047;
   line(side,[[d,.408],[d+.03,.518]],.011,soft,c,.009);
  }
 });
 if(close)for(const k of [0,2]){
  const at=(t,x,l)=>{const [u,y,z]=screen(k,t,x);return[u,y+l,z];};
  for(const v of [-.866,.866])line(at,range(12,t=>[mix(.08,.9,t),v]),.008,dark,c,.006);
  for(const t of [.08,.9])line(at,range(16,u=>[t,mix(-.866,.866,u)]),.008,dark,c,.006);
  if(!k)for(const v of [-.39,.39])line(at,[[.098,v-.37],[.128,v],[.136,v+.362]],.015,soft,c,.013);
 }
}
export const pack={shapes:Object.fromEntries(Object.entries(entries).map(([k,e])=>[k,shape(k,e)])),
 wheels:Object.fromEntries(Object.entries(entries).map(([k,e])=>[k,wheel(k,e)])),
 features:kit=>Object.fromEntries(Object.entries(entries).map(([key,e])=>[key,ctx=>{
  const orig=ctx.spec;
  if(key===D){const fn=e.pack.features(kit)[e.base];ctx.spec={...orig,key:e.base};try{fn(ctx);}finally{ctx.spec=orig;}}

  const{g}=ctx,p=ctx.paint,base=lin(e.color),shadow=lin(e.inner).map((q,j)=>Math.max(.02,Math.min(1,q+p[j]-base[j]))),metal=kit.METAL;
  const kept=[];for(let k=0;k<g.i.length;k+=3){let ix=g.i.slice(k,k+3);if(ix.every(j=>g.v[j*STRIDE+16]===3))continue;kept.push(...ix);}g.i=kept;
  // Bronze Deora's turquoise verdigris and darker pitting are continuous
  // vertex pigment on the actual shell, contrasted with copper crystals.
  for(let k=0;k<g.v.length;k+=STRIDE){const v=g.v,flag=v[k+16],kind=v[k+9],x=v[k],y=v[k+1],d=v[k+2]-ctx.G.z0;
   let avg=(v[k+6]+v[k+7]+v[k+8])/3,fac=kind===K.RUBBER?.82:kind===K.GLASS?.72:avg<.04?.68:kind===K.METAL?.92:1;
   for(let j=0;j<3;j++)v[k+6+j]=mix(shadow[j],p[j],fac);
   if(key===D){
    // Broad blue-green blooms, granular oxide and a trace of bare metal.
    const coarse=noise(x*4+2,y*5,d*4),grain=noise(x*41,y*55,d*43);
    const q=smooth((coarse*.58+grain*.42-.18)/.625);
    const factor=kind===K.DISC?.10:kind===K.GLASS?.80:avg<.04&&flag===0?.37:kind===K.RUBBER?.95:1;
    for(let j=0;j<3;j++){
     const oxide=mix(p[j]*[.56,.52,.675][j],p[j]*[3.74,1.35,1.47][j],q);
     v[k+6+j]=mix(oxide,shadow[j],.31*smooth((grain-.76)/.19))*factor;
    }
   }
   if(key===M){
    const factor=kind===K.GLASS?.58:kind===K.DISC?.12:kind===K.RUBBER?.78:flag>0?1.44:1.19;
    for(let j=0;j<3;j++)v[k+6+j]*=factor;
   }
   if((key===P||key===S)&&kind===K.DISC)for(let j=0;j<3;j++)v[k+6+j]=shadow[j]*.42;
   if(flag===3){v[k+16]=0;v[k+13]=v[k+14]=v[k+15]=0;}
   if(kind===K.RUBBER){v[k+10]=.78;v[k+11]=0;v[k+12]=.04;continue;}
   if(kind===K.METAL&&(v[k+1]<.28||flag>0&&flag<3)){v[k+10]=.56;v[k+11]=.17;v[k+12]=.16;continue;}
   v[k+9]=K.COLOR;v[k+10]=.57;v[k+11]=.025;v[k+12]=.27;
   if(key===D){v[k+10]=.424;v[k+11]=.265;v[k+12]=.408;}
   if(key===M){v[k+10]=kind===K.GLASS?.38:.47;v[k+11]=.067;v[k+12]=.39;}
  }
  // Recessed opaque lamp rings and fine body-colored seam show on the
  // physical sculptures. Integrate them into the Porsche's fender surface
  // before applying the irregular erosions, so the crystal can cut a ring.
  if(key===P)silkstone930(ctx,kit);
  if(key===S)safari(ctx,kit);
  if(key===S&&ctx.hero){
   const{turning,block}=parts26(kit),G=ctx.G,tone=p.map(v=>v*.82);
   for(const k of[0,1])for(const side of[-1,1])turning(ctx,k,side,()=>{
    const r=k?G.rR:G.rF,z=k?G.zr:G.zf,X=side*(k?G.trackR:G.trackF)/2,w=k?G.wR:G.wF,N=20;
    for(let i=0;i<N;i++)for(const q of[-1,1]){const a=(i+(q>0?.5:0))*2*Math.PI/N;
     // Axially staggered raised ribs with a small central groove.
     const start=g.n;
     block(g,(u,v,h)=>{const b=a+u/r,rr=r-.004+h;return[X+q*w*.233+v,Math.max(0,r+rr*Math.cos(b)),z+rr*Math.sin(b)];},w*.44,.078,.011);
     for(let j=start*STRIDE;j<g.v.length;j+=STRIDE){for(let c=0;c<3;c++)g.v[j+6+c]=tone[c];g.v[j+9]=K.RUBBER;g.v[j+10]=.78;g.v[j+11]=0;g.v[j+12]=.04;}
    }
   });
  }
  if(key===M)bullitt(ctx,kit);
  // Real gray ZAMAC chassis; no driving cockpit or fictitious lamp glow.
  g.box(0,key===S?.255:.170,ctx.dz(ctx.G.L*.51),Math.min(1.03,orig.dims.width*.57),.026,ctx.G.L*.62,p,metal);
  let maxX=0;for(let k=0;k<g.v.length;k+=STRIDE)maxX=Math.max(maxX,Math.abs(g.v[k]));const start=g.n;
  for(const a of e.patches)erode(ctx,kit,e,a);
  for(let k=start*STRIDE;k<g.v.length;k+=STRIDE)g.v[k]=Math.max(-maxX,Math.min(maxX,g.v[k]));
 }])) ,openers:()=>({})};
