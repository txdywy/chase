// Custom Police Cruiser, the original of 1969 (US, 6269), on a body of its own: a full-size four-door saloon of 1967 with a cast grille of
// flat bars between lamps that stand one over the other, a bonnet with a keel, a long low boot, a square roof with a red beacon on a
// flange and a double horn on either side of it. White, the bonnet and the boot black, black lettering and a six-pointed star on the
// doors. Nothing opens. Measured on photographs of the casting, whose tail is estimated; no scans, no marks.
import {tailor,shell,lipOver} from './road100-tailor.js?v=2';
import {mix,unit,smooth} from './road100-trim.js?v=1';
import {lin,STRIDE} from './mesh.js?v=5';
import {K} from './car.js?v=7';
import {pressed} from './roadvintage-redline.js?v=1';
import {plate,soft,house,rib,redlines,without,cast,RED} from './roadvintage-1970-kit.js?v=1';
const key='vintage-6269-us-white',F=.820,WB=3.030,Z=F+WB,L=5.240;
const cream='#e4d6bd',ink=lin('#181918'),black=lin('#202322'),lamp=lin('#af2529'),beacon=lin('#c51725'),clear=lin('#a5b8c7');
const shape={...shell,ownDoors:true,front:F,length:L,sill:.310,well:.60,clearance:.03,fairing:.08,crisp:.014,flare:[0,.5,.6],columns:20,eye:.13,sidewall:[.002,.002],
 arches:[[.452,.006,.05,.99],[.462,.004,.01,.95]],
 body:[[0,.872,.880,.940],[.05,.886,.892,.950],[.25,.906,.908,.960],[.60,.928,.926,.966],[.90,.944,.940,.968],[1.30,.960,.954,.968],[1.60,.970,.964,.967],[2.20,.974,.970,.966],[3.00,.974,.970,.966],[3.60,.968,.966,.967],[4.00,.960,.960,.966],[4.50,.942,.948,.960],[4.90,.924,.936,.950],[5.10,.914,.928,.942],[L,.896,.908,.930]],
 nose:[[.38,.130],[.48,.100],[.60,.055],[.70,.014],[.80,0],[.88,0]],tail:[[.40,.070],[.55,.035],[.70,.012],[.86,0]],sweep:[.030,.030],
 shoulder:[.070,.055],shoulderAt:d=>{const e=1-smooth(d/.30),b=smooth((d-4.9)/.30);return [.070-.026*e-.014*b,.052-.016*e-.006*b];},
 cabin:{a:1.50,b:2.00,c:3.58,d:3.93,base:.84,roof:.70,door:2.72,quarter:3.40,periodSeat:true,open:{opaqueCowl:true},solo:true},seat:2.42,trimming:[cream,'#b9a98b',true],
 // the bonnet: flat, a keel along its middle, two soft edges; the boot sinks a little between its sides
 bonnet(d,x,{yc,yh,w}){const k=1-smooth((d-1.38)/.14),b=smooth((d-4.15)/.20),u=unit((x-.60)/.28);return mix(yc+.016*k*(1-(x/.9)**2)+.014*k*smooth((.030-x)/.022)*smooth((d-.02)/.10)-.012*b*(1-smooth((x-.70)/.10)),yh,smooth(u));},
 sideWidth(d,y,{w,top,axles}){return w-.006-.014*smooth((y-.82)/.14)**1.3-.012*smooth((.60-y)/.22)-.018*smooth((.40-y)/.09)+lipOver(axles,d,y,top,.010);},
 hem:(d,o)=>Math.max(o,d<.46?mix(.420,.370,unit(d/.4)):d>4.20?mix(.345,.420,unit((d-4.20)/.8)):.310),floor:d=>d<.45||d>4.3?.40:.300};
