// HGW14 original pearl-blue Elite64 LBWK Aventador. The accurate unwinged
// Aventador proportions are the starting point, not its NFT paint or trim;
// new wide arches, body kit, optics and three detachable real toy modules.
import {shapes as donor} from './roadnft-s7.js?v=1';
import {tailor,lipOver} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {STRIDE} from './mesh.js?v=5';
import {castingTools} from './roadnft-details.js?v=1';
const base=donor['nft-hww89'],L=4.78,F=.97,WB=2.92,Z=F+WB;
const lid={start:3.48,end:4.44,half:d=>mix(.455,.56,smooth((d-3.48)/.70)),open:.48};
const shape=fit({...base,elitePrecisionLOD:true,length:L,front:F,ownDoors:true,columns:20,fairing:.08,clearance:.018,arches:[[.346,.014,0,1],[.373,.016,0,1]],sill:.106,body:base.body.map(([d,yc,yh,w])=>[d,yc-.016,yh-.012,w+.042+.040*bump(d-F,.40)+.072*bump(d-Z,.43)]),cabin:{...base.cabin,trim:.016,cap:null,paint:null,quarter:2.973,screenInset:[[.025,.956]],glassTint:'#564e57',
 separateGlazing:{inset:.016,lip:.006},
 sideProfile:[[1.46,.742,.742],[1.56,.754,.797],[1.88,.786,.925],[2.12,.807,1.006],[2.35,.831,1.023],[2.56,.851,1.019],[2.77,.866,.988],[2.91,.884,.937],[2.973,.896,.896]]},trimming:['#1a1b1e','#35383c'],lid,
 shoulderAt(d){const f=bump(d-F,.48),r=bump(d-Z,.50);return [.044+.044*f+.049*r,.038+.039*f+.040*r];},
 bonnet(d,x,env){return base.bonnet(d,x,env);},
 sideWidth(d,y,{w,t,top,axles}){const mid=smooth((d-1.49)/.28)*smooth((3.12-d)/.45);const intake=smooth((d-2.50)/.166)*smooth((3.03+.42*(y-.75)-d)/.095)*smooth((y-.28)/.11)*smooth((.739-y)/.093);
 return w-.086*intake-.025*t*t-.068*mid*bump(y-.46,.16)+.036*mid*bump(y-.185,.06)+lipOver(axles,d,y,top,.034);},hem:(d,o)=>Math.max(o,.105+.067*smooth((d-4.39)/.32)),floor:d=>.104+.065*smooth((d-4.39)/.32)
},[.331,.356])(WB);
const wheel={...five,count:14,width:.012,lip:.019,dish:.028,tone:'#191b20',cap:'#242629',caliper:'#26292b',hub:true,bright:false,polished:false,unpolished:true};
// The three real components move only in the hero mesh; flag 24 is the
// engine cover, 25 the rear bumper, 26 the rear wing. Fixed engine, chassis,
// wheel pivots and rear light assemblies never move with these pieces.
function module(ctx,flag,fn){const {g,G,hero}=ctx,a=g.n;fn();if(hero)for(let i=a;i<g.n;i++){let o=i*STRIDE;g.v[o+13]=flag===24?.67:0;g.v[o+14]=0;g.v[o+15]=G.z0;g.v[o+16]=flag+.5;}}
export function aventador(key,olive=false){
const body=tailor(key,{shape,wheel,parts:t=>{
 const {g,ctx,kit,nose,hi,close,far,hero,dz,paint,PAINT,prow,stern,bonnet,side,twin,line,blob,beam,rod,drum,box,grid,range,pick,mouth,ink,satin,seal,grille,chrome,LIGHT,LENS,ruby,C}=t;
 const carbon=[.010,.013,.018],mat=[.025,.028,.030],ice=[.82,.91,.94],white=[.92,.94,.95],silver=[.43,.47,.49];const {recess,lens}=castingTools(kit,ctx);
 if(olive){
  // Mirrored carbon bonnet halves follow the swept headlamp edges.
  const weave=[kit.CARBON[0],.39,.12,.39];
  grid(g,range(pick(24,14,6,3),u=>{
   const w=.492+.145*smooth(u/.56)-.042*smooth((u-.82)/.18);
   return range(pick(16,10,4,2),v=>{
    const f=2*v-1,d=mix(.159+.095*f*f,1.427-.048*f*f,u);
    return bonnet(d,w*f,.009);
   });
  }),carbon,weave,false);
  if(hero)twin(()=>{
   // V-shaped tow highlights over the fine shader weave.
   for(let j=0;j<30;j++){
    const d=.176+j*.041;
    const span=Math.min(.47+.128*smooth((d-.18)/.65),(1.375-d)/.61);
    if(span<=0)continue;
    grid(g,range(7,t=>[0,.011].map(h=>bonnet(d+.61*span*t+h,span*t,.011))),[.029,.032,.034],satin,true);
   }
  });
 }
 beam(prow,.95,[[.095,-.016],[.11,.06],[.144,.073],[.176,.04],[.184,-.009]],()=>[0,0,1],[carbon,satin]);
 recess(prow,[[-.422,.134,.150],[-.35,.126,.203],[0,.122,.204],[.35,.126,.203],[.422,.134,.15]],{lip:carbon,mat:satin,r:.010,n:22,depth:.010});
 if(hi){const badge=prow(0,.416,.006);g.lathe(badge,[[.026,0],[.029,.005],[.021,.009],[.001,.010]],{axis:'z',segs:7,c:[.74,.42,.042],m:satin});}
 twin(()=>{
  recess(prow,[[.406,.293,.312],[.474,.155,.331],[.551,.122,.349],[.777,.132,.376],[.89,.334,.38]],{r:.011,n:19,l:.012,depth:.026,lip:carbon,mat:satin});
  // Angular lens pockets and painted winglet seams on the wide body kit.
  blob(nose,[[.424,.401,.443],[.492,.403,.482],[.658,.434,.577],[.754,.494,.616],[.821,.582,.642]],ink,satin,.010,{n:close?25:12,across:close?8:4,r0:.012,r1:.018,rim:[.006,mat,satin,.011]});
  line(nose,[[.455,.422],[.576,.45],[.675,.498],[.787,.596]],.013,ice,LENS,.024);line(nose,[[.675,.498],[.677,.56]],.013,ice,LENS,.024);
  if(hi)lens(nose,.562,.476,.035,white,LENS,{l:.024,aspect:.7});
  // Bolt-on arch crowns: individually modelled fasteners and two stepped
  // lips tracing the photographed LBWK wide fenders.
  if(close)for(const [a,r] of [[F,.331],[Z,.356]]){for(let j=0;j<11;j++){const q=mix(.12,Math.PI-.12,j/10),d=a+(r+.062)*Math.cos(q),y=r+(r+.055)*Math.sin(q),p=side(d,y,.008);g.lathe(p,[[.008,0],[.008,.006],[.003,.008],[.001,.008]],{segs:8,c:mat,m:satin});}}
  // The deep triangular duct has a painted recess and a narrow carbon return.
  blob(side,[[2.836,.29,.313],[2.959,.30,.533],[3.084,.535,.714],[3.18,.687,.718]],ink,grille,.013,{n:hi?20:6,across:4,r0:.012,r1:.012});
  if(hi){
   line(side,[[1.48,.701],[1.51,.37],[1.58,.267],[2.48,.327],[2.70,.73]],.006,mat,seal,.009);
   line(side,[[1.44,.16],[2.45,.164],[3.32,.175],[3.51,.419]],.026,paint,PAINT,.013);
   line(side,[[1.38,.129],[2.53,.129],[3.38,.145]],.022,carbon,satin,.014);
   line(side,[[2.43,.699],[2.565,.71]],.012,paint,PAINT,.016);
   for(const [a,r] of [[F,.331],[Z,.356]]){
    const lip=range(close?26:12,u=>{const q=mix(.17,Math.PI-.17,u);return side(a+(r+.086)*Math.cos(q),r+(r+.076)*Math.sin(q),.008)});
    g.tube(lip,.007,.006,{sides:5,c:mat,m:seal});
   }
  }
  rod([[.784,.698,1.59],[.924,.764,1.61],[.966,.821,1.638]],.024,paint,PAINT,7);
  g.loft([[-.091,.18],[-.04,.79],[.012,1],[.055,.91],[.061,.78]].map(([d,k])=>({x:.979,z:dz(1.632+d),w:.202*k,bot:.835-.055*k,top:.835+.055*k,e:2.6})),{seg:close?14:7,c:olive?carbon:paint,m:olive?t.gloss:PAINT});
  blob(stern,[[.31,.533,.583],[.47,.532,.62],[.70,.54,.65],[.86,.59,.64]],ink,grille,.007,{n:hi?18:8,across:4,r0:.018,r1:.018});if(hi)for(let j=0;j<3;j++){const x=.35+j*.16,y=.554+j*.008;line(stern,[[x,y],[x+.07,y+.011],[x+.13,y+.05]],.010,ruby,LIGHT,.014);line(stern,[[x+.07,y+.011],[x+.05,y+.055]],.007,ruby,LIGHT,.014);}
 });
 // Deep fixed twin-turbo engine bay: cast black cam covers, X braces and
 // two turbine housings which remain visible with all accessories removed.
 if(!far){box(0,.52,3.93,.76,.13,.80,carbon,satin);for(const s of [-1,1]){box(s*.22,.646,3.90,.26,.15,.73,char(),satin);for(let j=0;j<5;j++)rod([[s*.14,.735,3.59+j*.126],[s*.27,.742,3.63+j*.126]],.015,silver,satin,6);drum([s*.37,.48,4.30],'z',[[.072,-.09],[.09,-.035],[.09,.07],[.058,.10],[.038,.13]],...chrome,pick(24,14,9,6));rod([[s*.37,.50,4.19],[s*.47,.55,4.33],[s*.32,.59,4.43]],.035,...chrome,9);rod([[s*.47,.802,3.55],[-s*.43,.80,4.42]],.017,paint,PAINT,9);}}
 // Fixed runners turn down to the low outlets behind the bumper.
 if(close)twin(()=>{
  rod([[.37,.48,4.413],[.40,.459,4.50],[.489,.35,4.57],[.545,.244,4.56],[.545,.158,4.51]],.037,...chrome,12);
  rod([[.15,.398,4.49],[.263,.348,4.56],[.415,.412,4.56]],.023,silver,satin,8);
  drum([.368,.48,4.415],'z',[[.066,-.02],[.062,.014],[.043,.018]],mat,satin,16);
  line(bonnet,[[.553,.722],[.641,.778],[.787,.777]],.014,carbon,satin,.017);
  for(let j=0;j<3;j++)line(prow,[[.54,.192+j*.054],[.753,.196+j*.056]],.009,mat,satin,.038);
 });
 // Separate louvered cover closes the well, then lifts and sits beside car.
 module(ctx,24,()=>{
  const cover=(d,v,h)=>bonnet(d,(lid.half(d)-.005)*(2*v-1),h);
  grid(g,range(pick(24,16,9,4),u=>range(pick(14,8,5,3),v=>cover(mix(lid.start+.003,lid.end-.003,u),v,.012))),olive?[.126,.085,.047]:mat,olive?kit.GLASS:satin,false);
  if(close){
   const edge=(u,v)=>cover(mix(lid.start+.003,lid.end-.003,u),v,.012);
   for(const flip of [0,1])for(const end of [0,1]){
    grid(g,range(16,t=>{
     const p=end?edge(flip,t):edge(t,flip);
     return [p,[p[0],p[1]-.023,p[2]]];
    }),carbon,satin,flip===end);
   }
   grid(g,range(16,u=>range(10,v=>{const p=edge(u,v);return [p[0],p[1]-.023,p[2]];})),olive?[.126,.085,.047]:carbon,olive?kit.GLASS:satin,true);
  }
  if(hi)for(let j=0;j<5;j++){
   const d=3.575+j*.158;
   grid(g,[[0,.015],[.087,.041],[.103,.038],[.112,.014]].map(([offset,h])=>
    range(close?14:4,u=>cover(d+offset-.058*Math.abs(u*2-1),.083+u*.834,h))),carbon,satin,false);
  }
 });
 module(ctx,26,()=>{for(const s of [-1,1]){g.plateX(s*.395,[[dz(4.405),.755],[dz(4.55),1.022],[dz(4.55),1.203],[dz(4.684),1.203],[dz(4.675),1.014],[dz(4.511),.745]],.043,carbon,satin);g.plateX(s*1.015,[[dz(4.43),1.186],[dz(4.44),1.224],[dz(4.80),1.224],[dz(4.79),1.027],[dz(4.73),1.033]],.022,carbon,satin);}g.wing({x0:-1.01,x1:1.01,z:dz(4.418),y:1.178,chord:.39,aoa:.09,th:.105,camber:.008,steps:pick(14,8,5,2),c:carbon,m:olive?kit.CARBON:satin});});
 module(ctx,25,()=>{
  // Independently tessellated continuous bumper, not a clipped row of body
  // triangles: the detached blue skin must have a smooth closed top edge.
  if(hero){const n=24,N=8;const q=(u,v,l=0)=>{const x=mix(0,.94,u),lo=.205+.065*smooth((u-.7)/.30),up=.53-.038*smooth((u-.70)/.30);return stern(x,mix(lo,up,v),.004+l);};twin(()=>{grid(g,range(n,u=>range(N,v=>q(u,v,.004))),paint,PAINT,false);grid(g,range(n,u=>[q(u,1,-.012),q(u,1,.004)]),carbon,satin,true);grid(g,range(n,u=>[q(u,0,.004),q(u,0,-.012)]),carbon,satin,true);grid(g,[[q(1,0,-.012),q(1,1,-.012)],[q(1,0,.004),q(1,1,.004)]],carbon,satin,true);});}
  if(hi)twin(()=>{
   blob(stern,[[.37,.378,.51],[.495,.307,.529],[.79,.327,.524],[.882,.438,.509]],carbon,grille,.022,{n:16,across:4,r0:.012,r1:.015});
   for(let i=0;i<3;i++)line(stern,[[.474,.362+i*.061],[.751,.37+i*.059],[.837,.411+i*.046]],.015,mat,satin,.036);
  });
  beam(stern,.94,[[.18,-.01],[.196,.053],[.24,.08],[.302,.043],[.32,-.013]],()=>[0,0,1],[paint,PAINT]);mouth(stern,[[-.01,.25,.45],[.31,.25,.45],[.43,.28,.40]],.003,[ink,grille],.012);beam(stern,.92,[[.102,-.015],[.125,.044],[.19,.059],[.235,.032],[.249,-.014]],()=>[0,0,1],[carbon,satin]);if(hi)for(const x of [-.72,-.48,.48,.72])g.plateX(x,[[dz(4.39),.128],[dz(4.78),.11],[dz(4.77),.23],[dz(4.54),.19]],.022,carbon,satin);});
 if(!far){for(const s of [-1,1])drum([s*.545,.158,L+.045],'z',[[.037,-.38],[.037,.029],[.031,.038],[.027,.036],[.026,-.035]],...chrome,pick(18,12,8,6));box(0,.13,2.35,1.6,.035,3.1,carbon,satin);}
 function char(){return [.028,.035,.042];}
}});
return {...body,openers:(kit,api)=>({[key]:(ctx,parts)=>{api.carve(ctx,[{pick:([x,y,d],i)=>i<parts.cabin,cut:[[0,0,-1,-4.48],[0,1,0,.53]]}],kit);}})};
}
export const pack=aventador("elite-hgw14");
