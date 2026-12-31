// The car-based pick-up of 1970, a shell of its own beside the coupe of roadchevelle.js, whose nose it shares: square flanks with a swelling
// over each wheel, a hip that climbs behind the door, a short level roof whose posts run down in a long curve on to the rails of an open bed,
// an upright hind window set back between them. Laid over photographs of the casting; from published dimensions. No scans, no marks.
import {coupeBay} from './road13.js?v=4';
import {lin} from './mesh.js?v=5';
import {dense,blade,lamp,seams,mirror,draw,daylight,backlight,windscreen,base,boxes,lips} from './roadchevelle.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t,bump=(v,w)=>Math.exp(-((v/w)**2));
const range=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
export const L=5.120,LID=1.500,EDGE=d=>mix(.640,.700,unit(d/1.45)),BED=[3.120,4.930,.705,.540];
const D=.155,FACE=boxes([0,.965,.660-D,.884-D,-.028,.04,.016]);
export const SHAPE={
 ...base,front:.880,length:L,fairing:.11,eye:.12,rake:0,well:.640,
 shoulder:[.100,.078],sill:.200,
 shoulderAt(d){const e=1-smooth(d/.26),b=1-smooth((L-d)/.26);return [.100-.040*e-.050*b,.078-.030*e-.040*b];},
 arches:[[.392,.010,0,1],[.400,-.010,0,1]],
 body:[[0,.795,.785,.888],[.05,.837,.827,.912],[.14,.863,.853,.930],[.40,.886,.874,.944],[.86,.908,.888,.954],[1.30,.928,.896,.946],[1.65,.938,.904,.938],[2.20,.940,.916,.934],[2.70,.944,.938,.938],[3.05,.966,.970,.950],[3.40,.990,.994,.962],[3.80,1.000,1.002,.968],[4.20,.992,.992,.964],[4.60,.974,.974,.952],[4.90,.954,.954,.936],[5.05,.930,.930,.920],[L,.895,.895,.900]],
 nose:[[.285,.130],[.345,.070],[.425,.028],[.485,.012],[.513,.006],[.545,.004],[.605,.002],[.675,0],[.713,0],[.737,-.004],[.770,.006]],
 tail:[[.300,.130],[.360,.070],[.430,.026],[.560,.008],[.680,0],[.780,.002],[.850,.012],[.885,.026]],
 sweep:[.060,.050],
 relief(a,y,dir){return dir<0?FACE(a,y):-.010*smooth((y-.56)/.02)*smooth((.83-y)/.02)*smooth((.86-a)/.03);},
 roof:[[1.600,.985],[1.760,1.106],[1.910,1.226],[2.020,1.296],[2.140,1.330],[2.320,1.346],[2.520,1.350],[2.700,1.346],[2.800,1.332],[2.860,1.300],[2.930,1.210],[3.010,1.070],[3.070,.985]],pull:.050,
 cabin:{a:1.560,b:2.060,c:2.810,d:3.095,base:.775,roof:.620,door:2.700,quarter:2.830,drop:.110,crown:.026,round:.080,blend:.18,margin:[.930,.860],trim:.012,header:.052,pillarless:true,frit:.80},
 seat:2.36,
 lid:{open:BED[3]-.006,start:BED[0],end:BED[1],half:()=>BED[2],c:'#000000',m:[.8,0,0]},
 bonnet(d,x,{yc,yh,f}){
  // a broad swelling along the lid that ends in the open at the cowl; behind the cab two level rails
  if(d>3.02)return yh+(yc-yh)*(1-f)+.004*bump(x-.80,.06);
  const w=mix(.300,.345,unit(d/1.4)),end=1-smooth((d-LID+.035)/.050);
  return yc+(yh-yc)*f*f+end*.050*smooth((d-.30)/1.05)**.8*(1-smooth((x-w)/.060));
 },
 sideWidth(d,y,{w,top,axles}){
  // a hollow under the shoulder that deepens over the door, a swelling round each wheel, a foot that tucks in
  const door=smooth((d-1.30)/.25)*(1-smooth((d-2.85)/.35)),e=.80+.040*smooth((d-2.5)/.8);
  return w-.012-.012*bump(y-e,.050)*(.45+.55*smooth((d-2.2)/.5))-.012*door*smooth((.75-y)/.10)-.050*smooth((.42-y)/.24)+lips(axles,d,y,top-.02,.024,.150,.01,.022);
 },
 hem:(d,open)=>Math.max(open,d<.42?mix(.325,.265,smooth(d/.30)):d>4.35?mix(.235,.340,smooth((d-4.35)/.45)):.205),floor:d=>d<.42?.315:d>4.4?.320:.190,
};
// The two posts: a skin that leaves the roof at z0, falls steeply, and lies down on the rail of the bed at z1.
const sail=(ctx,z0,z1,thick)=>{
 const {g,far,hero,close,hi,bonnet,rail,pane,dz,paint,PAINT,twin,kit}=ctx,m=far?4:hero?18:close?11:7,q=hero?6:hi?3:2,top=rail(z0)[1]+.002,foot=d=>bonnet(d,.76)[1]-.020,last=bonnet(z1,.80)[1];
 twin(()=>kit.grid(g,range(m,t=>{const d=mix(z0,z1,t),y=mix(last+.002,top,(1-t)**1.75),a=foot(d),e=pane(d,y)[0]+.007+.030*t,k=thick;
  return [...range(q,u=>{const v=mix(Math.min(a,y-.004),y-.010,u);return [pane(d,v)[0]+.007+.030*t*u,v,dz(d)];}),[e-.012,y,dz(d)],[e-k*.5,y+.004*(1-t),dz(d)],[e-k+.012,y-.002,dz(d)],[e-k,y-.014,dz(d)],[e-k-.004,Math.min(a,y-.016)-.02,dz(d)]];}),paint,PAINT));
};
export const parts=draw((ctx,kit)=>{
 const {g,hero,close,hi,far,paint,PAINT,bonnet,side,dz,line,twin,blob,prow,stern}=ctx,{C,LIGHT,LENS,CHROME,METAL,steel,grille,seal,tint}=kit;
 const satin=C(.42,.1,.35),deep=[.006,.007,.008],ink=[.012,.013,.015],chrome=[steel,CHROME],ruby=[.74,.030,.022],n=hero?20:close?14:6;
 twin(()=>{
  // the grille in a bright edge, parted by a bright bar; a pair of lamps a side, each in a square setting of the body's colour
  blob(prow,[[-.02,.519,.711],[.430,.519,.711],[.468,.527,.703]],deep,grille,.006,{n,across:4,r0:0,r1:.010,rim:!hi?null:[.0085,...chrome,.013]});
  if(hi){for(let j=0;j<(close?9:4);j++){const y=mix(.535,.695,j/(close?8:3));if(Math.abs(y-.615)>.02)line(prow,[[0,y],[.455,y]],close?.0030:.006,[.22,.23,.24],METAL,.009);}
   if(close)for(let j=0;j<11;j++)line(prow,[[.022+j*.042,.529],[.022+j*.042,.701]],.0020,[.16,.17,.18],METAL,.008);
   blob(prow,[[-.02,.600,.630],[.460,.602,.628]],...chrome,.018,{n:close?8:4,across:3,r0:0,r1:0});blob(prow,[[-.05,.592,.638],[-.04,.588,.642],[.04,.588,.642],[.05,.592,.638]],...chrome,.024,{n:4,across:2,r0:.006,r1:.006});}
  for(const x of [.592,.762]){if(hi)blob(prow,[[x-.080,.537,.697],[x+.080,.537,.697]],tint(paint,.75),PAINT,.004,{n:hero?16:close?12:6,across:3,r0:.022,r1:.022,rim:[.0060,...chrome,.010]});lamp(ctx,prow,x,.617,.067,.006);}
  // the bumper, deep and a little pointed, with a round lamp let in near each end
  blade(ctx,prow,[[-.02,.337,.495,.088],[.080,.337,.495,.087],[.220,.339,.495,.083],[.420,.343,.495,.074],[.640,.345,.495,.066],[.830,.347,.495,.056],[.930,.351,.491,.044],[1.020,.361,.483,.028],[1.080,.375,.471,.008]],...chrome);
  if(hi)blob(prow,[[.660,.398,.442],[.680,.390,.450],[.740,.390,.450],[.760,.398,.442]],deep,satin,.066,{n:6,across:2,r0:.02,r1:.02});
  if(hi)blob(prow,[[-.02,.293,.331],[.560,.293,.331],[.600,.301,.325]],deep,grille,.004,{n:6,across:2,r0:0,r1:.012});
  // the tail: a drop gate with a pressed panel, a small red lamp in the end of each flank over a plain bumper
  blade(ctx,stern,[[-.02,.385,.525,.056],[.300,.385,.525,.056],[.620,.386,.525,.054],[.810,.390,.523,.048],[.900,.398,.517,.036],[.985,.412,.500,.012]],...chrome);
  blob(stern,[[.836,.556,.690],[.846,.550,.698],[.920,.552,.698],[.965,.558,.690]],ruby,LIGHT,.012,{n:close?10:5,across:3,r0:.012,r1:.012,rim:!hi?null:[.009,...chrome,.018]});
  if(hi){line(stern,dense([[.800,.545],[.800,.870]],.10),.0070,deep,seal,.004);line(stern,dense([[0,.640],[.790,.640]],.12),.0050,tint(paint,.30),seal,.003);
   blob(stern,[[.480,.590,.615],[.490,.584,.621],[.640,.584,.621],[.650,.590,.615]],tint(paint,.55),PAINT,.004,{n:5,across:2,r0:.006,r1:.006});}
  // the window: a small light ahead of a bright post, a wide round hind corner
  daylight(ctx,[[1.800,.956],[2.090,1.268,.07],[2.420,1.292],[2.640,1.262,.18],[2.802,1.080,.10],[2.806,.972,.05],[2.450,.958],[2.150,.955]],{c:steel,m:CHROME,w:.0110,posts:[[2.020,2.075]]});
  if(far)return;
  line(bonnet,[...(hi?[[.110,0],[.115,.40],[.140,.600]]:[]),...range(close?12:4,t=>{const d=mix(.170,LID-.03,t);return [d,EDGE(d)+.012];}),[LID,.660],[LID+.004,0]],.0060,deep,seal,.004);
  if(hi)seams(ctx,[[1.640,.880],[1.590,.790],[1.570,.420],[1.590,.270],[2.750,.270],[2.790,.300],[2.804,.560],[2.784,.820],[2.764,.905]],side);
  blob(side,[[2.550,.838,.878],[2.566,.832,.886],[2.740,.834,.888],[2.756,.840,.880]],paint,PAINT,.012,{n:8,across:3,r0:.012,r1:.012});if(close)blob(side,[[2.580,.844,.858],[2.720,.846,.860]],tint(paint,.25),satin,.015,{n:5,across:2,r0:.004,r1:.004});
  if(hi)mirror(ctx,1.690,.890,1.000,.85);
 });
 windscreen(ctx,steel,CHROME);backlight(ctx,{t0:.10,t1:.90,u0:.84,u1:.86,r:.06,c:steel,m:CHROME});sail(ctx,2.780,3.760,.080);
 if(!far)g.box(0,.180,-.05,1.36,.05,2.0,ink,satin);
});
void lin;
const wheel={count:5,width:.036,lip:.027,twist:0,dish:.026,polished:true,bright:true,hub:true,taper:[1.30,.90,.86,1.16],tone:'#c9cccd',cap:'#dcdedd'};
export const camino70=name=>({shapes:{[name]:SHAPE},wheels:{[name]:wheel},features:kit=>({[name]:ctx=>parts(ctx,kit)}),
 openers:(kit,api)=>({[name]:coupeBay(kit,api,{LID,EDGE,half:.640,high:.930,lip:9,D:.050,Y:-.045,start:.110,shelf:-.050,floor:.330})})});
