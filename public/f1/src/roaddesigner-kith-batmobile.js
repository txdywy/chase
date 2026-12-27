// JFL28 (2024 Kith × Hot Wheels × Batman), independently reconstructed from
// the actual released black-and-gold 1989 movie casting. Exterior ornamental
// diecast geometry only: no functional equipment or invented opening parts.
// Actual enlarged rear wheels, scalloped gold fins, amber fixed glazing,
// all-over dark KITH monogram and gold bat emblems, native vector meshes.
import {tailor,shell,lipOver} from './road100-tailor.js?v=1';
import {fit} from './road100-sport.js?v=1';
import {five,mix,smooth,bump} from './road100-trim.js?v=1';
import {lin} from './mesh.js?v=5';
import {clubTools} from './roadclub.js?v=5';
const key='designer-jfl28',L=5.75,F=1.065,WB=3.505,R=F+WB;
const black=lin('#1a1a1d'),ink=lin('#101013'),gold=lin('#d0a14a'),goldLit=lin('#e6b94f'),muted=lin('#303033'),ghost=lin('#3b3b3e'),grey=lin('#54545a'),ruby=lin('#b53335'),amber=lin('#d8a119');
const shape=fit({...shell,eliteCompactLOD:true,front:F,length:L,ownDoors:true,sill:.140,clearance:.026,fairing:.082,crisp:.012,shoulder:[.115,.094],sidewall:[.014,.015],arches:[[.456,.014,0,1],[.536,.016,0,1]],
 body:[[0,.303,.488,.610],[.072,.347,.545,.783],[.21,.435,.615,.910],[.45,.530,.729,1.00],[.72,.638,.884,1.04],[1.065,.789,1.035,1.061],[1.38,.764,.989,1.043],[1.69,.729,.914,1.010],[2.02,.755,.905,.963],[2.37,.799,.916,.912],[2.71,.842,.924,.890],[3.06,.817,.925,.892],[3.42,.794,.941,.941],[3.75,.796,.993,1.007],[4.14,.826,1.081,1.063],[4.57,.856,1.146,1.078],[4.91,.834,1.103,1.047],[5.26,.760,.996,1.008],[5.50,.650,.883,.933],[L,.598,.781,.800]],
 nose:[[.13,.096],[.20,.048],[.29,.012],[.39,.009],[.46,.037],[.48,.070]],
 tail:[[.16,.10],[.27,.045],[.39,.025],[.56,.015],[.67,.036],[.78,.047]],
 sweep:[.135,.095],
 roof:[[2.01,.909],[2.14,1.064],[2.37,1.244],[2.58,1.378],[2.81,1.477],[3.02,1.516],[3.24,1.510],[3.42,1.475],[3.59,1.393],[3.77,1.266],[3.99,1.093],[4.15,.968]],pull:.100,
 cabin:{a:2.01,b:2.72,c:3.38,d:4.13,base:.575,roof:.407,door:3.38,quarter:3.38,crown:.027,round:.075,blend:.25,margin:[.85,.65],screenInset:[[.065,.36],[0,1]],closed:true,pillarless:true,header:.365,trim:.016,drop:.13,glassTint:'#927125',low:.23},seat:2.86,trimming:['#242325','#373033',true],eye:.14,
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.012*bump(d-1.39,.6)*bump(x-.64,.25)-.030*bump(x-.24,.17)*bump(d-.84,.76);},
 sideWidth(d,y,{w,t,top,axles}){return w-.040*t*t-.062*bump(d-2.72,1.12)*smooth((.48-y)/.25)+lipOver(axles,d,y,top,.024);},
 hem:(d,o)=>Math.max(o,.140+.065*bump(d,.40)+.035*bump(d-L,.33)),floor:()=>.154},[.452,.531])(WB);