const HEAD=1.328,FOOT=.950,X=(d,y)=>.850-.170*(y-FOOT)/(HEAD-FOOT)-.014*smooth((d-3.3)/.5),front=(x,y)=>{const t=(y-FOOT)/(HEAD-FOOT);return mix(1.500,1.975,t)+mix(.115,.060,t)*(x/.80)**2;},
 back=(x,y)=>{const t=(y-FOOT)/(HEAD-FOOT);return mix(3.985,3.625,t)-.060*(x/.80)**2;},roofY=(x,d)=>mix(1.378,1.400,smooth((d-2.0)/.4))-.018*smooth((d-3.1)/.45)+.014*(1-(x/.62)**2);
const policePack=tailor(key,{shape,wheel:{...pressed},parts:t=>{
 const {ctx,g,G,kit,close,hi,far,dz,twin,grid,range,pick,bonnet,side,prow,stern,line,rod,box,drum,paint,PAINT,C,tint,dense,LIGHT,B}=t,zinc=[lin('#a6a9a6'),C(.36,.78,.27)],bare=[cast,C(.34,.72,.30)],shut=[tint(paint,.34),C(PAINT[1],.30,PAINT[3])],plastic=C(.50,.03,.27),W0=[lin(cream),plastic],print=C(.60,.02,.20),coat=[black,C(.34,.03,.55)];
 const loft=(x,rows,c,m,e=3.4,s=1)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e})),{seg:pick(16,11,7,5),sub:s,c,m});
 without(ctx,(x,y,d,f)=>f===0&&x<.85&&d>1.68&&d<3.72&&y>.90);
 // ---- black on the bonnet and on the boot, up to the crest of the wings; a white rim stays round the cab ----
 {const v=g.v,edge=d=>B(d).w-shape.shoulderAt(d)[0]+.003,seen=new Map(),rim=(x,d)=>d<2.6?front(Math.min(x,.84),FOOT)-.034:back(Math.min(x,.84),FOOT)+.030;
  const on=o=>{const x=Math.abs(v[o]),y=v[o+1],d=v[o+2]-G.z0;return v[o+16]===0&&v[o+9]===K.COLOR&&v[o+12]>.9&&x<edge(Math.max(0,Math.min(L,d)))&&y>.858&&v[o+4]>.35&&(d<2.6?d<rim(x,d)+(x<.845?.12:-.01):d>rim(x,d)-(x<.845?.14:-.01));};
  for(let i=0;i<g.i.length;i+=3){const q=[0,1,2].map(k=>g.i[i+k]);if(!q.every(j=>on(j*STRIDE)))continue;q.forEach((j,k)=>{let n=seen.get(j);if(n===undefined){const r=v.slice(j*STRIDE,j*STRIDE+STRIDE);for(let e=0;e<3;e++)r[6+e]=coat[0][e];for(let e=0;e<4;e++)r[9+e]=coat[1][e];v.push(...r);seen.set(j,n=g.n++);}g.i[i+k]=n;});}}
 // ---- the cab: glass at both ends and in the rear doors ----
 house(t,{X,foot:FOOT,head:HEAD,front,back,panes:[[[1.845,1.000,.020],[2.672,1.000,.020],[2.672,1.306,.025],[2.120,1.306,.050]],[[2.778,1.000,.020],[3.400,1.000,.030],[3.365,1.070,.04],[3.225,1.306,.060],[2.778,1.306,.025]]],glazed:i=>i===1,
  screen:[[0,1.318],[.625,1.314,.030],[.765,.992,.045],[0,.976]],rear:[[0,1.316],[.610,1.312,.030],[.700,1.010,.045],[0,.996]],top:roofY,r:.090,glass:[clear,[K.GLASS,.08,.95,.85]],deep:.035});
 // (a dark band along the head of the screen)
 if(hi)grid(g,[1.312,1.262].map(y=>range(pick(14,9,6,3),u=>{const x=mix(-1,1,u)*mix(.640,.618,unit((y-1.262)/.05));return [x,y,dz(front(x,y)+.020)];})),ink,plastic,false);
 if(hi)rib({g,grid,range},(u,v,l)=>{const x=u*.845,y=bonnet(front(Math.abs(x),FOOT),Math.abs(x))[1];return [x,y+.002+l,dz(front(Math.abs(x),FOOT)-.014+v)];},range(pick(24,14,8,4),u=>[2*u-1,0]),.018,.016,paint,PAINT,true,3);
 if(hi)rib({g,grid,range},(u,v,l)=>{const x=u*.835,d=back(Math.abs(x),.962)+.010;return [x,bonnet(d,Math.abs(x))[1]+.002+l,dz(d+v)];},range(pick(24,14,8,4),u=>[2*u-1,0]),.016,.014,paint,PAINT,true,3);
 // ---- the roof: a beacon on a flange, a double horn on either side of it ----
 {const x=0,d=2.775,y=roofY(0,2.775),n=pick(30,20,12,7);drum([x,y,d],'y',[[.235,-.030],[.235,.006],[.222,.016],[.165,.018],[.150,.028],[.118,.030],[.116,.045],[.0005,.046]],paint,PAINT,n);
  drum([x,y+.044,d],'y',[[.110,0],[.110,.125],[.103,.170],[.086,.208],[.058,.232],[.026,.244],[.0005,.247]],beacon,[K.GLASS,.12,.91,.82],n);if(hi)drum([x,y+.044,d],'y',[[.040,0],[.040,.105],[.030,.135],[.0005,.142]],lin('#7a1018'),C(.5,.1,.2),pick(12,9,6,5));
  // (the horns are solid on the original: their ends are closed, a little domed)
  if(!far)twin(()=>{const h=roofY(.43,d)+.038,c=[paint,PAINT];drum([.430,h,d],'z',[[.0005,-.225],[.052,-.222],[.066,-.212],[.066,-.196],[.044,-.120],[.030,-.065],[.024,-.050],[.034,-.035],[.034,.035],[.024,.050],[.030,.065],[.044,.120],[.066,.196],[.066,.212],[.052,.222],[.0005,.225]],...c,pick(18,12,7,5));
   for(const q of [-.17,.17,0])box(.430,h-.045,d+q,.045,.06,.055,...c);});}
 // ---- the nose: one cast piece from wing to wing ----
 twin(()=>{const y1=x=>.826-.010*unit((x-.66)/.2),N=pick(16,10,6,3);
  grid(g,range(N,u=>{const x=.898*u;return [.555,.60,.68,.76,y1(x)].map(y=>prow(x,y,.004));}),...zinc,true);
  // Broad, satin cast faces with rolled edges. A continuous web fills the
  // valleys so the chrome highlights taper off without alternating gaps.
  if(!far){
   const rows=pick(7,6,4,3),step=.134/rows;
   grid(g,range(N,t=>{
    const x=.657*t,profile=[[.672,.005]];
    for(let i=0;i<rows;i++){
     const y=.675+i*step;
     profile.push([y,.009],[y+.18*step,.017],[y+.33*step,.019],[y+.78*step,.019],[y+.93*step,.015]);
    }
    profile.push([.811,.005]);
    return profile.map(([y,l])=>prow(x,y,l));
   }),[.43,.447,.451],C(.46,.67,.25),true);
  }
  plate(ctx,{at:(x,y,l)=>prow(x,y,.009+l),out:()=>[0,0,-1],outline:[[0,.592],[.640,.592],[.652,.660],[0,.660]],c:[.016,.018,.018],m:C(.6,.2,.2),deep:0,len:.3});
  if(hi){rib({g,grid,range},prow,[[0,.580],[.30,.580],[.668,.580],[.682,.60],[.690,.70],[.690,.812]],.011,.026,...bare,false,3);rib({g,grid,range},prow,[[0,.668],[.30,.668],[.650,.668]],.006,.022,...bare,false,3);}
  // the lamps, one over the other in a deep square pocket
  for(const y of [.752,.632]){const q=prow(.795,y,0)[2]-dz(0);drum([.795,y,q],'z',!hi?[[.058,.02],[.058,-.022],[.0005,-.028]]:[[.066,.02],[.066,-.018],[.059,-.030],[.050,-.030],[.046,-.012],[.030,-.024],[.0005,-.029]],...bare,pick(24,16,10,6));}
  // the lip of the bonnet hangs over the grille: thickest in the middle
  const k=x=>1-.55*unit(x/.88)**1.5,lip=(x,a)=>{const y0=bonnet(.012,x)[1];return prow(x,mix(y0-.004,y0-.012-.075*k(x),a),.014+.016*Math.sin(Math.PI*a));};
  grid(g,range(pick(14,9,5,3),u=>range(pick(5,4,2,1),a=>lip(.885*u,a))),...coat,false);
  grid(g,[[.0,.030],[.022,.018]].map(([x,l])=>range(pick(5,4,2,1),a=>{const p=lip(x,a);return [p[0],p[1],p[2]-l*.55*(1-.4*a)];})),...coat,false);
  // the bumper: a slab with a block for a number, its ends folded back along the wings in a wedge
  const E=[[.566,.006],[.560,.060],[.545,.078],[.470,.074],[.420,.052],[.398,.010]];
  const M=pick(20,13,7,4);grid(g,range(M,u=>{const s=u,x=.955*s,c=smooth((s-.90)/.10);return E.map(([y,l],i)=>{const a=prow(Math.min(x,.93),y,l*(1-.35*c)+(x<.165&&i>0&&i<5?.014:0));return [x,y+.006*c,a[2]+.05*c*c];});}),...zinc,false);
  grid(g,range(pick(6,4,2,1),u=>{const d=mix(.070,.235,u);return [.570,.560,.500,.440,.402].map((y,i)=>{const p=side(d,Math.max(y,.44),.012*(i&&i<4?1:.1));return [p[0],mix(y,mix(.430,.395,i/4),unit((u-.45)/.55)*(i<4?.96:0)),p[2]-.045*(1-u)*(1-Math.abs(i-2)/3)];});}),...zinc,false);});
 // ---- the tail (estimated): a wide shallow panel between the ends of the wings, a lamp at either end, the cast bumper ----
 twin(()=>{const SP=(x,y,l)=>stern(x,y,l);
  if(hi)rib({g,grid,range},SP,[[0,.852],[.45,.852],[.868,.850],[.880,.84],[.880,.688],[.868,.678],[.45,.676],[0,.676]],.008,.012,...bare,false,3);
  plate(ctx,{at:(x,y,l)=>SP(x,y,.005+l),out:()=>[0,0,1],outline:soft([[.600,.690],[.868,.690],[.868,.840],[.600,.840]],.012,hi?2:0),c:lamp,m:LIGHT,deep:0,len:.2});
  if(hi)for(let j=1;j<5;j++)grid(g,[.700,.830].map(y=>[-1,0,1].map(k=>SP(.600+j*.0536+k*.005,y,k?.005:.013))),...bare,false);
  const E=[[.635,.004],[.628,.050],[.610,.066],[.520,.062],[.460,.044],[.436,.006]],M=pick(18,12,6,4);grid(g,range(M,u=>{const x=.945*u,c=smooth((u-.90)/.10);return E.map(([y,l])=>{const a=SP(Math.min(x,.925),y,l*(1-.3*c));return [x,y,a[2]-.045*c*c];});}),...zinc,true);
  grid(g,range(pick(6,4,2,1),u=>{const d=mix(5.190,5.055,u);return [.640,.630,.560,.480,.432].map((y,i)=>{const p=side(d,y,.012*(i&&i<4?1:.1));return [p[0],mix(y,mix(.47,.425,i/4),unit((u-.5)/.5)*(i<4?.94:0)),p[2]+.040*(1-u)*(1-Math.abs(i-2)/3)];});}),...zinc,true);});
 // ---- the boot's gap, the gaps of the doors, the gap behind the bonnet ----
 if(hi){const L1=[tint(black,.25),coat[1]];twin(()=>{line(bonnet,dense([[4.230,0],[4.230,.800],[4.260,.835],[5.200,.800]],.14),.0055,...L1,.003);line(bonnet,dense([[1.395,0],[1.400,.50],[1.430,.820]],.12),.0055,...L1,.003);
  for(const pts of [[[1.610,.925],[1.606,.70],[1.612,.345]],[[2.722,.930],[2.722,.66],[2.726,.345]],[[3.600,.925],[3.604,.845]]])line(side,pts,.0050,...shut,.003);});}
 // ---- underneath ----
 box(0,.298,2.34,1.52,.036,2.00,...zinc);box(0,.380,.36,1.50,.05,.44,...zinc);box(0,.420,4.66,1.50,.05,.66,...zinc);for(const [d,r] of [[F,G.rF],[Z,G.rR]])rod([[-.74,r,d],[.74,r,d]],.028,...zinc,pick(10,8,5,4));
 if(hi){rod([[0,.275,1.35],[0,.290,Z-.20]],.026,...zinc,7);drum([0,.345,Z],'z',[[.0005,-.16],[.06,-.14],[.110,-.05],[.115,.03],[.08,.10],[.0005,.12]],...zinc,pick(16,12,8,6));twin(()=>{rod([[.14,.275,1.20],[.16,.270,2.0],[.24,.275,2.5],[.26,.285,3.2]],.024,...zinc,6);rod([[.48,.33,Z-.55],[.48,.32,Z],[.48,.36,Z+.55]],.030,...zinc,6);});}
 // ---- black printing on the doors ----
 const e=(cx,cy,a,b,t0,t1,n)=>range(n,q=>{const s=mix(t0,t1,q)*Math.PI;return [cx+a*Math.cos(s),cy+b*Math.sin(s)];}),n=pick(18,12,7,5),H=.165,w=.052;
 const GLYPH={P:[[[-w,-H],[-w,H],[-.005,H],...e(-.005,H-.085,w+.005,.085,.5,-.5,n),[-w,H-.170]]],O:[e(0,0,w+.006,H,.5,2.5,n*2)],L:[[[-w,H],[-w,-H],[w,-H]]],I:[[[0,-H],[0,H]]],C:[e(.004,0,w+.006,H,.22,1.78,n*2)],E:[[[w,H],[-w,H],[-w,-H],[w,-H]],[[-w,0],[w*.72,0]]]},PEN=.0165;
 for(const s of [-1,1]){const at=(u,v,l)=>{const p=side(2.155-s*u,.668+v,l);return [s*p[0],p[1],p[2]];};
  // (each stroke: a ribbon with square ends, mitred at its corners)
  const stroke=(pts,cx)=>{const P=pts.flatMap((p,i)=>{const q=pts[i+1];if(!q)return [p];const m=Math.max(1,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/(close?.06:.2)));return range(m,k=>[mix(p[0],q[0],k),mix(p[1],q[1],k)]).slice(0,-1);});
   grid(g,P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],n1=i?[p[1]-a[1],a[0]-p[0]]:[b[1]-p[1],p[0]-b[0]],n2=i<P.length-1?[b[1]-p[1],p[0]-b[0]]:n1,l1=Math.hypot(...n1)||1,l2=Math.hypot(...n2)||1,x=n1[0]/l1+n2[0]/l2,y=n1[1]/l1+n2[1]/l2,l=Math.hypot(x,y)||1,k=Math.min(1.5,2/l);return [-1,1].map(o=>at(cx+p[0]+x/l*PEN*k*o,p[1]+y/l*PEN*k*o,.006));}),ink,print,s<0);};
  const word='POLICE',adv={P:.150,O:.160,L:.135,I:.095,C:.150,E:.140},all=[...word].reduce((a,c)=>a+adv[c],0);let u=-all/2;for(const c of word){u+=adv[c]/2;for(const pts of GLYPH[c])stroke(pts,u);u+=adv[c]/2;}
  const q=(r,a)=>[r*Math.cos(a),r*Math.sin(a)],bd=(u,v,l)=>{const p=side(3.090-s*u,.675+v,l);return [s*p[0],p[1],p[2]];},o=()=>[s,0,0],star=range(12,k=>q(Math.round(k*12)%2?.078:.142,Math.PI/2+k*2*Math.PI)).slice(0,-1);
  plate(ctx,{at:(a,b,l)=>bd(a,b,.005+l),out:o,outline:star,c:ink,m:print,deep:0,len:.2});
  if(hi){for(let k=0;k<6;k++){const [cx,cy]=q(.146,Math.PI/2+k*Math.PI/3);plate(ctx,{at:(a,b,l)=>bd(a+cx,b+cy,.006+l),out:o,outline:range(pick(9,7,5,5),r=>q(.0155,r*2*Math.PI)).slice(0,-1),c:ink,m:print,deep:0,len:.2});}
   const arc=(r,w1,a,b,l)=>grid(g,range(pick(18,12,8,6),k=>[r-w1,r+w1].map(x=>bd(...q(x,mix(a,b,k)),l))),paint,print,s>0);arc(.050,.0045,.15*Math.PI,.85*Math.PI,.0085);arc(.052,.0040,1.15*Math.PI,1.85*Math.PI,.0085);
   if(close){for(const [a,b,c,d] of [[-.012,-.030,.005,.040],[.012,-.030,.005,.040],[0,.018,.022,.005],[0,-.032,.026,.005]])grid(g,[[a-c,b-d*.5],[a+c,b-d*.5]].map(([x,y])=>[y,y+d].map(h=>bd(x,h,.0085))),paint,print,s>0);}}}
 // ---- one piece of cream plastic inside ----
 const T=[lin(cream),C(.51,.04,0)];box(0,.46,2.45,1.18,.04,1.70,...W0);box(0,.945,1.80,1.52,.09,.16,...W0);box(0,.935,3.76,1.50,.04,.26,...W0);
 grid(g,range(pick(8,5,3,2),u=>{const q=2*u-1;return [[q*.79,.962,dz(1.535+.115*q*q)],[q*.79,.985,dz(1.72)],[q*.79,.990,dz(1.84)],[q*.79,.92,dz(1.86)]];}),...W0,true);
 twin(()=>{grid(g,range(pick(6,4,2,1),u=>{const d=mix(1.74,3.80,u);return [[.815,.965,dz(d)],[.805,.84,dz(d)]];}),...W0);
  loft(.37,[[2.10,.54,.440,.56],[2.22,.62,.430,.590],[2.50,.62,.430,.595],[2.56,.56,.45,.57]],...T,3.2,hi?2:1);loft(.37,[[2.46,.54,.58,1.02],[2.56,.62,.54,1.115],[2.66,.60,.54,1.115],[2.72,.52,.60,1.04]],...T,3.2,hi?2:1);
  loft(.295,[[2.98,.50,.44,.60],[3.10,.56,.44,.64],[3.40,.56,.44,.64]],...T,3.2);loft(.295,[[3.36,.50,.58,1.00],[3.46,.56,.54,1.08],[3.58,.54,.54,1.06]],...T,3.2);});
 {const x=-.37,y=1.010,d=1.98,a=g.n,R=.155;if(!far){rod([[x,.94,1.80],[x,y,d]],.018,...W0,6);g.tube(range(pick(26,18,12,8),u=>[x+R*Math.cos(u*2*Math.PI),y+R*.88*Math.sin(u*2*Math.PI),dz(d-.34*R*Math.sin(u*2*Math.PI))]),.014,.014,{sides:pick(7,5,4,3),c:W0[0],m:W0[1]});
  for(const q of [0,Math.PI,1.5*Math.PI])rod([[x,y,d],[x+R*Math.cos(q),y+R*.88*Math.sin(q),d-.34*R*Math.sin(q)]],.012,...W0,4);for(let i=a;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}}}
 redlines(ctx,kit,[1.0,1.08],RED);
}});
export const pack={...policePack,openers:()=>({})};
