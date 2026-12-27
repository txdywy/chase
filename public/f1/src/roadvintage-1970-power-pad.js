// Original 1970 US Power Pad 6459, Ira Gilford / Howard Rees.
// Original red Spectraflame dune buggy, transverse four cylinder zinc block,
// exposed fuel tanks, clear windshield, removable molded white camper.
import{undress,facing,range}from'./road21forms.js?v=1';
import{clubTools}from'./roadclub.js?v=5';
import{STRIDE,lin}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
const key='vintage-6459-us-red',L=4.05,F=.79,R=3.05,H=2.10;
const mix=(a,b,t)=>a+(b-a)*t,unit=t=>Math.max(0,Math.min(1,t)),smooth=t=>unit(t)**2*(3-2*unit(t));
const ink=lin('#272925'),dark=lin('#181a19'),zinc=lin('#c1c4bc'),chrome=lin('#dadbd2'),white=lin('#ede8d5'),clear=lin('#aec2b7'),shadow=lin('#a9a598');
const shape={thin:true,eliteCompactLOD:true,eliteSixLOD:true,front:F,length:L,fairing:.06,crisp:.012,ownDoors:true,fan:8,columns:3,eye:.40,shoulder:[.04,.03],sill:.24,flare:[0,.5,.6],sidewall:[0,0],arches:[[.05,.2,0,1],[.05,.2,0,1]],body:[[0,.80,.74,.94],[.60,.95,.85,.99],[1.5,.92,.71,.94],[2.6,.93,.70,.94],[L,.88,.71,.91]],nose:[[.40,.03],[.65,.01],[.85,.02]],tail:[[.4,.04],[.6,.01],[.85,.02]],sweep:[.025,.025],cabin:{a:1.55,b:1.75,c:2.05,d:2.45,base:.60,roof:.60,door:2.12,quarter:2.28,open:{foot:[1.30,.66],top:[1.65,.59,1.34],bare:true,bow:0},solo:true},seat:2.11,trimming:['#272925','#181a19',true],cuts:[[0,.5,1],[0,1]],hem:(d,o)=>Math.max(.24,o),floor:()=>.24};
const W={count:5,width:.039,lip:.026,twist:0,dish:.028,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],cap:'#d7d9d0',tone:'#c6c8bf',caliper:'#31332d'};
function features(kit){const{C,METAL,grid,pair}=kit,{shop}=clubTools(kit),mat=C(.53,.03,.23),glz=[K.GLASS,.08,.30,.75],plastic=C(.42,.02,.43);
 return{[key]:ctx=>{const{g,G,dz,hero,close,hi,paint,PAINT}=ctx,{box,rod,drum}=shop(ctx),face=facing(g,grid),pick=(a,b,c,d)=>hero?a:close?b:hi?c:d,z=(x,y,d)=>[x,y,dz(d)];
 undress(g);
 // Cap-style redlines on four large original wheels.
 for(const[d,r,x,w,id]of[[F,G.rF,G.trackF/2,G.wF,2],[R,G.rR,G.trackR/2,G.wR,1]])pair(g,()=>g.lathe([x,r,dz(d)],(hi?[[r-.018,.001],[r-.020,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]]).map(([q,o])=>[q,w/2+o]),{segs:pick(44,24,14,10),c:[.72,.016,.020],m:kit.enamel,e:[x,r,dz(d),id+.1]}));
 // Narrow center tub with a wide front engine deck and open cargo bed.
 const rr=G.rR+.04,rf=G.rF+.04,arch=(d,c,r,h)=>Math.abs(d-c)<r?h+Math.sqrt(Math.max(0,r*r-(d-c)**2)):.30;
 const outer=d=>.87+.094*Math.exp(-(((d-F)/.51)**2))+.087*Math.exp(-(((d-R)/.52)**2)),deck=d=>.71+.17*Math.exp(-(((d-F)/.68)**2))+.15*Math.exp(-(((d-R)/.64)**2));
 const min=d=>Math.max(.32,arch(d,F,rf,G.rF),arch(d,R,rr,G.rR)),ds=[.03,.15,.29,...range(pick(28,18,10,5),u=>F-rf+2*rf*u),1.28,1.50,1.75,2.00,2.30,2.54,...range(pick(28,18,10,5),u=>R-rr+2*rr*u),3.82,L-.02].sort((a,b)=>a-b);
 for(const s of[-1,1]){
  // Rounded original flared fenders over the two cap wheels, hollow
  // above each tire rather than a wheel cut into a flat cuboid.
  face(ds.map(d=>range(pick(8,6,4,2),u=>z(s*(outer(d)-.04*(1-u)**2),mix(min(d),deck(d),u),d))),paint,PAINT,[s,0,0]);
  face(ds.map(d=>range(pick(12,8,5,3),u=>z(s*mix(.54,outer(d),u),deck(d)+.060*Math.sin(u*Math.PI)-.035*(1-u),d))),paint,PAINT,[s*.15,1,0]);
  face(ds.map(d=>[z(s*outer(d),min(d),d),z(s*(outer(d)-.11),min(d)-.015,d)]),paint,PAINT,[0,-1,0]);
  // Actual plated side-mounted fuel tanks, ribbed center and ends.
  g.loft([[1.29,.24,.33,.59],[1.34,.31,.31,.63],[2.32,.31,.31,.63],[2.40,.24,.33,.59]].map(([d,w,b,t])=>({x:s*.73,z:dz(d),w,bot:b,top:t,e:3.5})),{seg:pick(22,14,8,5),sub:1,c:zinc,m:METAL});
  if(hi)for(const d of[1.40,2.23])box(s*.73,.484,d,.325,.318,.075,chrome,METAL);
  // Short exposed black open cockpit frame below the camper.
  face(range(pick(24,16,9,5),u=>{const d=mix(1.33,2.49,u);return[z(s*.55,.45,d),z(s*.55,.73,d)];}),ink,mat,[s,0,0]);
 }
 // Open zinc underpan and molded rear bumper/hitch.
 box(0,.298,2.04,1.24,.105,3.76,zinc,METAL);
 for(const[d,r]of[[F,G.rF],[R,G.rR]])rod([[-.73,r,d],[.73,r,d]],.033,zinc,METAL,pick(10,8,5,4));
 face(range(pick(26,18,10,5),u=>{const x=mix(-.84,.84,u),d=.024+.10*(x/.84)**2;return[z(x,.50,d+.03),z(x,.70,d),z(x,.775,d+.10)];}),paint,PAINT,[0,0,-1]);
 box(0,.431,.083,1.24,.125,.15,zinc,METAL);
 face(range(pick(22,14,8,5),u=>{const x=mix(-.82,.82,u);return[z(x,.42,L-.025),z(x,.66,L-.015),z(x,.715,L-.04)];}),paint,PAINT,[0,0,1]);
 box(0,.433,L-.105,1.40,.102,.15,zinc,METAL);box(0,.48,L+.012,.20,.142,.079,zinc,METAL);
 // Visible zinc transverse inline four, raised block, four port pipes and
 // original ribbed rectangular top, never an invented chrome V8 blower.
 box(0,.64,.72,1.31,.27,.91,ink,mat);
 g.loft([[.33,.77,.69,.91],[.41,1.04,.68,.95],[.94,1.04,.68,.95],[1.03,.84,.69,.90]].map(([d,w,b,t])=>({z:dz(d),w,bot:b,top:t,e:4.6})),{seg:pick(22,14,8,5),sub:1,c:zinc,m:METAL});
 box(0,.963,.65,1.02,.09,.52,chrome,METAL);
 for(let j=0;j<4;j++){const x=-.36+j*.24;box(x,1.021,.652,.18,.083,.30,zinc,METAL);if(hi)for(let k=0;k<3;k++)box(x,1.067,.54+k*.105,.17,.017,.034,chrome,METAL);rod([[x,.87,.96],[x,.75,1.07],[x,.57,1.14]],.029,zinc,METAL,pick(10,7,5,4));}
 for(const s of[-1,1]){rod([[s*.54,.85,.45],[s*.62,.72,.29],[s*.62,.60,.15]],.038,zinc,METAL,pick(12,8,5,4));}
 // Rectangular open cargo pan with guide slot at the leading edge and
 // the little metal hitch at the back retaining the removable camper.
 box(0,.61,3.16,1.13,.064,1.61,paint,PAINT);
 for(const s of[-1,1]){box(s*.555,.72,3.17,.083,.24,1.61,paint,PAINT);if(hi)for(let j=0;j<8;j++)box(s*.42,.655,2.56+j*.16,.08,.028,.10,paint,PAINT);}
 box(0,.73,2.445,1.10,.20,.08,paint,PAINT);box(0,.62,2.465,.29,.038,.115,dark,mat);
 // Raked clear windshield and original two dark bucket seats.
 const wind=(u,v)=>z(mix(-.58,.58,v)*(1-.08*u),mix(.74,1.32,u)-.02*(2*v-1)**2,mix(1.23,1.66,u)+.03*(2*v-1)**2);
 face(range(pick(18,12,7,4),u=>range(pick(24,16,9,5),v=>wind(u,v))),clear,glz,[0,0,-1]);
 for(const v of[0,1])g.tube(range(pick(15,9,5,3),u=>wind(u,v)),.018,.018,{sides:hi?8:4,c:ink,m:mat});
 box(0,.46,1.95,1.08,.06,1.23,dark,mat);
 for(const x of[-.28,.28]){g.loft([[1.63,.29,.465,.60],[1.79,.43,.465,.65],[2.04,.41,.465,.61],[2.14,.33,.48,.64]].map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e:4})),{seg:pick(18,12,8,5),sub:1,c:ink,m:mat});g.loft([[2.02,.38,.57,.86],[2.13,.39,.57,.91],[2.22,.32,.60,.87]].map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e:4})),{seg:pick(18,12,8,5),sub:1,c:ink,m:mat});}
 if(hi){const x=-.29,y=.93,d=1.60,m=g.n;g.tube(range(pick(26,18,12,6),u=>z(x+.111*Math.cos(u*2*Math.PI),y+.084*Math.sin(u*2*Math.PI),d-.052*Math.sin(u*2*Math.PI))),.012,.012,{sides:hi?6:4,c:ink,m:mat});for(let j=m;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}rod([[x,.67,1.44],[x,y,d]],.021,ink,mat,8);}
 // Removable original white plastic shell (not a hinge); guide tab
 // slides from bed slot, rear snap is disengaged and shell lifts clear.
 const start=g.n,A=1.48,B=3.99,top=2.10,base=1.13,half=.91;
 const roof=(d,x)=>top-.031*Math.pow(Math.abs(x/half),3)-.14*(1-smooth((d-A)/.35));
 const windows=[1.92,3.67],wlow=1.42,whigh=1.89;
 const hem=d=>mix(1.22,.75,smooth((d-2.28)/.55));
 const roofPatch=(a,b,x0,x1)=>face(range(pick(22,14,8,5),u=>{const d=mix(a,b,u);return range(pick(18,12,8,5),v=>{const x=mix(x0,x1,v);return z(x,roof(d,x),d);});}),white,plastic,[0,1,0]);
 roofPatch(A+.37,1.94,-half,half);roofPatch(2.10,B,-half,half);roofPatch(1.94,2.10,-half,-.59);roofPatch(1.94,2.10,.59,half);
 for(const s of[-1,1]){
  const at=(d,y,l=0)=>{const q=.37*smooth((y-1.22)/.73)*Math.max(0,1-(d-A)/.42);return z(s*(half-l-.035*smooth((y-1.94)/.15)),y,d+q);};
  face(range(pick(36,22,13,6),u=>{const d=mix(A,B,u);return[at(d,hem(d)),at(d,wlow)];}),white,plastic,[s,0,0]);
  face(range(pick(36,22,13,6),u=>{const d=mix(A,B,u);return[at(d,whigh),at(d,roof(d+.37*Math.max(0,1-(d-A)/.42),half))];}),white,plastic,[s,0,0]);
  for(const[a,b]of[[A,windows[0]],[windows[1],B]])face(range(pick(12,8,5,3),u=>{const d=mix(a,b,u);return[at(d,wlow),at(d,whigh)];}),white,plastic,[s,0,0]);
  face(range(pick(24,16,9,5),u=>{const d=mix(...windows,u);return[at(d,wlow,.027),at(d,whigh,.027)];}),clear,glz,[s,0,0]);
  face(range(pick(22,14,8,5),u=>{const d=mix(A,B,u);return[at(d,hem(d)),at(d,hem(d),.065)];}),white,plastic,[0,-1,0]);
  box(s*.56,.735,3.17,.12,.13,1.56,white,plastic);
 }
 // Angled solid forward overhang and rear large clear window, lower white tail.
 const front=(x,y)=>z(x,y,A+.37*smooth((y-1.22)/.73));
 face(range(pick(24,16,9,5),u=>{const x=mix(-half,half,u);return[front(x,hem(A)),front(x,roof(A+.37,x))];}),white,plastic,[0,0,-1]);
 face(range(pick(24,16,9,5),u=>{const x=mix(-half,half,u);return[z(x,hem(B),B),z(x,1.51,B)];}),white,plastic,[0,0,1]);
 face(range(pick(24,16,9,5),u=>{const x=mix(-half,half,u);return[z(x,1.90,B),z(x,roof(B,x),B)];}),white,plastic,[0,0,1]);
 for(const s of[-1,1])face(range(pick(10,6,4,3),u=>{const x=s*mix(.70,half,u);return[z(x,1.51,B),z(x,1.90,B)];}),white,plastic,[0,0,1]);
 face(range(pick(24,16,9,5),u=>{const x=mix(-.70,.70,u);return[z(x,1.51,B-.020),z(x,1.90,B-.020)];}),clear,glz,[0,0,1]);
 // Two original mold joining fins and inserted guide tab.
 box(0,.73,2.46,.24,.15,.16,white,plastic);box(0,.73,3.91,.24,.18,.13,white,plastic);
 // Narrow transparent roof aperture on original molded camper's front
 // slope: recessed panel framed by original ivory perimeter.
 face(range(pick(18,12,7,4),u=>{const x=mix(-.59,.59,u);return[z(x,roof(1.94,x)-.009,1.94),z(x,roof(2.10,x)-.009,2.10)];}),clear,glz,[0,1,0]);
 if(hero)for(let j=start;j<g.n;j++){const k=j*STRIDE;g.v[k+13]=0;g.v[k+14]=1.10;g.v[k+15]=dz(3.88);g.v[k+16]=44.5;}
 }};
}
export const pack={shapes:{[key]:shape},wheels:{[key]:W},features,openers:()=>({[key]:()=>{}})};
