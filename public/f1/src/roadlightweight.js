// Jaguar's Lightweight E-Type of 1963 on a body of its own: a third of its length a bonnet with a barrel of a wing at each side, lamps under glass, a small
// oval mouth at the tip, a short upright cabin under a hard top whose sail runs down on to high hips, a tail that narrows and lifts. Drawn from the measured
// lines of the garage's own E-Type and from photographs of the casting; no scans, no third-party meshes, no badges.
import {dress,shell,fit,flank,mix,unit,smooth,bump,HOLE} from './roadmid.js?v=1';
import {settle,rowsTo} from './roadmodern.js?v=1';

const WHITE=[.92,.94,.97];
export const LWE={L:4.400,front:.860,wb:2.438};
const roll=flank({c:d=>mix(.560,.600,smooth((d-1)/2.4)),soft:()=>1.10,roll:.070,tuck:.050,add:(d,y)=>.012*bump(y-.565,.012)*smooth((d-.5)/.4)*(1-smooth((d-3.6)/.4))+.026*smooth((.330-y)/.03)*smooth((d-1.25)/.08)*(1-smooth((d-2.86)/.08)),lip:.018});
const belly=d=>d<.50?mix(.352,.225,smooth(d/.48)):d>3.58?mix(.225,.430,smooth((d-3.58)/.62)):.225;
export const lweShape=fit(settle({...shell,front:LWE.front,length:LWE.L,rhd:true,sill:.225,fairing:.140,crisp:.010,columns:17,fan:32,well:.52,
 shoulderAt(d){const f=smooth(d/.60),b=smooth((4.40-d)/.70),k=Math.min(f,b);return [.085+.115*k,.080+.105*k];},arches:[[.344,.010,0,1],[.356,.010,0,1]],
 body:[[0,.560,.545,.560],[.05,.600,.588,.612],[.14,.652,.650,.676],[.30,.716,.724,.746],[.55,.780,.792,.806],[.860,.830,.832,.834],[1.20,.866,.842,.836],[1.55,.888,.844,.830],[1.90,.898,.846,.824],[2.40,.900,.852,.822],[2.80,.902,.872,.832],[3.05,.902,.894,.842],[3.298,.896,.904,.846],[3.52,.880,.888,.834],[3.75,.852,.846,.800],[3.98,.808,.792,.742],[4.18,.760,.742,.668],[4.31,.722,.704,.602],[4.400,.694,.674,.540]],
 nose:[[.300,.200],[.345,.100],[.400,.030],[.455,.004],[.505,0],[.535,.012],[.565,.044]],tail:[[.400,.150],[.460,.068],[.520,.018],[.580,0],[.630,.004],[.670,.024],[.712,.060]],sweep:[.250,.230],
 roof:[[2.000,.972],[2.080,1.054],[2.160,1.120],[2.250,1.168],[2.370,1.194],[2.550,1.206],[2.720,1.202],[2.850,1.184],[2.950,1.146],[3.050,1.080],[3.150,1.000],[3.220,.948]],
 cabin:{a:1.925,b:2.235,c:2.860,d:3.290,base:.655,roof:.500,door:2.820,quarter:2.960,waist:true,own:true,crown:.040,round:.120,pull:[.230,.060,0,-.140],blend:.22,margin:[.940,.800],rearTaper:[1,.860],trim:.014,header:.040,frit:1.020,
  outline:[[2.130,.880,.892],[2.190,.880,.982],[2.260,.880,1.054],[2.350,.881,1.096],[2.520,.882,1.114],[2.680,.884,1.112],[2.790,.888,1.090],[2.860,.894,1.040],[2.905,.904,.970],[2.925,.918,.932]]},
 seat:2.560,dash:[.80,.13],trimming:['#6c4830','#362c22',true],cuts:rowsTo(.700,[7,9]),
 bonnet(d,x,{yc,yh,t}){const on=smooth((d-.18)/.50)*(1-smooth((d-1.80)/.14));return mix(yc,yh,smooth((t-.24)/.74))+on*(.040*(1-smooth((x-.105)/.105))-.012*bump(x-.290,.090)+.008*bump(x-.53,.10));},
 sideWidth:(d,y,q)=>roll(d,y,q),hem:(d,o)=>Math.max(o,belly(d)),floor:d=>belly(d)-.004,
}),[.313,.325])(LWE.wb);
export const lwe=dress(t=>{
 const {ctx,kit,hi,close,far,prow,stern,side,line,twin,joint,under,bonnet,chrome,silver,paint,PAINT,shut,drum,lay,black,ruby,LENS,LIGHT,satin,gloss,g,rod,dz,range,oval}=t,L=LWE.L,own=[paint,PAINT],brass=[t.lin('#c49b47'),kit.METAL],soft=t.tint(paint,.45),W=(u,v,l)=>t.wing(u,v,l);
 // ---- the mouth: an oval with a rolled lip, one bar across it and a round boss; amber lamps under the covers ----
 twin(()=>{t.blob(prow,[[-.02,.384,.520],[.200,.388,.516],[.300,.408,.500],[.352,.436,.470]],HOLE,kit.grille,.004,{n:t.pick(18,12,10,4),across:4,r0:0,r1:.060,rim:!hi?null:[.016,...own,.014]});
  if(!far)line(prow,[[0,.450],[.200,.450],[.345,.452]],.0120,...silver,.016);
  if(hi)line(prow,[[0,.350],[.250,.360],[.430,.396],[.560,.440]],.0055,shut,PAINT,.004);
  if(!far)lay(prow,[[.560,.448],[.700,.462]],[[.560,.476],[.700,.492]],[.90,.36,.05],LENS,.010,{n:5,across:2,rim:hi?[.0060,...own]:null});});
 t.disc(prow,0,.450,.020,!hi?[[.036,.0005,.004,...brass]]:[[.040,.030,.002,...silver],[.030,.0005,.006,...brass]]);
 // ---- lamps at the bottom of long oval wells, a clear cover flush with the wing, a bright ring ----
 {const n=t.pick(34,22,16,7),at=(q,u,l)=>{const a=u*2*Math.PI;return W(.215+.165*q*Math.sin(a),.520+.098*q*Math.cos(a),l);};
  twin(()=>{t.grid(g,range(n,u=>[1,.72,.36,.0005].map(q=>at(q,u,.004+.010*(1-q*q)))),[.20,.21,.22],LENS,true);if(hi)g.tube(range(n,u=>at(1.02,u,.004)),.0085,.0085,{sides:close?6:4,c:own[0],m:own[1],up:[0,1,0]});
   if(!far){const ring=(r0,r1,l,c,m)=>t.grid(g,range(n,u=>[r0,r1].map(q=>{const a=u*2*Math.PI;return W(.215+1.25*q*Math.sin(a),.525+.94*q*Math.cos(a),l);})),c,m,true);if(hi){ring(.058,.072,.017,...chrome);ring(.022,.059,.019,[.72,.74,.77],LENS);}ring(.0005,hi?.024:.066,.022,WHITE,LENS);}});}
 // ---- the lid: nostrils either side of the bulge, louvres, the cut round it ----
 twin(()=>{lay(bonnet,[[.440,.170],[.560,.140]],[[.450,.265],[.640,.230]],HOLE,satin,.004,{n:5,across:4,rim:hi?[.0080,...own]:null});
  if(hi)for(let j=0;j<(close?12:5);j++){const d=1.000+j*(close?.056:.130);line(bonnet,[[d,.235],[d+.010,.400]],close?.0130:.020,...black,.004);}
  if(!far)joint(bonnet,[[1.850,0],[1.850,.330],[1.840,.660]],.0050);});
 // ---- the side: the cut of the bonnet, a plated strap, a door, a handle, the sill ----
 joint(side,[[1.835,.830],[1.840,.700],[1.850,.340]],.0050);joint(side,[[2.030,.846],[2.010,.700],[2.030,.420],[2.080,.340]],.0050);joint(side,[[2.880,.880],[2.890,.700],[2.870,.480],[2.800,.340]],.0050);joint(side,[[1.300,.334],[2.080,.334],[2.800,.334]],.0046);
 if(hi)twin(()=>{line(side,[[1.395,.370],[1.405,.470],[1.425,.600]],.034,...silver,.010);oval(side,1.410,.500,.030,.030,0,.018,[[1,.0005,.006,...brass]]);});
 if(hi)twin(()=>t.blob(side,[[2.690,.742,.760],[2.704,.738,.766],[2.810,.742,.768],[2.824,.748,.762]],...chrome,.014,{n:8,across:3,r0:.009,r1:.009}));
 // ---- glass and the hard top: a bright line at its foot, an air scoop at the end of the roof ----
 t.paneEdge(.0110,black,.005);if(hi)twin(()=>line((d,y,l)=>{const p=t.pane(d,y);return [p[0]+l,p[1],p[2]];},[[2.930,.900],[3.040,.905],[3.160,.905]],.0090,...own,.006));
 if(hi){const at=(d,x,h)=>{const c=ctx.S.cabin,p=t.screen(1,(d-c.b)/(c.c-c.b),Math.abs(x));return [Math.sign(x||1)*p[0],p[1]+h,p[2]];};
  t.grid(g,[[2.480,.004],[2.600,.022],[2.720,.034],[2.850,.044]].map(([d,h])=>range(close?12:6,u=>{const x=2*u-1;return at(d,.52*x,.002+h*(1-smooth((Math.abs(x)-.80)/.20)));})),...own);
  t.grid(g,range(close?12:6,u=>{const x=2*u-1;return [at(2.852,.52*x,.002+.044*(1-smooth((Math.abs(x)-.80)/.20))),at(2.846,.52*x,.002)];}),HOLE,satin,true);}
 // ---- the deck: two scoops side by side on the lid of the boot, the filler, the cut ----
 if(hi){for(const s of [-1,1]){const at=(d,x,h)=>bonnet(d,s*x,h);t.grid(g,[[3.420,.026],[3.520,.024],[3.620,.004]].map(([d,h])=>range(6,u=>at(d,mix(.040,.270,u),.002+h*(1-smooth((Math.abs(2*u-1)-.70)/.30))))),...own,s>0);t.grid(g,range(6,u=>[at(3.418,mix(.040,.270,u),.002),at(3.419,mix(.040,.270,u),.002+.026*(1-smooth((Math.abs(2*u-1)-.70)/.30)))]),HOLE,satin,s>0);}
  joint(bonnet,[[3.400,0],[3.400,.350],[3.500,.420],[3.950,.400],[4.200,.330]],.0046);if(hi)oval(bonnet,3.480,.560,.044,.044,0,.004,[[1,.78,.004,...silver],[.78,.0005,.008,...own]]);}
 // ---- the tail: a hollow for the plate, long lamps in bright rims, a rolled edge from hip to hip, two pipes under the middle ----
 lay(stern,[[-.250,.540],[.250,.540]],[[-.270,.664],[.270,.664]],[.030,.031,.034],satin,.004,{n:7,across:4,rim:hi?[.0110,...own]:null});
 twin(()=>{t.blob(stern,[[.330,.575,.640],[.350,.566,.652],[.520,.574,.650],[.580,.590,.636]],ruby,LIGHT,.012,{n:t.pick(12,8,6,3),across:3,r0:.020,r1:.026,rim:!hi?null:[.0090,...chrome,.014]});if(hi)lay(stern,[[.480,.588],[.560,.598]],[[.480,.640],[.560,.632]],[.92,.44,.06],LENS,.022,{n:4,across:2});
  if(hi){t.grid(g,range(t.pick(18,11,5,2),u=>{const x=mix(0,1.080,u),k=smooth((1.10-x)/.16);return [[.500,.002],[.492,.020],[.474,.026],[.456,.018],[.450,.002]].map(([y,l],i)=>stern(x,y+.012*u,i&&i<4?l*k:l));}),...own,true);line(stern,[[0,.505],[.600,.510],[1.000,.522]],.0060,...brass,.006);
   }if(!far){rod([[.075,.300,3.300],[.075,.320,3.900],[.075,.392,4.180],[.075,.398,4.380]],.030,...chrome,close?12:hi?7:5);if(hi)drum([.075,.398,4.380],'z',[[.030,-.01],[.024,.003],[.0005,-.03]],...black,close?14:8);}});
 if(hi)twin(()=>line(prow,[[.380,.452],[.620,.500],[.800,.520]],.0120,...own,.010));
 if(far)return;t.cowl(.016);under([],3.5);t.wipe();void gloss;void soft;void dz;void unit;
});
