// JNF04 matte olive-green physical recolour with 3 removable original body components.
// JNF04 original pearl-blue Elite64 LBWK Aventador. The accurate unwinged
// Aventador proportions are the starting point, not its NFT paint or trim;
// new wide arches, body kit, optics and three detachable real toy modules.
import {shapes as donor} from './roadnft-s7.js?v=1';
import {tailor,lipOver} from './road100-tailor.js?v=1';
import {mix,unit,smooth,bump,five} from './road100-trim.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {STRIDE} from './mesh.js?v=5';
import {castingTools} from './roadnft-details.js?v=1';
const key='elite-jnf04',base=donor['nft-hww89'],L=4.78,F=.97,WB=2.92,Z=F+WB;
const lid={start:3.48,end:4.44,half:d=>mix(.455,.56,smooth((d-3.48)/.70)),open:.48};
const shape=fit({...base,length:L,front:F,ownDoors:true,columns:20,fairing:.08,clearance:.018,arches:[[.346,.014,0,1],[.373,.016,0,1]],sill:.106,body:base.body.map(([d,yc,yh,w])=>[d,yc-.016,yh-.012,w+.042+.040*bump(d-F,.40)+.072*bump(d-Z,.43)]),cabin:{...base.cabin,trim:.011,cap:null,paint:null},trimming:['#1a1b1e','#35383c'],lid,
 shoulderAt(d){const f=bump(d-F,.48),r=bump(d-Z,.50);return [.044+.044*f+.049*r,.038+.039*f+.040*r];},
 bonnet(d,x,env){return base.bonnet(d,x,env);},
 sideWidth(d,y,{w,t,top,axles}){const mid=smooth((d-1.49)/.28)*smooth((3.12-d)/.45);return w-.025*t*t-.068*mid*bump(y-.46,.16)+.036*mid*bump(y-.185,.06)+lipOver(axles,d,y,top,.025);},hem:(d,o)=>Math.max(o,.105+.067*smooth((d-4.39)/.32)),floor:d=>.104+.065*smooth((d-4.39)/.32)
},[.331,.356])(WB);
const wheel={...five,count:14,width:.012,lip:.019,dish:.028,tone:'#1d2022',cap:'#242629',caliper:'#26292b',hub:true,bright:false,polished:false,unpolished:true};
// The three real components move only in the hero mesh; flag 24 is the
// engine cover, 25 the rear bumper, 26 the rear wing. Fixed engine, chassis,
// wheel pivots and rear light assemblies never move with these pieces.
function module(ctx,flag,fn){const {g,G,hero}=ctx,a=g.n;fn();if(hero)for(let i=a;i<g.n;i++){let o=i*STRIDE;g.v[o+13]=flag===24?.67:0;g.v[o+14]=0;g.v[o+15]=G.z0;g.v[o+16]=flag+.5;}}
const body=tailor(key,{shape,wheel,parts:t=>{
 const {g,ctx,kit,nose,hi,close,far,hero,dz,paint,PAINT,prow,stern,bonnet,side,twin,line,blob,beam,rod,drum,box,grid,range,pick,mouth,ink,satin,seal,grille,chrome,LIGHT,LENS,ruby,C}=t;
 const carbon=[.010,.013,.018],mat=[.025,.028,.030],ice=[.82,.91,.94],white=[.92,.94,.95],silver=[.43,.47,.49];const {recess,lens}=castingTools(kit,ctx);
 // JNF04 has an exposed carbon-fibre bonnet, not glossy black painted ink.
 // Sample the original body contour so the physical material sits on its panel.
 const hoodWidth=d=>.44+.10*smooth((d-.13)/.35)-.07*smooth((d-1.15)/.30);
 grid(g,range(pick(26,18,10,5),u=>{const d=mix(.15,1.43,u),w=hoodWidth(d);return range(pick(18,10,6,3),v=>bonnet(d,mix(-w,w,v),.012));}),[.012,.016,.018],[kit.CARBON[0],.64,0,.20],false);
 
 beam(prow,.95,[[.095,-.016],[.11,.06],[.144,.073],[.176,.04],[.184,-.009]],()=>[0,0,1],[carbon,satin]);
 recess(prow,[[-.422,.134,.150],[-.35,.126,.203],[0,.122,.204],[.35,.126,.203],[.422,.134,.15]],{lip:carbon,mat:satin,r:.010,n:22,depth:.010});
 if(hi){const badge=prow(0,.416,.006);g.lathe(badge,[[.026,0],[.029,.005],[.021,.009],[.001,.010]],{axis:'z',segs:7,c:[.74,.42,.042],m:satin});}
 twin(()=>{
  recess(prow,[[.406,.293,.312],[.474,.155,.331],[.551,.122,.349],[.777,.132,.376],[.89,.334,.38]],{r:.011,n:19,l:.012,depth:.026,lip:carbon,mat:satin});
  // Angular lens pockets and painted winglet seams on the wide body kit.
  blob(nose,[[.424,.401,.443],[.492,.403,.482],[.658,.434,.577],[.754,.494,.616],[.821,.582,.642]],ink,satin,.010,{n:25,across:8,r0:.012,r1:.018,rim:[.006,mat,satin,.011]});
  line(nose,[[.455,.422],[.576,.45],[.675,.498],[.787,.596]],.013,ice,LENS,.024);line(nose,[[.675,.498],[.677,.56]],.013,ice,LENS,.024);
  if(hi)lens(nose,.562,.476,.035,white,LENS,{l:.024,aspect:.7});
  // Bolt-on arch crowns: individually modelled fasteners and two stepped
  // lips tracing the photographed LBWK wide fenders.
  if(hi)for(const [a,r] of [[F,.331],[Z,.356]]){for(let j=0;j<(close?11:5);j++){const q=mix(.12,Math.PI-.12,j/(close?10:4)),d=a+(r+.062)*Math.cos(q),y=r+(r+.055)*Math.sin(q),p=side(d,y,.008);g.lathe(p,[[.008,0],[.008,.006],[.003,.008],[.001,.008]],{segs:close?8:5,c:mat,m:satin});}}
  blob(side,[[2.49,.293,.34],[2.61,.31,.51],[2.76,.37,.735],[2.85,.41,.738],[3.08,.61,.74],[3.17,.70,.741]],ink,grille,.006,{n:hi?22:8,across:4,r0:.025,r1:.025,rim:[.008,paint,PAINT,.007]});
  if(hi){line(side,[[1.48,.701],[1.51,.37],[1.58,.267],[2.48,.29],[2.70,.73]],.004,mat,seal,.004);line(side,[[1.5,.18],[2.45,.185],[2.84,.23],[3.14,.47]],.021,paint,PAINT,.013);line(side,[[1.48,.133],[2.53,.137],[2.93,.17]],.017,carbon,satin,.010);}
  rod([[.57,.773,1.52],[.73,.79,1.52]],.014,carbon,satin,8);box(.77,.792,1.51,.14,.065,.13,paint,PAINT);
  blob(stern,[[.31,.533,.583],[.47,.532,.62],[.70,.54,.65],[.86,.59,.64]],ink,grille,.007,{n:hi?18:8,across:4,r0:.018,r1:.018});if(hi)for(let j=0;j<3;j++){const x=.35+j*.16,y=.554+j*.008;line(stern,[[x,y],[x+.07,y+.011],[x+.13,y+.05]],.010,ruby,LIGHT,.014);line(stern,[[x+.07,y+.011],[x+.05,y+.055]],.007,ruby,LIGHT,.014);}
 });
 // Deep fixed twin-turbo engine bay: cast black cam covers, X braces and
 // two turbine housings which remain visible with all accessories removed.
 if(!far){box(0,.52,3.93,.76,.13,.80,carbon,satin);for(const s of [-1,1]){box(s*.22,.646,3.90,.26,.15,.73,char(),satin);for(let j=0;j<5;j++)rod([[s*.14,.735,3.59+j*.126],[s*.27,.742,3.63+j*.126]],.015,silver,satin,6);drum([s*.37,.48,4.30],'z',[[.072,-.09],[.09,-.035],[.09,.07],[.058,.10],[.038,.13]],...chrome,pick(24,14,9,6));rod([[s*.37,.50,4.19],[s*.47,.55,4.33],[s*.32,.59,4.43]],.035,...chrome,9);rod([[s*.47,.802,3.55],[-s*.43,.80,4.42]],.017,paint,PAINT,9);}}
 // Separate louvered cover closes the well, then lifts and sits beside car.
 module(ctx,24,()=>{grid(g,range(pick(24,16,9,4),u=>{let d=mix(lid.start+.003,lid.end-.003,u);return range(pick(14,8,5,3),v=>bonnet(d,mix(-lid.half(d)+.005,lid.half(d)-.005,v),.012));}),mat,satin,false);if(hi)for(let j=0;j<5;j++){let d=3.58+j*.16;rod([[-.40,.80-j*.002,d],[.40,.80-j*.002,d]],.023,carbon,satin,8);}});
 module(ctx,26,()=>{for(const s of [-1,1]){g.plateX(s*.55,[[dz(4.00),.765],[dz(4.08),1.00],[dz(4.37),1.07],[dz(4.43),.99],[dz(4.25),.80]],.038,carbon,satin);g.plateX(s*1.015,[[dz(4.18),.96],[dz(4.19),1.15],[dz(4.55),1.15],[dz(4.56),1.00]],.022,carbon,satin);}g.wing({x0:-1.01,x1:1.01,z:dz(4.39),y:1.086,chord:.39,aoa:.09,th:.105,camber:.008,steps:pick(14,8,5,2),c:carbon,m:satin});});
 module(ctx,25,()=>{
  // Independently tessellated continuous bumper, not a clipped row of body
  // triangles: the detached blue skin must have a smooth closed top edge.
  if(hero){const n=24,N=8;const q=(u,v,l=0)=>{const x=mix(0,.94,u),lo=.205+.065*smooth((u-.7)/.30),up=.53-.038*smooth((u-.70)/.30);return stern(x,mix(lo,up,v),.004+l);};twin(()=>{grid(g,range(n,u=>range(N,v=>q(u,v,.004))),paint,PAINT,false);grid(g,range(n,u=>[q(u,1,-.012),q(u,1,.004)]),carbon,satin,true);grid(g,range(n,u=>[q(u,0,.004),q(u,0,-.012)]),carbon,satin,true);grid(g,[[q(1,0,-.012),q(1,1,-.012)],[q(1,0,.004),q(1,1,.004)]],carbon,satin,true);});}
  beam(stern,.94,[[.18,-.01],[.196,.053],[.24,.08],[.302,.043],[.32,-.013]],()=>[0,0,1],[paint,PAINT]);mouth(stern,[[-.01,.25,.45],[.31,.25,.45],[.43,.28,.40]],.003,[ink,grille],.012);beam(stern,.92,[[.102,-.015],[.125,.044],[.19,.059],[.235,.032],[.249,-.014]],()=>[0,0,1],[carbon,satin]);if(hi)for(const x of [-.72,-.48,.48,.72])g.plateX(x,[[dz(4.39),.128],[dz(4.78),.11],[dz(4.77),.23],[dz(4.54),.19]],.022,carbon,satin);});
 if(!far){for(const s of [-1,1])drum([s*.14,.354,L+.005],'z',[[.068,-.10],[.068,.014],[.056,.026],[.049,.025],[.048,-.046]],...chrome,pick(26,16,10,6));box(0,.13,2.35,1.6,.035,3.1,carbon,satin);}
 function char(){return [.028,.035,.042];}
}});
export const pack={...body,openers:(kit,api)=>({[key]:(ctx,parts)=>{api.carve(ctx,[{pick:([x,y,d],i)=>i<parts.cabin,cut:[[0,0,-1,-4.48],[0,1,0,.53]]}],kit);}})};