const wheel={...five,count:5,width:.052,lip:.033,dish:.031,twist:0,bright:false,polished:false,unpolished:true,hub:true,taper:[1.17,.86,.97,1.23],tone:'#d8a532',cap:'#ceb35a',caliper:'#262423'};
export const pack=tailor(key,{shape,wheel,parts:t=>{
 const {g,G,hero,hi,close,far,prow,stern,side,bonnet,screen,twin,grid,range,blob,line,rod,drum,disc,paint,PAINT}=t,M=t.kit.METAL,mat=t.C(.55,.035,.22),brass=t.C(.32,.76,.45);
 // The external, purely decorative molded nose surround has a round
 // black ornamental inlet between two pointed fenders. No machinery.
 twin(()=>{
  g.loft([[.01,.21,.23,.331,.492],[.12,.31,.24,.262,.563],[.32,.42,.28,.273,.653],[.62,.51,.28,.317,.766],[.93,.60,.24,.387,.936]].map(([d,x,w,bot,top])=>({z:t.dz(d),x,w,bot,top,e:3.1})),{seg:t.pick(16,12,8,5),sub:1,c:paint,m:PAINT});
  blob(prow,[[.56,.325,.385],[.78,.33,.386],[.86,.346,.38]],ink,t.satin,.012,{n:9,r0:.010,r1:.010});
  blob(prow,[[.57,.349,.376],[.78,.351,.376]],amber,t.LENS,.020,{n:8,r0:.004,r1:.004});
 });
 // Molded round inlet with opaque nonfunctional ornament.
 g.loft([[.10,.235,.268,.548],[.27,.310,.260,.729],[.49,.354,.322,.782],[.65,.325,.423,.819],[.84,.251,.486,.838]].map(([d,w,bot,top])=>({z:t.dz(d),w,bot,top,e:3.0})),{seg:t.pick(22,16,10,6),sub:1,c:paint,m:PAINT});
 drum([0,.52,.14],'z',[[.222,.025],[.228,-.012],[.181,-.028],[.158,-.006],[.158,.036]],black,t.satin,t.pick(30,22,14,8));
 drum([0,.52,.13],'z',[[.158,.020],[.145,.041],[.001,.042]],ink,t.satin,t.pick(26,18,12,7));
 // Side external decorative cast relief on the toy, in its actual gold
 // trim and rounded dark fender inset (not functional components).
 twin(()=>{
  const p=(x,y,l)=>side(x,y,l);
  blob(side,[[2.26,.218,.335],[2.52,.196,.331],[2.97,.193,.305],[3.33,.224,.287]],gold,brass,.009,{n:t.pick(18,12,8,4),r0:.012,r1:.012,across:3});
  disc(p,3.41,.47,.015,[[.198,.165,.003,black,t.satin],[.165,.137,.012,muted,mat],[.137,.006,.019,ink,t.gloss]]);
  line(side,[[2.29,.23],[2.51,.234],[3.08,.23]],.011,goldLit,brass,.017,true);
  if(hi){for(let j=0;j<4;j++)line(side,[[3.70,.29+j*.086],[3.91,.33+j*.078]],.019,ink,t.satin,.013,true);disc(p,2.59,.658,.012,[[.034,.028,.003,goldLit,brass],[.028,.0005,.012,gold,brass]]);}
 });
 // Two individually shaped rear crescent fins: gradually rising to the
 // actual tall scalloped tail and integrated with the rear haunch.
 // Each fin is a complete closed shell, not a flat vertical sticker.
 const frows=[[3.73,.75,.100,.934,1.046],[3.97,.81,.115,.978,1.195],[4.22,.865,.130,1.024,1.366],[4.48,.902,.128,1.072,1.488],[4.75,.924,.116,1.080,1.588],[5.00,.929,.108,1.048,1.648],[5.21,.918,.097,.994,1.680],[5.37,.905,.080,1.010,1.692],[5.48,.890,.071,1.082,1.691],[5.56,.882,.063,1.205,1.677],[5.625,.874,.052,1.324,1.654],[5.68,.862,.041,1.443,1.623],[5.72,.850,.022,1.538,1.585],[5.73,.848,.007,1.563,1.570]];
 twin(()=>g.loft(frows.map(([d,x,w,bot,top])=>({z:t.dz(d),x,w,bot,top,e:2.6})),{seg:t.pick(26,19,12,7),sub:1,c:paint,m:PAINT}));
 // Native gold panel lies along the actual OUTSIDE of each scalloped fin.
 // The inside remains the original matte black.
 const interp=d=>{let i=1;while(i<frows.length-1&&d>frows[i][0])i++;const a=frows[i-1],b=frows[i],u=(d-a[0])/(b[0]-a[0]);return a.map((x,j)=>mix(x,b[j],u));};
 for(const s of [-1,1]){
  grid(g,range(t.pick(32,24,13,6),u=>{const d=mix(4.70,5.711,u),[,x,w,lo,hi]=interp(d),v0=.19+.09*bump(d-5.20,.22)+.10*smooth((d-5.53)/.17)+.58*(1-smooth((d-4.70)/.32)),v1=.86-.10*smooth((d-5.57)/.14);
   return range(t.pick(9,6,4,3),v=>{const q=mix(v0,v1,v),y=mix(lo,hi,q),k=Math.pow(Math.max(0,1-Math.pow(Math.abs(2*q-1),2.6)),1/2.6);return[s*(x+w*k*.5+.009),y,t.dz(d)];});}),gold,brass,s<0);
 }
 // Closed back face, four small fixed red lamps and cosmetic round
 // dark molding. Source photograph confirms no movable tail plate.
 twin(()=>{for(const y of [.398,.555]){disc(stern,.70,y,.015,[[.075,.058,.004,ink,t.satin],[.058,.001,.015,ruby,t.LIGHT]]);}});
 drum([0,.455,L-.04],'z',[[.198,-.04],[.210,.025],[.180,.049],[.148,.050],[.143,.008]],ink,t.satin,t.pick(28,20,12,8));
 drum([0,.455,L-.01],'z',[[.142,.015],[.001,.012]],black,t.satin,t.pick(20,14,10,6));
 if(!far){t.box(0,.145,2.85,1.58,.045,2.8,ink,t.satin);for(const [d,r]of[[F,G.rF],[R,G.rR]])rod([[-.80,r,d],[.80,r,d]],.035,muted,M,close?12:6);}
 artwork(t);
}});
function artwork(t){
 const {g,ctx,G,S,hero,close,hi,far,bonnet,side,grid,range,screen,stern,PAINT}=t,{letters}=clubTools(t.kit),mat=t.C(.42,.03,.75),goldMat=t.C(.38,.40,.42);
 // Surface-conforming small alternating monogram. Avoid arches and cabin
 // gaps; use a lower cadence on the track. The contrast is near-black,
 // as in the physical ghost-print KITH design, not a bright checker decal.
 const safe=(s)=>(d,y,l)=>{
  const cap=ctx.B(d).yh-S.shoulderAt(d)[1]-.010,q=side(d,Math.min(y,cap),l);
  return [q[0]*s,q[1],q[2]];
 };
 for(const s of [-1,1]){
  const p=safe(s),cols=t.pick(16,12,7,3),rows=t.pick(5,4,3,1);
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   const d=mix(.34,5.35,(i+.45+(j%2)*.23)/cols),y=.295+j*.111;
   const up=ctx.B(d).yh-S.shoulderAt(d)[1];
   const arch=Math.max(...ctx.axles.map(([a,r])=>Math.abs(d-a)<r+.060?r+(r+.034)*Math.sqrt(Math.max(0,1-((d-a)/(r+.060))**2))+.025:0));
   if(y+.047>up||y-.025<arch||d>2.19&&d<3.46&&y<.49)continue;
   const w=hero?.199:close?.21:.245,h=.037;
   if((i+j)%2===0)letters(g,(x,y,l)=>p(d+s*x,y,l),'KITH',0,y,w,h,ghost,mat,{lift:.009,pen:.17,gap:1.12,flip:s<0});
   else grid(g,[[p(d-w*.47,y-h*.63,.007),p(d+w*.47,y-h*.63,.007)],[p(d-w*.47,y+h*.63,.007),p(d+w*.47,y+h*.63,.007)]],ink,mat,s<0);
  }
 }
 const top=(x,d,l)=>bonnet(d,x,l);
 if(hi){
  for(let j=0;j<t.pick(13,10,6,3);j++)for(let i=0;i<t.pick(7,5,3,2);i++){
   const d=mix(.49,1.98,(j+.5)/t.pick(13,10,6,3)),x=mix(-.72,.72,(i+.5)/t.pick(7,5,3,2));
   if(Math.abs(x)>ctx.B(d).w-.15)continue;
   if((i+j)%2===0)letters(g,top,'KITH',x,d,.15,.047,ghost,mat,{lift:.007,pen:.18,gap:1.14,flip:true});
   else grid(g,[[top(x-.071,d-.025,.006),top(x+.071,d-.025,.006)],[top(x-.071,d+.025,.006),top(x+.071,d+.025,.006)]],ink,mat,true);
  }
 }
 // Physical gold large hood bat: vector section profile with curved
 // wings, little ears and scalloped lower edge. A second small oval
 // co-branded emblem sits on the rear deck.
 function bat(p,cx,cy,rx,ry,col,l){
  const sections=[[0,-.96,.91],[.048,-.86,.82],[.097,-.58,.93],[.146,-.48,.82],[.194,-.43,.41],[.242,-.42,.32],[.291,-.47,.30],[.34,-.54,.30],[.388,-.51,.36],[.436,-.40,.65],[.485,-.28,.93],[.534,-.14,.92],[.582,-.58,.73],[.631,-.89,.71],[.679,-.86,.57],[.728,-.81,.62],[.776,-.76,.62],[.824,-.69,.44],[.873,-.62,.40],[.922,-.51,.31],[.97,-.39,.23],[1,-.08,.04]];
  for(const s of [-1,1]){
   const fn=u=>{let j=1;while(j<sections.length-1&&u>sections[j][0])j++;const [x0,a0,b0]=sections[j-1],[x1,a1,b1]=sections[j],q=(u-x0)/(x1-x0),e=smooth(q);return [mix(a0,a1,e),mix(b0,b1,e)];};
   grid(g,range(rx<.30?t.pick(18,12,8,5):t.pick(30,22,12,7),x=>{const [a,b]=fn(x);return range(rx<.30?t.pick(6,5,3,2):t.pick(9,7,4,3),y=>p(cx+s*x*rx,cy+mix(a,b,y)*ry,l));}),col,goldMat,s>0);
  }
 }
 bat(top,0,1.45,.69,.326,goldLit,.019);
 if(hi){
  for(let j=0;j<t.pick(7,5,3,2);j++)for(let i=0;i<t.pick(5,4,3,2);i++){
   const d=mix(4.19,5.49,(j+.5)/t.pick(7,5,3,2)),x=mix(-.59,.59,(i+.5)/t.pick(5,4,3,2));
   if((i+j)%2===0)letters(g,top,'KITH',x,d,.164,.048,ghost,mat,{lift:.013,pen:.18,gap:1.14,flip:true});
   else grid(g,[[top(x-.074,d-.025,.010),top(x+.074,d-.025,.010)],[top(x-.074,d+.025,.010),top(x+.074,d+.025,.010)]],ink,mat,true);
  }
 }
 if(hi){const d=3.70,rx=.285,ry=.158;
  const canopy=(x,z,l)=>{const u=Math.min(1,Math.max(0,(z-3.38)/(4.13-3.38))),w=screen(2,u,1)[0],p=screen(2,u,Math.min(.95,Math.abs(x)/Math.max(.1,w)));p[0]*=Math.sign(x);p[1]+=l;return p;};
  grid(g,range(t.pick(30,22,12,6),v=>{const a=v*Math.PI*2;return[canopy(rx*Math.cos(a),d+ry*Math.sin(a),.012),canopy(rx*.90*Math.cos(a),d+ry*.88*Math.sin(a),.012)];}),gold,goldMat,true);
  bat(canopy,0,d,.222,.113,goldLit,.016);
  letters(g,canopy,'KITH',0,d+.013,.135,.034,ink,mat,{lift:.022,pen:.18,gap:1.12,flip:true});
 }
}
