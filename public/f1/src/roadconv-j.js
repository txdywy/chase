// Convention cars, set j: artwork and trim, from photographs of each car. Words and emblems are this game's own; places on the
// cars were read off the enlarged photographs, in metres from the nose.
import {STRIDE,lin} from './mesh.js?v=5';
import {pack as p36} from './road11g.js?v=3';
import {pack as pD} from './road06f.js?v=3';
import {pack as p47} from './road100-fine-13.js?v=3';
import {pack as p37} from './road10k.js?v=2';
import {pack as pV} from './road11f.js?v=2';
import {pack as p40,FORM04D as F40} from './road04d.js?v=3';
import {studio,redline,several} from './roadconv-kit.js?v=2';
import {clubTools} from './roadclub.js?v=5';
import {bare,rims,steelies,wall} from './roadhouse.js?v=2';
import {arcs} from './roadrlc-kit.js?v=2';
import {alike,recoat,sift} from './road100-fine.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const W='#f3f1ea',K='#101114',SERIF="Georgia,'Times New Roman',serif",SCRIPT="'Brush Script MT','Segoe Script','Snell Roundhand',cursive",WIDE="'Arial Black',Arial,Helvetica,sans-serif",UP=-Math.PI/2;
const inside=(p,a,b,c,e,f,h)=>p.every(([x,y,d])=>x>=a&&x<=b&&y>=c&&y<=e&&d>=f&&d<=h);

// ---- drawing ----
const start=(t,o)=>{
 const s=studio(t,o),{c,M,trace,curve,cut}=s;
 const form=(col,pts,line,w)=>trace(curve(pts,true),{fill:col,line,w}),stroke=(col,w,pts)=>trace(curve(pts),{line:col,w});
 const oval=(col,x,y,a,b=a,line,w)=>trace((m,l)=>{for(let i=0;i<=40;i++){const q=i/20*Math.PI;(i?l:m)(x+a*Math.cos(q),y+b*Math.sin(q));}},{fill:col,line,w});
 const rect=(col,a,b,d,e)=>s.fill(col,[a,b],[d,b],[d,e],[a,e]);
 // letters made to fill a width, whatever face the device has
 const fit=(text,x,y,size,width,col,edge,w,q={})=>{c.save();c.font=(q.slant?'italic ':'')+(q.font||'900')+' '+size*M*1.38+'px '+(q.face||'Arial, Helvetica, sans-serif');const k=width*M/c.measureText(text).width;c.restore();cut(text,x,y,size,col,edge,w,{...q,squash:k});};
 // a small sticker: a plate with a word on it
 const label=(x,y,w,h,col,text,ink,edge)=>{if(edge)rect(edge,x-w/2-.006,y-h/2-.006,x+w/2+.006,y+h/2+.006);rect(col,x-w/2,y-h/2,x+w/2,y+h/2);fit(text,x,y,h*.52,w*.86,ink);};
 return {...s,form,stroke,oval,rect,fit,label,dir:()=>t.flipped()?-1:1};
};
// Hot-rod flames laid down as one sheet: tongues are ribbons [[points], width] that belly and run out, drops are the round-headed gaps
// between them, open to the paint. fill may be thin (a shadow in the paint); edge: a line round it all.
const ribbon=(pts,w,head)=>{
 const n=pts.length,P=i=>pts[Math.max(0,Math.min(n-1,i))],at=u=>{const s=Math.min(n-1.0001,u*(n-1)),i=Math.floor(s),f=s-i,[p,q,r,z]=[P(i-1),P(i),P(i+1),P(i+2)];return [0,1].map(k=>.5*(2*q[k]+(r[k]-p[k])*f+(2*p[k]-5*q[k]+4*r[k]-z[k])*f*f+(3*q[k]-p[k]-3*r[k]+z[k])*f**3));};
 const L=[],R=[],N=30,len=pts.slice(1).reduce((s,p,i)=>s+Math.hypot(p[0]-pts[i][0],p[1]-pts[i][1]),0),cap=w/2/len;
 for(let i=0;i<=N;i++){const u=(i/N)**(head?2.1:1),[x,y]=at(u),[a,b]=at(Math.max(0,u-.01)),[d,e]=at(Math.min(1,u+.01)),l=Math.hypot(d-a,e-b)||1;
  const g=w/2*(head?(u<cap?Math.sqrt(Math.max(0,1-(1-u/cap)**2)):(1-(u-cap)/(1-cap))**1.15*(1-.30*Math.sin(Math.PI*(u-cap)/(1-cap)))):(1-u)**.95*(1+.45*Math.sin(Math.PI*Math.min(1,u/.80))**2));L.push([x-(e-b)/l*g,y+(d-a)/l*g]);R.push([x+(e-b)/l*g,y-(d-a)/l*g]);}
 return [...L,...R.reverse()];
};
const flames=(s,{sheets=[],tongues=[],drops=[]},{fill,edge,w=.012,rim=w,under})=>{
 const {c,X,Y,M}=s,wind=p=>p.reduce((a,[x,y],i)=>{const [u,v]=p[(i+1)%p.length];return a+x*v-u*y;},0)<0?[...p].reverse():p,path=l=>{c.beginPath();for(const p of l){p.forEach(([x,y],i)=>i?c.lineTo(X(x),Y(y)):c.moveTo(X(x),Y(y)));c.closePath();}};
 const L=tongues.map(([p,w])=>wind(ribbon(p,w))),S=[...sheets.map(wind),...L],D=drops.map(([p,w])=>wind(ribbon(p,w,true))),out=l=>{c.save();c.globalCompositeOperation='destination-out';path(l);c.fillStyle='#000';c.fill();c.restore();},line=(l,w)=>{path(l);c.strokeStyle=edge;c.lineWidth=w*2*M;c.lineJoin='round';c.stroke();};
 const back=l=>{out(l);if(under){c.save();path(l);c.clip();under();c.restore();}};
 c.save();if(edge)line(L,w);back(S);path(S);c.fillStyle=fill;c.fill();
 path(S);c.clip();if(edge)line(D,rim);back(D);c.restore();
};
// wheels drawn one level lighter than the car they carry; all: at every level, not only on the track
const lighter=(f,all)=>(ctx,kit,t)=>f(ctx.close&&!all?ctx:{...ctx,hero:false,close:ctx.hero,hi:ctx.close},kit,t);
// A lid that is remembered as a run of vertices is hung by its own car's hinge before any are left out or added.
const hung=(p,car)=>ctx=>{if(ctx.hero)p.openers()[car](ctx);ctx.frame=[0,0];};
// pixels of an enlarged photograph -> metres: [pixel, distance] of two places along the car, [pixel, height] of two up it
const plot=([a,b],[c,d],[e,f],[g,h])=>(x,y)=>[b+(x-a)*(d-b)/(c-a),f+(y-e)*(h-f)/(g-e)],run=(P,s)=>s.split(' ').map(q=>P(...q.split(',').map(Number)));

// ---- the coupe of 1932: deep purple, an oval on the door in fine scrolls ----
const engine32=(ctx,kit)=>{const {g,dz,hero,close,hi,far,paint,PAINT,twin}=ctx,{CHROME,METAL,steel}=kit,{box,drum}=clubTools(kit).shop(ctx);
 // (a low hat with a scooped front over the blower)
 const F=(rows,e,c=steel,m=CHROME,x=0,n=1)=>g.loft(rows.map(([d,w,b,t])=>({x,z:dz(d),w,bot:b,top:t,e})),{seg:Math.round((far?5:hero?26:close?16:hi?14:5)*n),sub:1,c,m});
 F([[.430,.150,.955,1.030],[.448,.205,.930,1.052],[.640,.225,.925,1.072],[.980,.215,.925,1.060],[1.040,.160,.940,1.020]],3.6);
 if(hi)F([[.4290,.140,.965,1.022],[.4286,.004,.990,.994]],3.4,[.010,.011,.013],kit.grille);
 if(hi)for(let j=0;j<(close?5:3);j++)box(-.110+j*(close?.055:.110),1.068,.800,.016,.018,.330,steel,CHROME);
 twin(()=>{
  // a rail in the colour of the body from the cowl to the shell, the bright side of the block, one fat pipe under it that tapers to the door
  F([[.395,.022,.610,.672],[1.150,.026,.606,.676]],6,paint,PAINT,.300,.6);
  if(hi)F([[.470,.016,.420,.560],[.490,.030,.395,.606],[1.080,.030,.395,.606],[1.100,.016,.420,.580]],7,[.66,.665,.67],METAL,.345,.6);
  if(close)for(let j=0;j<4;j++)drum([.372,.505,.580+j*.135],'x',[[.044,-.004],[.040,.010],[.026,.014],[.0005,.014]],steel,CHROME,hero?16:10);
  F([[.655,.030,.225,.330],[.672,.060,.196,.352],[.720,.078,.178,.366],[.860,.080,.180,.364],[1.150,.066,.206,.344],[1.440,.046,.232,.318],[1.462,.030,.246,.304]],2.6,steel,CHROME,.490);
  if(hi)F([[.740,.006,.236,.300],[.760,.012,.226,.310],[.980,.012,.240,.302],[1.000,.006,.250,.292]],2.4,[.05,.05,.055],METAL,.562,.6);
 });
};
const ford32={shape:{trimming:['#1c1c20','#2b2b30']},wheel:{front:{count:10,width:.0110,lip:.018,twist:0,caliper:'#33363a',dish:.012,polished:true,bright:true,hub:true,taper:[1.2,1.0,1.0,1.3],cap:'#c3beb0'}},after:engine32,
 drop:(p,c,{C})=>alike(c.slice(3),C(.18,.92,.35))||inside(p,-1,.33,1.040,1.25,.55,1.10)||inside(p,.0,.115,.940,1.07,.660,1.02)||inside(p,.44,.75,.18,.36,.88,1.64)||inside(p,.19,.54,.50,.78,.240,.470)&&p.every(([x])=>x>.262),
 art(t){const s=start(t,{front:.300,wb:2.692,half:2.0,y:.80}),{flank,rear,oval,stroke,fit,cut,rect,trace,c}=s,L='#a795ad';
  flank(()=>{
   const X=1.850,Y=.725;
   // scrolls over and under the oval: mirrored pairs that curl in at their ends
   for(const v of [1,-1])for(const u of [1,-1]){const q=l=>l.map(([a,b])=>[X+u*a,Y+v*b]);
    stroke(L,.0062,q([[.012,.150],[.085,.172],[.170,.160],[.232,.128],[.262,.150],[.244,.176],[.218,.166]]));
    stroke(L,.0052,q([[.020,.186],[.080,.212],[.140,.206],[.160,.184],[.140,.172],[.124,.186]]));
    stroke(L,.0048,q([[.000,.150],[.016,.182],[.052,.232],[.030,.250],[.012,.232]]));
    stroke(L,.0045,q([[.170,.160],[.200,.196],[.182,.222],[.150,.226]]));}
   oval('#0c0a0e',X,Y,.292,.120);oval(W,X,Y,.283,.111);
   c.save();trace((m,l)=>{for(let i=0;i<=40;i++){const q=i/20*Math.PI;(i?l:m)(X+.283*Math.cos(q),Y+.111*Math.sin(q));}},{});c.clip();oval('#cf1f22',X+.115*s.dir(),Y-.004,.165,.098);c.restore();
   fit('SPEED',X-.110*s.dir(),Y,.088,.270,K,null,0,{slant:1});fit('32',X+.130*s.dir(),Y,.100,.120,W,null,0,{slant:1});
   for(const [x,y,w,a] of [[1.345,.665,.105,'CAMS'],[1.345,.520,.105,'IGNITION'],[2.480,.660,.105,'OIL']]){rect(L,x-w/2,y+.030,x+w/2,y+.038);rect(L,x-w/2,y-.038,x+w/2,y-.030);fit(a,x,y,.036,w,L);}
  });
  rear(()=>{rect('#17171a',-.134,.738,.134,.862);cut('CLUB',0,.834,.026,'#dcd9d0');cut('32 38',0,.778,.066,'#dcd9d0');});
 }};

// ---- the coupe of 1941: red over plate, the roof in the colour of the body, a tall injector, dripping letters ----
const WHITE41=[.86,.85,.82];
const willys={shape:{trimming:['#1b1b1e','#303035'],cabin:{paint:undefined}},
 wheel:{count:5,width:.0400,lip:.040,twist:0,caliper:undefined,dish:.050,polished:false,unpolished:true,hub:true,taper:[1.10,.95,.95,1.25],tone:'#8d9094',cap:'#5d6064',front:{count:5,width:.0300,lip:.022,twist:0,dish:.014,polished:true,hub:true,taper:[.72,.90,1.15,1.6],tone:'#d9dcdf',cap:'#9a9da1'}},
 drop:(p,c)=>p.every(([x,y,d])=>x<.36&&y>1.325&&d>.70&&d<1.20),
 after:(ctx,kit)=>{const {g,G,dz,hero,close,hi,far,paint,PAINT,twin}=ctx,{CHROME,steel,C}=kit,{box,drum}=clubTools(kit).shop(ctx);
  recoat(ctx,0,(p,c)=>alike(c,WHITE41),paint,PAINT);
  // the injector: a ribbed case on the blower, four round mouths a side, a lid with grooves along it
  const F=(rows,e)=>g.loft(rows.map(([d,w,b,t])=>({x:0,z:dz(d),w,bot:b,top:t,e})),{seg:far?8:hero?24:close?16:6,sub:1,c:steel,m:CHROME});
  F([[.770,.150,1.255,1.500],[.785,.172,1.250,1.505],[1.135,.172,1.250,1.505],[1.150,.150,1.255,1.500]],5);
  F([[.735,.170,1.500,1.592],[.752,.205,1.496,1.606],[1.150,.205,1.496,1.606],[1.172,.180,1.500,1.594]],6);
  if(hi){if(close)for(let j=0;j<6;j++)box(-.140+j*.056,1.610,.952,.018,.022,.360,steel,CHROME);
   if(close)for(const y of [1.300,1.352])box(0,y,.960,.350,.014,.350,[.05,.05,.055],kit.enamel);
   twin(()=>{for(let j=0;j<(close?4:3);j++){drum([.165,1.430,.815+j*(close?.097:.146)],'x',close?[[.034,0],[.040,.010],[.040,.040],[.032,.044],[.026,.030],[.0005,.028]]:[[.038,0],[.038,.040],[.0005,.040]],steel,CHROME,close?14:4);}});}
 },
 art(t){const s=start(t,{front:.577,wb:2.642,half:2.2,y:.70}),{flank,fill,oval,cut,fit,label,rect,line,rear}=s,R='#b92a1e',B='#17090a';
  flank(()=>{
   // two words that run at their feet: letters, then the drips, first all in black a little larger
   const drips=[[1.545,.898,.050],[1.640,.892,.036],[1.705,.896,.066],[1.800,.898,.030],[1.880,.893,.058],[1.985,.898,.040],[2.080,.894,.062],[2.150,.898,.034],[1.575,.692,.048],[1.660,.690,.030],[1.740,.694,.058],[1.850,.690,.036],[1.930,.692,.064],[2.030,.692,.034],[2.120,.692,.050]];
   const word=(col,o)=>{for(const [text,x,y,w] of [['BLOOD',1.850,.985,.640],['SHOT',1.850,.782,.600]])fit(text,x,y,.168,w,col,col,o,{face:WIDE});
    for(const [d,y,l] of drips)fill(col,[d-.018-o,y+.02],[d-.013-o,y-l*.6,d-.010-o,y-l,d,y-l-o],[d+.010+o,y-l,d+.013+o,y-l*.6,d+.018+o,y+.02]);};
   word(B,.020);word(R,.003);
   cut('GARDENA, CALIF.',1.850,.612,.036,'#d8d5cc',null,0,{squash:1.18});cut('Gasser',1.850,1.140,.044,'#e4e1d8',null,0,{face:SCRIPT,font:'italic 700'});
   cut('A/GS',2.545,1.335,.112,'#dcdad4',B,.008,{slant:1,turn:-.12*s.dir(),squash:.86});
   oval('#e9e7e0',2.590,1.040,.074,.042);oval('#1f3f9c',2.612,1.044,.042,.030);oval('#c3272a',2.556,1.032,.034,.020);cut('RACE',2.590,1.040,.026,W);
   label(2.530,.915,.066,.066,'#1b1b1d','H4','#e6e3da','#e6e3da');label(2.505,.800,.088,.066,'#c02a24','CAMS',W,'#e6e3da');rect('#e6e3da',2.461,.788,2.549,.794);
   oval('#e6e3da',2.490,.680,.044);oval('#23479f',2.490,.680,.036);cut('OIL',2.490,.680,.026,W);
   // a plain plate on the nose, where the casting has its makers' sign
   label(.905,1.100,.110,.070,'#e6e3da','A/GS',B,B);
  });
  rear(()=>{fit('41',0,.830,.120,.200,'#dcdad4',B,.008,{slant:1});});
 }};

// ---- the coupe of 1936: pink over plate from end to end, flames that are only a shade darker, five-bladed wheels ----
// paint that takes no artwork (told by its metalness)
const unprinted=({PAINT})=>[PAINT[0],PAINT[1],.065,PAINT[3]];
const BLACK36=[.012,.013,.016],sides=(l,q)=>l.flatMap(([p,w])=>[1,-1].map(k=>[p.map(([d,x])=>[d,k*x]),w]));
const coupe36={wheel:{...bare},
 after:several(hung(p36,'coupe36'),(ctx,kit)=>{const {g,dz,paint,PAINT,twin,hero,close,hi,far}=ctx,{CHROME,steel}=kit;
  sift(ctx,0,(p,c)=>inside(p,.24,.46,.23,.42,1.30,4.2)||inside(p,.825,.90,.36,.44,1.30,2.65)||p.every(([x,y,d])=>x<.02&&y>1.30&&d<1.6)&&alike(c.slice(0,3),[.78,.78,.79])); // the pipes, the bright line of the board, the post in the screen
  recoat(ctx,0,(p,c)=>alike(c,BLACK36),paint,unprinted(ctx));
  recoat(ctx,0,([x,y,d],c)=>alike(c,[.78,.78,.79])&&d>.55&&d<1.2&&y>.90&&y<1.03,paint,PAINT);
  recoat(ctx,0,(p,c)=>alike(c,[.30,.13,.045]),[.030,.030,.034],kit.C(.55,.03,.05));
  // two plated pads at the tail
  if(!far)twin(()=>g.loft([[3.930,.150,.540,.640],[3.955,.215,.515,.668],[3.990,.215,.515,.668],[4.004,.180,.530,.650]].map(([d,w,b,t])=>({x:.300,z:dz(d),w,bot:b,top:t,e:5})),{seg:hero?20:close?14:8,sub:1,c:steel,m:CHROME}));
 },rims('redline',{cap:'#dfe2e6'}),redline([0,1],{at:.62,w:.008,c:'#a01820'})),
 art(t){const s=start(t,{front:.400,wb:2.845,half:2.16,y:.62}),look={fill:'rgba(150,84,126,.46)',edge:'rgba(52,0,34,.92)',w:.0100};
  s.flank(()=>flames(s,{sheets:[[[-.2,.30],[1.24,.44],[1.24,1.30],[-.2,1.30]]],
   tongues:[[[[1.18,1.030],[1.55,1.015],[2.00,1.045],[2.45,1.035],[2.85,1.055],[3.20,1.095]],.130],[[[1.18,.890],[1.50,.930],[1.84,.880],[2.20,.915],[2.54,.985],[2.86,1.020]],.140],[[[1.16,.740],[1.46,.705],[1.78,.765],[2.14,.735],[2.46,.800],[2.76,.895]],.140],[[[1.18,.590],[1.46,.600],[1.78,.570],[2.10,.615],[2.44,.680]],.130]],
   drops:[[[[1.060,.965],[1.22,.960],[1.46,.985],[1.80,.965],[2.30,.990]],.085],[[[1.000,.820],[1.18,.810],[1.42,.820],[1.72,.825],[2.20,.850]],.092],[[[1.090,.665],[1.24,.660],[1.46,.640],[1.80,.665],[2.20,.690]],.088],
    [[[.330,.975],[.46,.960],[.64,.985],[.84,1.005],[1.02,1.030]],.080],[[[.500,.880],[.64,.885],[.80,.905],[.96,.900],[1.08,.880]],.078],[[[.740,.760],[.86,.745],[1.00,.725],[1.16,.735]],.070],[[[.800,.985],[.90,.970],[1.00,.940]],.045],
    [[[1.520,.905],[1.64,.900],[1.80,.900],[2.04,.920]],.055],[[[1.640,1.040],[1.78,1.035],[1.96,1.045],[2.24,1.050]],.045],[[[1.500,.740],[1.62,.735],[1.80,.745],[2.02,.740]],.050]]},look));
  s.plan(()=>flames(s,{sheets:[[[.05,-.50],[.74,-.50],[.74,.50],[.05,.50]]],
   tongues:sides([[[[.70,.080],[.86,.095],[1.02,.075],[1.20,.105]],.130],[[[.70,.235],[.86,.215],[1.02,.245],[1.20,.225]],.130],[[[.70,.390],[.88,.375],[1.04,.400],[1.20,.390]],.120]]),
   drops:sides([[[[.560,.155],[.68,.160],[.84,.155],[1.08,.165]],.085],[[[.480,.310],[.62,.305],[.80,.305],[1.06,.315]],.080],[[[.220,.070],[.32,.075],[.46,.050]],.080],[[[.320,.200],[.40,.205],[.52,.225]],.060],[[[.700,.075],[.80,.080],[.94,.075]],.045]])
    .concat([[[[.440,0],[.58,.012],[.80,-.010],[1.10,0]],.095]])},look));
  s.rear(()=>{s.rect('#141417',-.110,.606,.110,.674);s.cut('PARTY 36',0,.640,.034,'#dcd9d0');});
 }};

// A finished mesh pulled into the casting's proportions by one map of space, [across, height, distance] -> the same, moved; wheels stay. (as in roadreform.js)
const bent=fn=>ctx=>{const {g,G}=ctx,v=g.v,at=(x,y,z)=>{const s=x<0?-1:1,q=fn([Math.abs(x),y,z-G.z0]);return [s*q[0],q[1],q[2]+G.z0];},e=.0006;
 for(let o=0;o<v.length;o+=STRIDE){const w=v[o+16];if(w>=1&&w<3)continue;
  const [x,y,z]=[v[o],v[o+1],v[o+2]],p=at(x,y,z),sx=x<0?-e:e,c=[[x+sx,y,z,sx],[x,y+e,z,e],[x,y,z+e,e]].map(([a,b,d,h])=>at(a,b,d).map((u,j)=>(u-p[j])/h));
  const n=[0,1,2].map(i=>{const a=c[(i+1)%3],b=c[(i+2)%3];return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}),m=[0,1,2].map(j=>n[0][j]*v[o+3]+n[1][j]*v[o+4]+n[2][j]*v[o+5]),l=Math.hypot(...m)||1;
  for(let j=0;j<3;j++){v[o+j]=p[j];v[o+3+j]=m[j]/l;}
  if(w>=3){const h=at(v[o+13],v[o+14],v[o+15]);for(let j=0;j<3;j++)v[o+13+j]=h[j];}}};
const ramp=(...p)=>v=>{let k=1;while(k<p.length-1&&v>p[k][0])k++;const [a,b]=p[k-1],[c,d]=p[k];return b+(d-b)*(v-a)/(c-a);};
// a smooth line through [d, value] points
const flow=l=>d=>{if(d<=l[0][0])return l[0][1];if(d>=l.at(-1)[0])return l.at(-1)[1];let i=0;while(i<l.length-2&&l[i+1][0]<d)i++;const s=j=>j<=0?(l[1][1]-l[0][1])/(l[1][0]-l[0][0]):j>=l.length-1?(l[j][1]-l[j-1][1])/(l[j][0]-l[j-1][0]):(l[j+1][1]-l[j-1][1])/(l[j+1][0]-l[j-1][0]);
 const [a,b]=[l[i],l[i+1]],h=b[0]-a[0],t=(d-a[0])/h;return (2*t**3-3*t*t+1)*a[1]+(t**3-2*t*t+t)*h*s(i)+(3*t*t-2*t**3)*b[1]+(t**3-t*t)*h*s(i+1);};

// ---- the coupe of 1940, let down over broad white walls: red, pearl white over the waist, silver ahead of three long nibs ----
const RED40=[.74,.016,.020],TAN=[.30,.13,.045],AXLE40=[[.520,.325,.372],[3.365,.338,.392]];
const dark40=(ctx,kit)=>{sift(ctx,0,(p,c)=>alike(c.slice(0,3),RED40)||alike(c.slice(0,3),[.78,.78,.79])&&inside(p,.05,.30,1.09,1.25,1.33,1.47)); // (the red lines, the wipers)
 recoat(ctx,0,(p,c)=>alike(c,TAN),[.030,.030,.034],kit.C(.55,.03,.05));};
// what lies over the waist in a colour of its own, with its shut lines; the hinges on the door go
const capped=(col,k=.12)=>(ctx,{tint})=>{const c=lin(col),shut=tint(ctx.paint,.13);sift(ctx,0,(p,q)=>p.every(([x,y,d])=>x>.5&&d>1.392&&d<1.428&&(Math.abs(y-.5)<.036||Math.abs(y-.88)<.036)));
 recoat(ctx,0,([x,y,d],q,m)=>m[0]===ctx.PAINT[0]&&y>F40.BELT(d)+.002&&!(d>4.20&&y<.425)&&x<F40.under(Math.max(d,.06),F40.BELT(d))[0]+.02&&alike(q,ctx.paint),c,ctx.PAINT);
 recoat(ctx,0,([x,y,d],q)=>y>F40.BELT(d)+.002&&alike(q,shut),c.map(v=>v*k),[.5,.05,.3,1]);};
// the front wings (which: true) or all of them in paint that takes no artwork; to: another colour
const wings40=(ahead,col)=>ctx=>{const c=col?lin(col):ctx.paint;recoat(ctx,0,([x,y,d],q,m)=>alike(m,ctx.PAINT)&&alike(q,ctx.paint)&&x>F40.under(Math.max(d,.06),Math.min(y,F40.BELT(d)))[0]+(d<.75?.030:.004)&&y<F40.BELT(Math.max(d,.5))-.02&&(!ahead||d<2.7),c,unprinted(ctx));};
const coupe40={wheel:{...bare},
 after:several(hung(p40,'coupe40'),dark40,wings40(true),capped('#ebe9e4'),
  bent(([x,y,d])=>{ // everything comes down, the wheel openings draw in round the tyres
   if(x>.46)for(const [a,h,r] of AXLE40){const u=d-a,v=y-h,q=Math.hypot(u,v);if(v>-.16&&q>r-.03&&q<.52){const k=(r-.040+(q-r)*(.52-r+.040)/(.52-r))/q,f=smooth((x-.46)/.06)*smooth((v+.16)/.12);d=a+u*mix(1,k,f);y=h+v*mix(1,k,f);}}
   return [x,y-.100,d];}),
  steelies(),wall('#e8e7e2',.850,.150)),
 art(t){const s=start(t,{front:.520,wb:2.845,half:2.35,y:.62}),{flank,plan,rear,fill,form,cut,c,trace}=s,P='#ebe9e4',G='#8d9091',B=d=>F40.BELT(d)-.100,crest=flow([[2.70,.17],[2.82,.24],[2.92,.42],[3.04,.62],[3.20,.752],[3.40,.804],[3.60,.788],[3.80,.72],[4.00,.616],[4.15,.504],[4.34,.19]]);
  const N=(x,y)=>[(1340-x)/302+.007,(522-y)/302-.018],curve=(l,p)=>p.forEach(q=>l(...N(q[0],q[1]),...N(q[2],q[3]),...N(q[4],q[5])));
  flank(()=>{
   // silver and white together: three wedges between the nibs of red, run up to the wing
   const wedge=(m,l,b)=>{m(...N(470,241));curve(b,[[640,232,800,236,1400,238],[1400,300,1400,470,1400,470],[1200,470,1000,470,850,470],[850,460,852,450,857,438],[780,420,660,408,500,405],[640,398,790,400,907,411],[880,372,780,342,668,332],[600,328,540,325,468,323],[600,317,760,318,907,328],[870,284,790,258,668,249],[590,246,530,243,470,241]]);};
   c.save();c.translate(.024*s.M*0,.026*s.M*s.scaleY());trace(wedge,{fill:'#0d0b0c'});c.restore();
   trace(wedge,{fill:P});
   trace((m,l,b)=>{m(...N(690,232));curve(b,[[800,248,870,270,922,322],[925,330,925,336,922,338],[870,332,820,332,775,334],[830,346,885,378,922,406],[925,416,924,420,918,422],[870,412,820,412,770,413],[810,420,850,430,872,440],[872,452,874,460,874,470],[1100,470,1400,470,1400,470],[1400,400,1400,300,1400,232],[1100,232,800,232,690,232]]);},{fill:G});
   // white over the waist, down to the crown of the hind wing
   const ds=Array.from({length:45},(_,i)=>i*.1);fill(P,[-.1,1.6],...ds.map(d=>[d,Math.max(B(d),d>2.7?crest(d)+.012:0)]),[4.5,1.6]);s.line('#6f7072',.006,[2.232,B(2.232)],[2.232,1.40]);
   for(const [x,y,z,w] of [['CHARITY CAR',.686,.042,.35],['FOR THE CHILDREN',.644,.028,.35]])s.fit(x,3.42,y,z,w,'#f1efe9',null,0,{face:SERIF,font:'700'});
   // a small house with a heart on it
   fill('#17171b',[3.655,.560],[3.775,.560],[3.775,.650],[3.715,.705],[3.655,.650]);fill('#f1efe9',[3.664,.568],[3.766,.568],[3.766,.646],[3.715,.692],[3.664,.646]);
   form('#c5202a',[[3.715,.585],[3.745,.620],[3.735,.645],[3.715,.632],[3.695,.645],[3.685,.620]]);});
  plan(()=>{const e=Array.from({length:17},(_,i)=>2.75+i*.1).map(d=>[d,F40.WIDE(d)+.004]);fill(P,[-.2,-1],[2.74,-1],...e.map(([d,x])=>[d,-x]),...e.reverse(),[2.74,1],[-.2,1]);
   s.fit('CHARITY CAR',2.02,0,.080,.60,'#b02030',null,0,{turn:UP,face:SERIF,font:'700'});s.fit('FOR THE CHILDREN',2.15,0,.058,.62,'#b02030',null,0,{turn:UP,face:SERIF,font:'700'});
   // the emblem of the show on the lid: thin grey blades either side of a number
   for(const k of [1,-1]){for(const [a,b,w] of [[.02,.36,.026],[-.05,.30,.022],[.09,.27,.020]])fill('#77787c',[3.48+a-w,k*.10],[3.48+a+.01,k*(b*.6)],[3.48+a*1.5,k*b],[3.48+a+w,k*(b*.55)],[3.48+a+w,k*.10]);}
   form('#77787c',[[3.36,0],[3.46,.10],[3.58,.09],[3.70,0],[3.58,-.09],[3.46,-.10]]);cut('16',3.51,0,.110,'#ecebe6',null,0,{turn:UP});});
  rear(()=>{fill(P,[-.33,.47],[.33,.47],[.50,.70],[.62,1.0],[.62,1.6],[-.62,1.6],[-.62,1.0],[-.50,.70]);s.rect('#141417',-.110,.236,.110,.304);cut('OCT 2002',0,.270,.034,'#dcd9d0');});
 }};

// ---- the sedan of 1940 with its fat wings: the same car under a roof that runs on to the tail in one curve; dark blue, sky blue ahead, fire where they meet ----
const T40=flow([[.06,.900],[.10,.984],[.18,1.020],[.40,1.044],[.90,1.062],[1.27,1.080],[1.35,1.155],[1.45,1.320],[1.58,1.420],[1.80,1.482],[2.10,1.510],[2.50,1.512],[2.85,1.480],[3.15,1.398],[3.40,1.268],[3.64,1.074],[3.82,.898],[3.98,.700],[4.09,.530],[4.16,.400]]),
 B40=flow([[.06,.700],[.20,.812],[.60,.896],[1.20,.976],[1.60,1.024],[2.30,1.040],[2.90,1.020],[3.30,.930],[3.60,.800],[3.90,.600],[4.08,.450],[4.16,.360]]),
 W40=flow([[.06,.030],[.08,.096],[.13,.164],[.20,.226],[.35,.296],[.70,.384],[1.20,.532],[1.60,.644],[2.10,.700],[2.70,.700],[3.10,.670],[3.45,.590],[3.75,.480],[3.98,.350],[4.08,.270],[4.16,.180]]);
const along40=ramp([0,0],[1.36,1.285],[1.42,1.410],[1.555,1.490],[2.165,2.205],[2.330,2.350],[2.630,3.230],[2.700,3.330],[2.850,3.500],[3.020,3.600],[4.020,4.020],[4.300,4.186]);
const sedan40=([x,y,d])=>{
 const D=Math.max(.06,Math.min(4.3,d)),b=F40.BELT(D),w=F40.WIDE(D),s=smooth((y-b+.13)/.12)*(1-smooth((x/w-1.03)/.10)),e=mix(d>3.8?3.8+(d-3.8)*.76:d,along40(d),s),E=Math.max(.06,Math.min(4.16,e));
 const h=y>=b?mix(B40(E),T40(E),(y-b)/Math.max(.02,F40.TOP(D)-b)):y+(B40(E)-b)*smooth((y-b+.35)/.35);
 // (the hind wings lie lower than the coupe's)
 const low=y<.2?y:.2+(y-.2)*mix(1,.845,smooth((d-2.70)/.30));
 return [mix(x,x/w*W40(E),s),mix(low,h,s),e];
};
const dyedRims=(col)=>(ctx)=>{const c=lin(col);recoat(ctx,0,([x,y,d],q)=>[1,.42].some(k=>alike(q,lin('#e4e6ea').map(v=>v*k))),c,[.13,.92,.50,1]);};
// two plain bars, one round either end
const bumpers40=(ctx,{CHROME,steel,grid,range})=>{const {g,dz,twin,hero,close,hi,far}=ctx;if(far)return;const n=hero?18:close?10:hi?6:4;
 for(const [d0,y,x1,q,s] of [[-.075,.300,.800,.150,1],[4.202,.300,.770,.200,-1]])twin(()=>{grid(g,range(n,t=>{const x=x1*t,d=d0+s*q*t**3.2;return (hi?[[-.050,.040],[-.046,.006],[-.020,-.004],[.020,-.004],[.046,.006],[.050,.040]]:[[-.050,.020],[0,-.004],[.050,.020]]).map(([v,o])=>[x,y+v,dz(d+s*o)]);}),steel,CHROME,s>0);if(hi)g.tube([[.34,y,dz(d0+s*.06)],[.36,y,dz(d0+s*.22)]],.018,.018,{sides:6,c:steel,m:CHROME});});};
// (the body alone, for the employee car of 1997)
export const sedan40Body=several(hung(p40,'coupe40'),dark40,bent(sedan40),bumpers40);
const fat40={wheel:{...bare},shape:{cabin:{glassTint:'#3c1a1c'}},
 after:several(hung(p40,'coupe40'),dark40,bent(sedan40),bumpers40,steelies(),dyedRims('#b3101a')),
 art(t){const s=start(t,{front:.520,wb:2.845,half:2.35,y:.62}),{flank,plan,rear,rect,cut,c}=s,N='#17195e',S='#2f8fd2',Y='#f2dc3a',f=l=>l.map(([p,w])=>[p,w]);
  flank(()=>{
   const under=()=>rect(s.blend(1.02,.8,1.56,.8,S,S,'#2566ae',N),-.4,0,1.57,1.7);under();
   const fire=(o,q)=>flames(s,o,q);
   c.save();c.beginPath();c.rect(s.X(1.425),0,s.X(9),4000);c.clip();const low=l=>l.map(([p,w])=>[p.map(([d,y])=>[d,.955-(.985-y)*1.22]),w*1.1]);
   fire({tongues:low([[[[1.18,.985],[1.36,1.000],[1.52,.945],[1.70,.955],[1.92,1.005]],.080],[[[1.34,.930],[1.55,.880],[1.76,.905],[1.96,.850],[2.14,.840]],.090],[[[1.40,.810],[1.62,.795],[1.86,.835],[2.08,.790],[2.32,.760]],.110],[[[1.46,.690],[1.68,.705],[1.92,.665],[2.14,.700],[2.50,.690]],.130],[[[1.44,.560],[1.62,.560],[1.80,.600],[2.04,.570]],.080],[[[1.40,.500],[1.56,.480],[1.74,.500]],.040]]),
    sheets:[[[1.30,.40],[1.52,.38],[1.60,.62],[1.52,.86],[1.30,.96]]],drops:low([[[[1.330,.755],[1.46,.752],[1.66,.755],[1.86,.750]],.080],[[[1.40,.625],[1.54,.620],[1.70,.632],[1.90,.620]],.068],[[[1.40,.860],[1.52,.855],[1.72,.862]],.060]])},
    {fill:s.blend(1.34,.7,1.66,.7,'rgba(212,44,34,.05)','#c9402c','#d8301f'),edge:Y,w:.0085,under});c.restore();
   // two licks on the front wing, over the wheel
   fire({tongues:[[[[.54,.722],[.42,.708],[.33,.712],[.26,.665],[.225,.610]],.042],[[[.44,.728],[.62,.720],[.74,.730],[.84,.672],[.92,.640]],.046],[[[.52,.715],[.62,.698],[.70,.672],[.78,.655]],.034]]},{fill:'#d8301f',edge:Y,w:.0055});
   s.fit('ANAHEIM, CALIFORNIA',2.650,.930,.036,.700,'#eceae4',null,0,{face:SERIF,font:'700'});s.fit('OCT 16-18, 1998',2.560,.880,.036,.440,'#eceae4',null,0,{face:SERIF,font:'700'});
  });
  plan(()=>{rect(s.blend(1.02,0,1.52,0,S,S,'#2566ae',N),-.4,-1.2,1.53,1.2);
   // fire along the edge of the bonnet and over the front of the roof
   for(const k of [1,-1])flames(s,{tongues:[[[[1.40,k*.10],[1.62,k*.13],[1.82,k*.09],[2.06,k*.12]],.110],[[[1.40,k*.28],[1.66,k*.26],[1.90,k*.30],[2.20,k*.27]],.110],[[[1.40,k*.44],[1.60,k*.45],[1.84,k*.42]],.080]],sheets:[[[1.40,0],[1.56,0],[1.56,k*.52],[1.40,k*.52]]]},{fill:s.blend(1.44,0,1.66,0,'rgba(212,44,34,.05)','#c9402c','#d8301f'),edge:Y,w:.0085});
   // the emblem of the show: a sun with a number in a ring, grey wings either side
   const X=2.72;for(let i=0;i<20;i++){const a=i*Math.PI/10,r=i%2?.30:.40;s.fill(Y,[X+.16*Math.cos(a-.10),.16*Math.sin(a-.10)],[X+r*Math.cos(a),r*Math.sin(a)],[X+.16*Math.cos(a+.10),.16*Math.sin(a+.10)]);}
   for(const k of [1,-1])for(let j=0;j<3;j++)s.fill('#d5d7da',[X-.075+j*.05,k*.15],[X-.090+j*.05,k*(.50-j*.07)],[X-.050+j*.05,k*(.48-j*.07)],[X-.030+j*.05,k*.15]);
   s.oval('#141418',X,0,.185);s.oval('#e8963a',X,0,.170);s.oval('#f3f1ea',X,0,.120);cut('30',X,0,.140,'#141418',null,0,{turn:UP});
   s.fit('12TH ANNUAL',X-.345,0,.066,.40,'#f1543c',null,0,{turn:UP});s.fit('COLLECTORS CONVENTION',X-.245,0,.062,.86,'#f1543c',null,0,{turn:UP});s.fit('YEARS 1968-1998',X+.250,0,.056,.52,'#f3f1ea',null,0,{turn:UP});});
  rear(()=>{s.rect('#141417',-.110,.330,.110,.398);cut('OCT 1998',0,.364,.034,'#dcd9d0');});
 }};

// ---- the Victoria of 1932: black, orange from the cowl on, four black teeth into it with a silver edge; white seats, a bright floor ----
const O32='#c8461a',COAL=[.022,.023,.026],DARK=[.030,.031,.035];
const vicky={wheel:{...bare},shape:{trimming:['#e9e6dd','#d9d6cc']},
 after:several(hung(pV,'vicky32'),(ctx,kit)=>{const {g,dz,paint,twin,hero,close,hi,far}=ctx,{C,METAL}=kit,o=lin(O32),zamac=[.42,.43,.44];
  sift(ctx,0,(p,c)=>alike(c.slice(0,3),[.72,.016,.020]));
  recoat(ctx,0,([x,y,d],c)=>alike(c,paint)&&d<1.004,o,unprinted(ctx)); // the shell and the front wings
  recoat(ctx,0,([x,y,d],c)=>alike(c,paint)&&d>2.55&&x>.608&&y<1.06,paint,unprinted(ctx));
  recoat(ctx,0,(p,c)=>alike(c,DARK),lin('#dedad0'),C(.50,.03,.10));recoat(ctx,0,(p,c)=>alike(c,[.055,.056,.062]),lin('#a9a69c'),C(.50,.03,.10));
  recoat(ctx,0,([x,y,d],c)=>alike(c,COAL)&&x>.20&&y<.63&&d>.05&&d<3.5,zamac,METAL);
  // the bright floor that shows along the sill, to the back of the front wheel
  if(!far)twin(()=>g.loft([[.800,.030,.330,.395],[.840,.060,.325,.405],[2.700,.060,.350,.440],[2.780,.030,.360,.430]].map(([d,w,b,t])=>({x:.500,z:dz(d),w,bot:b,top:t,e:4})),{seg:hero?14:close?10:6,sub:hero?4:1,c:zamac,m:METAL}));
  if(hi)recoat(ctx,0,([x,y,d],c,m)=>d<.95&&x<.34&&y>.42&&y<1.24&&alike(c,[.78,.78,.79]),[.46,.50,.54],kit.CHROME); // the engine is a darker plate than the wheels
 },lighter(steelies()),redline([0,1],{at:.66,w:.010,c:'#c8241c'})),
 art(t){const s=start(t,{front:.367,wb:2.692,half:2.10,y:.58}),{flank,plan,rear,trace,fill,cut,rect,c}=s,P=plot([1095,.367],[215,3.059],[155,1.168],[395,.42]),G='#b9b7b2';
  flank(()=>{
   const edge=run(P,'445,195 598,243 490,232 655,284 545,274 715,328 610,316 778,376'),low=run(P,'778,376 640,356 520,342 425,337');
   const area=[...edge,...low.slice(1),[2.66,.30],[-.4,.30],[-.4,1.7],P(775,-60),P(775,232)];
   for(const [a,b] of [['420,225','492,233'],['475,265','548,275'],['550,312','612,317']])s.line(G,.0085,P(...a.split(',').map(Number)),P(...b.split(',').map(Number)));
   trace((m,l)=>{m(...area[0]);for(const p of area.slice(1))l(...p);l(...area[0]);},{line:G,w:.020,join:'miter'});fill(O32,...area);
  });
  plan(()=>{rect(O32,-.5,-1.2,P(775,0)[0],1.2);
   c.save();c.translate(s.X(2.36),s.Y(0));c.rotate(Math.PI);c.translate(-s.X(2.36),-s.Y(0)); // (read from the right of the car)
   // the emblem of the show: a silver star in a wreath of fire, the number over it, words along both edges of the roof
   const X=2.36;for(const [col,q] of [['#8f1d14',1.10],['#e07a1e',.96],['#f3b23a',.72]])for(let i=0;i<14;i++){const a=i*Math.PI/7,r=(i%2?.30:.35)*q;s.form(col,[[X+.18*Math.cos(a-.22),.18*Math.sin(a-.22)],[X+r*.72*Math.cos(a-.10),r*.72*Math.sin(a-.10)],[X+r*Math.cos(a+.16),r*Math.sin(a+.16)],[X+r*.66*Math.cos(a+.18),r*.66*Math.sin(a+.18)],[X+.18*Math.cos(a+.26),.18*Math.sin(a+.26)]]);}
   const star=(col,R)=>fill(col,...Array.from({length:10},(_,i)=>{const a=i*Math.PI/5+Math.PI,r=i%2?R*.42:R;return [X+r*Math.cos(a),r*Math.sin(a)];}));star('#141519',.262);star('#aeb2b8',.238);star('#5b5f66',.160);
   for(const [text,z,size,w] of [['15',-.020,.185,.250]])s.fit(text,X-.02,z,size,w,W,'#141519',.016,{slant:1});s.fit('TH ANNUAL',X+.02,.130,.060,.38,W,'#141519',.010,{slant:1});
   s.fit("COLLECTOR'S CONVENTION",X,-.290,.062,1.04,W,null,0);s.fit('IRVINE, CA  OCTOBER 11-14, 2001',X,.292,.054,1.06,W,null,0);c.restore();});
  rear(()=>{rect('#e8e5dc',-.115,.664,.115,.736);cut('IRV 01',0,.700,.046,'#17171a');});
 }};

// ---- the phaeton of 1937: pink over plate, black cloth and hide, silver darts on lid, doors and wings, a ribbed case through the lid ----
const LID37=ramp([.44,.250],[.70,.325],[1.00,.410],[1.40,.492],[1.72,.545]);
const cord={wheel:{...bare},shape:{trimming:['#17171a','#232327']},
 after:several(hung(p37,'cord'),(ctx,kit)=>{const {g,G,dz,twin,hero,close,hi,far}=ctx,{C,CHROME,METAL,steel,enamel}=kit,{rod}=clubTools(kit).shop(ctx),hide=C(.50,.03,.12);
  sift(ctx,0,(p,c)=>alike(c.slice(0,3),[.80,.80,.77])||p.every(([x,y,d])=>x<.125&&y>1.006&&d>.835&&d<1.265)&&!alike(c.slice(0,3),ctx.paint)&&!alike(c.slice(0,3),kit.tint(ctx.paint,.14))||inside(p,.57,.80,1.13,1.32,1.90,2.00)||inside(p,0,.014,1.04,1.13,.455,1.70)&&alike(c.slice(0,3),steel));
  for(const [a,b] of [[[.30,.105,.045],[.026,.026,.029]],[[.16,.050,.020],[.012,.012,.014]],[[.62,.56,.42],[.020,.020,.022]]])recoat(ctx,0,(p,c)=>alike(c,a),b,hide);
  if(far)return;
  // the case: a black pan in the opening, a barrel with ribs along it that is cut away behind
  const n=g.n,F=(rows,e,c=steel,m=CHROME)=>g.loft(rows.map(([d,w,b,t])=>({x:0,z:dz(d),w,bot:b,top:t,e})),{seg:hero?30:close?10:8,sub:1,c,m});
  F([[.822,.290,1.075,1.098],[1.278,.290,1.082,1.107]],9,[.010,.010,.012],enamel);
  F([[.838,.150,1.080,1.150],[.850,.205,1.070,1.205],[.885,.222,1.070,1.232],[1.060,.222,1.070,1.232],[1.130,.200,1.070,1.205],[1.185,.180,1.070,1.160],[1.215,.120,1.080,1.135]],2.7);
  if(hi)for(const [x,y] of [[-.082,1.196],[-.046,1.222],[0,1.233],[.046,1.222],[.082,1.196]].filter((_,i)=>hero||i%2===0))rod([[x,y-.010,.862],[x,y+.004,.900],[x,y+.004,1.045],[x,y-.012,1.095]],.0085,steel,CHROME,hero?6:4);
  if(close)for(const x of hero?[-.064,-.023,.023,.064]:[-.045,0,.045])rod([[x,1.216-Math.abs(x)*.28,.880],[x,1.216-Math.abs(x)*.28,1.060]],.0050,[.02,.02,.022],enamel,4);
  if(hero)for(let i=n;i<g.n;i++){const o=i*STRIDE;g.v[o+13]=0;g.v[o+14]=1.075;g.v[o+15]=G.z0+1.690;g.v[o+16]=7.5;}
  // coils round the pipes that dive into the wings, two small lids on the cowl
  if(close)twin(()=>{for(const [d,x] of [[1.200,.442],[1.480,.500]])for(let j=0;j<(hero?6:2);j++){const t=(j+.5)/(hero?6:2),c=[x+mix(.060,.112,t),mix(.805,.690,t),d+.012+.022*t];g.tube(Array.from({length:hero?13:6},(_,i)=>{const a=i*2*Math.PI/(hero?12:5);return [c[0]+.040*Math.cos(a),c[1]+.022*Math.cos(a)*.5,dz(c[2]+.040*Math.sin(a))];}),.0085,.0085,{sides:4,c:steel,m:CHROME,up:[0,1,0]});}
   if(hero)rod([[.150,1.122,1.790],[.150,1.122,1.880],[.260,1.121,1.880],[.260,1.121,1.790],[.150,1.122,1.790]],.0036,kit.tint(ctx.paint,.35),ctx.PAINT,4);});
 },rims('redline',{cap:'#dfe2e6',light:true}),redline([0,1],{at:.60,w:.010,c:'#b81c22'})),
 art(t){const s=start(t,{front:.700,wb:3.175,half:2.60,y:.90}),S='#c4c2c9';
  s.flank(()=>{
   s.fill(S,[1.84,1.100],[2.02,1.060],[2.10,1.036],[2.60,1.034,3.10,1.034,3.55,1.030],[3.00,1.012,2.50,1.006,2.17,1.000],[2.135,.984],[2.155,.944],[2.40,.880,2.64,.842,2.90,.818],[2.60,.806,2.34,.826,2.08,.872],[2.03,.900,1.99,.980,1.84,1.085]);
   s.fill(S,[.900,.800],[1.00,.780,1.08,.730,1.15,.660],[1.24,.600,1.36,.550,1.50,.492],[1.38,.510,1.30,.520,1.225,.545],[1.17,.500,1.18,.430,1.185,.330],[1.165,.330],[1.160,.440,1.140,.560,1.060,.690],[1.02,.740,.96,.780,.900,.800]);
  });
  s.plan(()=>{for(const k of [1,-1]){const q=(d,f)=>[d,k*f*LID37(d)];
   s.fill(S,q(.490,.93),q(.640,.66),q(.660,.72),q(.90,.74),q(1.22,.76),q(.95,.785),q(.74,.80),q(.70,.86),q(1.00,.900),q(1.40,.925),q(1.69,.940),q(1.30,.955),q(.90,.955),q(.66,.955));}});
  s.rear(()=>{s.rect('#141417',-.150,.458,.150,.542);s.cut('PARTY 06',0,.500,.050,'#dcd9d0');});
 }};

// ---- the open Ford of 1946: taller in the flank than the car it starts from; a white front that breaks into lime flames over purple ----
// an outline whose points marked with a third figure are corners
const corners=pts=>(m,l,b)=>{const n=pts.length,P=i=>pts[(i+n)%n];m(pts[0][0],pts[0][1]);for(let i=0;i<n;i++){const [p,q,r,z]=[P(i-1),P(i),P(i+1),P(i+2)],a=q[2]?[(r[0]-q[0])/3,(r[1]-q[1])/3]:[(r[0]-p[0])/6,(r[1]-p[1])/6],c=r[2]?[(r[0]-q[0])/3,(r[1]-q[1])/3]:[(z[0]-q[0])/6,(z[1]-q[1])/6];b(q[0]+a[0],q[1]+a[1],r[0]-c[0],r[1]-c[1],r[0],r[1]);}};
const marks=(P,l)=>l.trim().split(' ').map(q=>{const [x,y,k]=q.split(',');return [...P(+x,+y),...(k?[1]:[])];});
const UP47=flow([[0,0],[.33,.400],[.60,.665],[.80,.910],[.88,1.030],[.96,1.210],[1.02,1.315],[1.10,1.400],[1.25,1.530],[1.42,1.670],[1.60,1.840]]),ALONG47=ramp([-.10,.12],[.16,.28],[.90,.90],[3.796,3.796],[4.66,4.56],[4.80,4.68]);
const ford46={wheel:{...bare},shape:{trimming:['#1b1b1f','#26262b']},
 after:several(ctx=>{ctx.g.n=ctx.g.v.length/STRIDE;if(ctx.hero)p47.openers()['100-ford-23399-lime'](ctx);}, // (the base leaves its count ahead of its rows on one of the coarse meshes)
 (ctx,kit)=>{const {C}=kit;for(const [a,b] of [['#e8efe6','#26262a'],['#3fa52c','#1b1b1f'],['#2c6e22','#121215']])recoat(ctx,0,(p,c)=>alike(c,lin(a)),lin(b),C(.50,.03,.12));
   // white ahead of the cowl, wings and all; the hind wings take the print, the body behind them does not
   const F=lin('#f0eeea'),is=c=>alike(c,ctx.paint);recoat(ctx,0,([x,y,d],c,m)=>is(c)&&Math.abs(m[2]-.065)<.002&&d<1.84,F,unprinted(ctx));recoat(ctx,0,([x,y,d],c,m)=>is(c)&&alike(m,ctx.PAINT)&&d<1.50,F,ctx.PAINT);
   recoat(ctx,0,([x,y,d],c,m)=>is(c)&&alike(m,ctx.PAINT)&&d>3.70&&y<.945&&x>.3,ctx.paint,[ctx.PAINT[0],ctx.PAINT[1],.066,ctx.PAINT[3]]);recoat(ctx,0,([x,y,d],c,m)=>is(c)&&Math.abs(m[2]-.065)<.0005&&d>2.9,ctx.paint,ctx.PAINT);},
  bent(([x,y,d])=>[x,UP47(y),ALONG47(d)]),rims('slots',{cap:'#d9dcdf'})),
 art(t){const s=start(t,{front:.900,wb:2.896,half:2.70,y:.80}),{flank,plan,rear,trace,fill,cut,c,line}=s,F='#f0eeea',L='#d6dbe8',G='#8edb0c',G2='#b7e44c',P=(x,y)=>[.900+(1738-x)/452.7,(789-y)/452.7],V='#4a2a86';
  const lucky=(x,y,k,turn,ink,edge)=>{c.save();c.translate(s.X(x),s.Y(y));if(!turn&&t.scaleY)c.scale(1,t.scaleY());if(turn)c.rotate(turn);else if(t.flipped())c.scale(-1,1);const q=studio({...t,X:u=>u*s.M,Y:v=>-v*s.M,flipped:()=>false,scaleY:()=>1},{front:0,wb:0,half:1});
    q.cut("Lucky '46",0,0,.150*k,ink,edge,edge?.010:0,{face:SCRIPT,font:'italic 700',squash:1.05});q.trace((m,l,b)=>{m(-.36*k,-.075*k);b(-.10*k,-.115*k,.14*k,-.085*k,.38*k,-.050*k);},{line:edge||ink,w:.014*k});c.restore();};
  flank(()=>{
   // the white front: up to the shut line of the door, away from the purple round the foot of the screen
   fill(F,[-.3,0],[1.800,0],P(1330,250),P(1362,254),P(1392,238),P(1420,200),P(1450,120),[1.45,1.9],[-.3,1.9]);
   const body=corners(marks(P,'1332,250,1 1300,244 1240,212 1170,203 1110,218 1040,240 950,254 900,231 836,213,1 905,262 945,293 985,297 1040,281 1085,271 1120,284 1126,302 1100,326 1030,332 960,326 915,300 870,252 820,240 760,250 690,255 620,231 560,210 500,210 450,226 408,264,1 470,240 540,240 600,266 660,290 720,296 790,294 826,304 836,320 824,336 798,340 768,330 720,312 680,306 620,309 580,291 549,266,1 575,300 612,330 655,336 700,342 735,366 756,380 750,388 720,384 690,368 659,343,1 672,382 700,411 745,418 800,411 850,426 900,450 950,460 1000,441 1040,401 1090,371 1140,362 1190,375 1214,405 1200,434 1160,441 1110,424 1060,431 1010,466 950,490 880,480 820,453 760,450 706,461,1 760,463 820,481 870,512 920,525 980,518 1040,490 1100,489 1150,514 1210,540 1332,546,1')),eye=corners(marks(P,'843,384,1 895,367 945,374 966,391 945,408 900,406'));
   c.save();trace(body,{line:L,w:.020});trace(body,{fill:s.blend(P(420,0)[0],0,P(1180,0)[0],0,[0,G2],[.30,'#a6e02e'],[.52,G],[.72,G],[.88,'#b9dd9a'],[1,L])});trace(eye,{line:L,w:.016});trace(eye,{fill:'#3c1683'});c.restore();
   s.rect(L,1.800,.455,3.000,.515);
   // two dice on a string of letters over the hind wheel
   for(const [x,y,a] of [[232,345,-.12],[308,325,.10]]){const [u,v]=P(x,y);c.save();c.translate(s.X(u),s.Y(v-.035));c.scale(1,t.scaleY());c.rotate(a);const r=.062*s.M,q=(k,f)=>{c.beginPath();c.moveTo(-r*k+r*.3,-r*k);c.lineTo(r*k-r*.3,-r*k);c.quadraticCurveTo(r*k,-r*k,r*k,-r*k+r*.3);c.lineTo(r*k,r*k-r*.3);c.quadraticCurveTo(r*k,r*k,r*k-r*.3,r*k);c.lineTo(-r*k+r*.3,r*k);c.quadraticCurveTo(-r*k,r*k,-r*k,r*k-r*.3);c.lineTo(-r*k,-r*k+r*.3);c.quadraticCurveTo(-r*k,-r*k,-r*k+r*.3,-r*k);c.fillStyle=f;c.fill();};q(1.18,'#eef0ea');q(1,'#a5df3a');c.fillStyle='#eef0ea';for(const [i,j] of [[0,0],[-.5,-.5],[.5,.5],[-.5,.5],[.5,-.5]]){c.beginPath();c.arc(i*r,j*r,r*.17,0,7);c.fill();}c.restore();}
   {const [u,v]=P(418,352);lucky(u,v-.040,.56,0,'#a5df3a','#eef0ea');}
   // a curl of thin purple flame between the lid and the front wing
   for(const [a,w] of [[[[.42,1.175],[.60,1.150],[.76,1.120],[.90,1.140],[1.08,1.120],[1.26,1.135]],.007],[[[.66,1.140],[.78,1.165],[.90,1.140],[.98,1.170],[1.10,1.150]],.006],[[[.74,1.110],[.84,1.085],[.92,1.105],[1.04,1.090]],.006]])s.stroke(V,w,a);
  });
  plan(()=>{fill(F,[-.3,-1.3],[1.62,-1.3],[1.60,-.55,1.52,-.30,1.50,0],[1.52,.30,1.60,.55,1.62,1.3],[-.3,1.3]);
   for(const k of [1,-1]){c.save();c.translate(s.X(1.02),s.Y(k*.290));c.rotate(k>0?-.10:Math.PI+.10);const q=studio({...t,X:u=>u*s.M,Y:v=>-v*s.M,flipped:()=>false,scaleY:()=>1},{front:0,wb:0,half:1});q.cut("Lucky '46",0,0,.132,'#4f9a1c',null,0,{face:SCRIPT,font:'italic 700',squash:1.05});q.trace((m,l,b)=>{m(-.36,-.075);b(-.10,-.115,.14,-.085,.38,-.050);},{line:'#4f9a1c',w:.012});c.restore();
    s.oval('#141316',.600,k*.105,.062,.036);}
   lucky(3.900,0,1.0,UP,'#5fa81e',null);});
  rear(()=>{s.rect('#e8e6df',-.150,.700,.150,.784);s.fit('MOTOR CITY',0,.742,.044,.26,'#17171a');});
 }};

// ---- the estate of 1950, plated from end to end, the timber of its house too; one dark board out of the open light ----
const PINE=lin('#dcc078'),OAK=lin('#8a5a26'),RUST=lin('#b5682a');
const chromed=(ctx,kit)=>{const {g,dz,hero,close,hi,far}=ctx,{CHROME,steel,grid,range,C,enamel}=kit;
 sift(ctx,0,(p,c)=>alike(c.slice(0,3),[.86,.85,.81])||p.every(([x,y,d])=>x<.32&&y>1.10&&d>3.2)&&[lin('#e6c878'),lin('#d8b050'),OAK].some(q=>alike(c.slice(0,3),q)));
 recoat(ctx,0,(p,c)=>alike(c,PINE),steel,CHROME);recoat(ctx,0,(p,c)=>alike(c,OAK)||alike(c,RUST),[.12,.125,.13],CHROME);
 if(far)return;
 // the edge of the raised hind wing: round its blunt head and back to the tail
 ctx.twin(()=>ctx.line(ctx.side,arcs([[5.34,.700],[4.90,.716],[4.30,.744],[3.70,.772],[3.36,.800],[3.22,.862],[3.20,.930],[3.27,.990],[3.44,1.010]],hero?3:2),.0110,steel,CHROME,.010));
 // the board: black, three pale lines down it and a red mark
 const L=hero?14:close?12:7,x0=-.170,W=v=>.205*Math.sin(Math.PI*unit(.07+v*.86))**.46,at=v=>[1.185+.055*v+.04*v*v,mix(3.420,5.420,v)],black=[.010,.010,.012],gloss=C(.10,.05,.95);
 grid(g,range(L,v=>{const [h,d]=at(v),w=W(v);return range(hero?10:close?9:7,u=>{const a=u*2*Math.PI;return [x0+w*Math.cos(a),h+.020*Math.sin(a),dz(d)];});}),black,gloss,true);
 if(hi){for(const [o,w,c] of [[-.052,.007,'#c9ccd0'],[0,.028,'#b4b8bd'],[.052,.007,'#c9ccd0']])grid(g,range(L,v=>{const [h,d]=at(.10+v*.60);return [-1,0,1].map(k=>[x0+o+k*w,h+.0212-(Math.abs(o)>.01?.0012:0),dz(d)]);}),lin(c),enamel,true);
  grid(g,range(4,v=>{const [h,d]=at(.74+v*.07);return [-1,0,1].map(k=>[x0+k*.058*Math.sin(Math.PI*(.15+.7*v)),h+.0215,dz(d)]);}),[.55,.02,.03],enamel,true);}
};
const hollywoody={wheel:{...bare,ribs:undefined,lace:undefined,holes:undefined},shape:{trimming:['#141418','#1d1d22']},after:several(chromed,lighter(steelies({axles:[0]}),true)), // (skirts over the hind wheels)
 art(t){const s=start(t,{front:.900,wb:3.086,half:3.12,y:.70}),R='#c21f2b',G='#c9cfd5';
  s.plan(()=>{const X=2.95,arc=(text,r,size,ink,edge,w,mid,gap)=>{[...text].forEach((ch,i)=>{const a=(i-(text.length-1)/2)*gap;s.cut(ch,X+mid-r*Math.cos(a),-r*Math.sin(a),size,ink,edge,w,{turn:UP+a,font:'900',face:WIDE,squash:.86});});};
   // the emblem, read from behind: words on an arc, a number on a dark oval, a red pennant of our own, one word under it
   s.c.save();arc('DESIGN TEAM',.88,.175,R,R,.034,.50,.128);arc('DESIGN TEAM',.88,.165,'#17171a',G,.010,.50,.128);s.c.restore();
   s.oval(R,X+.02,0,.225,.480);s.oval('#101013',X+.02,0,.200,.450);s.cut('30',X,.02,.290,G,'#101013',.012,{turn:UP,squash:1.05});s.cut('YEARS OF',X+.085,-.275,.062,'#e8e8e8','#101013',.008,{turn:UP,slant:1});
   s.form(R,[[X+.17,.44],[X+.21,.30],[X+.19,.10],[X+.17,-.12],[X+.20,-.32],[X+.30,-.47],[X+.36,-.44],[X+.33,-.30],[X+.37,-.10],[X+.35,.12],[X+.36,.32],[X+.29,.40]]);
   s.cut('CONVENTION',X+.270,0,.088,G,'#5d0f16',.006,{turn:UP,slant:1,squash:1.02});s.cut('DESIGN',X+.46,0,.120,'#17171a',null,0,{turn:UP,slant:1,squash:1.25,font:'700'});});
 }};

// ---- the flat-roofed hot rod of 1970 under its later name: magenta flake, no bright frames, a blue screen, a white roof with the plate of the show ----
const BRIGHT=[.78,.78,.79];
const coffin={wheel:{...bare},shape:{trimming:['#cdc7da','#b9b2c8']},
 after:several(hung(pD,'imp70'),(ctx,kit)=>{const {g,G,dz,paint,twin,close,hi,far}=ctx,{C,CHROME,METAL,GLASS,grid,range,enamel,steel}=kit,{drum}=clubTools(kit).shop(ctx),cast=[.40,.41,.415],pale=lin('#c6bfd4');
  sift(ctx,0,(p,c)=>alike(c.slice(0,3),[.72,.016,.020])||alike(c.slice(0,3),BRIGHT)&&p.every(([x,y,d])=>x>.20&&x<.455&&y>.34&&y<.70&&d>.765&&d<1.40)
   ||p.every(([x,y,d])=>x<.150&&y>1.048&&d>.870&&d<1.195&&(y>1.0795||x>.008&&d<1.19&&y<1.0795&&!alike(c.slice(0,3),BRIGHT)))||p.every(([x,y,d])=>x<.150&&y>1.068&&d>.875&&d<1.185)&&p.some(q=>q[1]>1.0795)||p.every(([x,y,d])=>x>.31&&y>.525&&y<.675&&d<.27&&d>.10&&Math.hypot(y-.6,x-.375)<.09)&&!alike(c.slice(0,3),paint)&&(p.some(q=>q[0]>.352))); // the red lines, the pipes off the heads, the square scoops, the lamps ahead
  recoat(ctx,0,([x,y,d],c)=>alike(c,BRIGHT)&&(y>.985&&d>1.62||d<.75&&y>.478),paint,unprinted(ctx)); // the frames of the panes, the edge of the lid ahead
  recoat(ctx,0,([x,y,d],c,m)=>alike(c,BRIGHT)&&(d<.47&&y<.49||x>.35&&y<.42&&d>.9&&d<3.1||d>4.10&&y<.53),cast,METAL); // the cast floor where it shows: ahead, along the steps, behind
  recoat(ctx,0,(p,c)=>alike(c,[.42,.018,.020]),pale,C(.55,.03,.08));recoat(ctx,0,(p,c)=>alike(c,[.20,.010,.012]),pale.map(v=>v*.55),C(.55,.03,.08));
  for(let k=0;k<g.v.length;k+=STRIDE)if(g.v[k+9]===GLASS[0]&&g.v[k+11]===GLASS[2]&&g.v[k+2]-G.z0<1.925&&g.v[k+2]-G.z0>1.69&&Math.abs(g.v[k+5])>.35){const b=lin('#1f8fe8');for(let j=0;j<3;j++)g.v[k+6+j]=b[j];g.v[k+11]=.86;}
  if(far)return;
  // two round mouths side by side on the ribbed case, a pair of low ones behind; broad flat boards of bare metal under the steps
  for(const [x,d,h] of [[-.075,.945,.085],[.075,.945,.085],[-.075,1.110,.052],[.075,1.110,.052]])drum([x,1.068,d],'y',[[.046,0],[.040,.014],[.040,h*.6],[.058,h*.72],[.061,h*.86],[.054,h],[.040,h-.006],[.034,h-.030],[.0005,h-.032]],steel,CHROME,close?20:10);
  twin(()=>g.loft([[1.330,.120,.300,.372],[1.400,.230,.276,.400],[2.760,.230,.276,.396],[2.860,.170,.290,.384]].map(([d,w,b,t])=>({x:.560,z:dz(d),w,bot:b,top:t,e:4})),{seg:close?16:8,sub:1,c:cast,m:METAL}));
  // a shelf either side of the engine, down to the steps; a blue stripe along each cover
  twin(()=>{const xs=[.170,.330,.470],P=[paint,unprinted(ctx)];grid(g,range(close?6:3,t=>{const d=mix(.700,1.475,t);return xs.map((x,i)=>[x,.602-.018*i,dz(d)]);}),...P,true);grid(g,[.584,.430].map(y=>range(close?6:3,t=>[.470,y,dz(mix(.700,1.475,t))])),...P,false);
   if(hi)g.loft([[.830,.010,.690,.735],[.840,.020,.680,.745],[1.225,.020,.680,.745],[1.235,.010,.690,.735]].map(([d,w,b,t])=>({x:.232,z:dz(d),w:w+.05,bot:b-.012,top:t-.012,e:5})),{seg:close?12:8,sub:1,c:lin('#1c72d4'),m:enamel});});
 },lighter(steelies()),wall('#d2d2d1',.760,.165)),
 art(t){const s=start(t,{front:.735,wb:2.700,half:2.16,y:.70}),{plan,rear,rect,fill,cut,c,fit}=s,F='#efeef0',G='#8d9095';
  plan(()=>{rect(F,1.86,-.480,3.88,.480);
   c.save();c.translate(s.X(2.86),s.Y(0));c.rotate(Math.PI);c.translate(-s.X(2.86),-s.Y(0)); // (read from the right of the car)
   c.translate(s.X(2.92),s.Y(.03));c.scale(1.12,1.17);c.translate(-s.X(2.97),-s.Y(.055));
   const x=v=>2.86+v,slab=(col,a,b,d,e)=>fill(col,[x(a),b],[x(d),b],[x(d),e],[x(a),e]);
   // the plate: a grey field, black under it, a red strip, all in a white and a black line
   fill(K,[x(-.62),.365],[x(-.44),-.250],[x(.84),-.250],[x(.84),.365]);fill(F,[x(-.60),.352],[x(-.43),-.236],[x(.827),-.236],[x(.827),.352]);fill(G,[x(-.42),-.210],[x(.800),-.210],[x(.800),.060],[x(-.50),.060]);fill('#121317',[x(-.50),.060],[x(.800),.060],[x(.800),.235],[x(-.55),.235]);fill('#d3301f',[x(-.55),.235],[x(.800),.235],[x(.800),.328],[x(-.575),.328]);
   for(const [o,col] of [[.024,K],[.011,F]])fit('14',x(-.47),-.100,.360,.50,col,col,o,{slant:1,face:WIDE});fit('14',x(-.47),-.100,.360,.50,'#9b9ea3',null,0,{slant:1,face:WIDE});
   fit('TH ANNUAL',x(.42),-.150,.080,.62,K,null,0,{slant:1});
   // a red pennant of our own over the field
   s.form(F,[[x(-.20),-.075],[x(.05),-.105],[x(.40),-.070],[x(.70),-.100],[x(.86),-.010],[x(.80),.075],[x(.72),.025],[x(.40),.045],[x(.05),.030],[x(-.14),.060],[x(-.08),.010]]);s.form('#d3301f',[[x(-.16),-.066],[x(.05),-.088],[x(.40),-.054],[x(.69),-.082],[x(.836),-.008],[x(.80),.050],[x(.71),.008],[x(.40),.029],[x(.05),.014],[x(-.10),.040],[x(-.05),.002]]);
   fit('COLLECTORS',x(.36),-.022,.064,.56,F,null,0,{slant:1});
   fit('2000',x(.665),.092,.044,.18,F,null,0);fit("COLLECTOR'S CONVENTION",x(.20),.142,.046,.98,F,null,0);fit('IRVINE, CALIFORNIA',x(.34),.198,.042,.74,F,null,0);fit('OCTOBER 5TH - 8TH',x(.36),.282,.050,.72,F,null,0);
   c.restore();});
  rear(()=>{rect('#141417',-.115,.408,.115,.484);cut('NO. 14',0,.446,.046,'#dcdde0');});
 }};

// ---- a square-cut pick-up of 1975 in plated pink with a ribbed camper on its bed: dark flames along the doors and the bed, five-arm wheels, bright pipes ----
// (the donor stands on tall springs: its body comes down over road tyres, its cab and doors draw in as the casting's do; the bed grows by as much)
const LOW75=ramp([.40,.10],[.80,.205],[.87,.270],[1.235,.655],[1.715,1.030],[2.232,1.620],[2.6,1.98]),SEAT75=ramp([0,0],[1.24,1.24],[1.54,1.40],[2.596,2.30],[2.735,2.40],[3.27,3.27],[4.75,4.75],[6,6]);
const down75=bent(([x,y,d])=>[x,LOW75(y),SEAT75(d)]),CREAM75=[.80,.76,.64],BONE75=[.74,.74,.72];
const camper=(ctx,kit)=>{
 const {g,dz,hero,close,hi,far,twin,paint}=ctx,{C,CHROME,METAL,LENS,steel,grid,range,enamel}=kit,{rod}=clubTools(kit).shop(ctx),shell=lin('#e6dfcf'),coat=C(.36,.04,.32),shade=lin('#b9b1a0'),silver=lin('#b4b8bc'),frost=C(.32,.55,.40),room=C(.12,.05,.80),satin=C(.42,.1,.35);
 const D0=2.560,D1=5.235,W=.905,T=1.775,X=(x,y,d)=>[x,y,dz(d)],pit=.0925;
 const front=.150,back=.055,fall=(s,r)=>s>=r?0:r-Math.sqrt(Math.max(0,r*r-(r-s)**2));
 // sections from nose to tail: the roof in cross ribs, a round edge down to the side, then the side itself
 const ds=[...range(hero?6:close?4:hi?2:1,t=>[D0+front*(1-Math.cos(t*Math.PI/2)),0]),...(close?range(Math.floor((D1-back-D0-front)/pit)-1,t=>t).flatMap((t,i)=>{const d=D0+front+.02+i*pit;return hero?[[d,0],[d+.012,1],[d+.026,1],[d+.038,0]]:[[d,0],[d+.02,1],[d+.04,0]];}):hi?range(10,t=>[mix(D0+front+.05,D1-back-.05,t),0]):[]),...range(hi?3:1,t=>[D1-back*(1-Math.sin(t*Math.PI/2)),0])];
 const ring=([d,k])=>{const a=fall(d-D0,front),b=fall(D1-d,back),w=W-a*.55-b,top=T-a-b,r=.060,dip=k*.0105;
  return [...range(close?4:2,t=>{const x=t*(w-r);return X(x,top+.028*(1-t*t)-dip,d);}),...range(close?4:2,t=>{const q=(t*.96+.04)*Math.PI/2;return X(w-r+r*Math.sin(q),top-r+r*Math.cos(q)-dip*(1-t),d);}),X(w,1.20,d),X(w,d>4.80?.520:1.000,d)];};
 twin(()=>{
  grid(g,ds.map(ring),shell,coat);
  // its brow and its back wall, the end of the part that hangs behind the bed
  for(const [d,o] of [[D0+.0005,0],[D1-.0005,1]]){const q=ring([d,0]);grid(g,[q,q.map(([,y,z])=>[0,y,z])],shell,coat,!o);}
  grid(g,[[4.800,.520],[4.800,1.05]].map(([d,y])=>[0,W].map(x=>X(x,y,d))),shade,coat);grid(g,[4.800,D1-.03].map(d=>[0,W].map(x=>X(x,.521,d))),shade,coat);
  if(far)return;
  // the back of the bench in the cab, in the pale stuff of the seats
  grid(g,[[.66,2.040],[.95,2.085],[1.04,2.100],[1.11,2.112],[1.150,2.135],[1.155,2.180],[1.10,2.215],[.70,2.225]].map(([y,d])=>range(8,t=>X(mix(.045,.650,t),y-.012*(2*t-1)**4,d))),lin('#ded8cb'),C(.55,.03,.08),true);
  const at=(d,y,l=0)=>X(W+l,y,d),sheet=(pts,c,m,l)=>{const cx=pts.reduce((s,p)=>s+p[0],0)/pts.length,cy=pts.reduce((s,p)=>s+p[1],0)/pts.length,n=[...pts,pts[0]];grid(g,[n.map(p=>at(...p,l)),n.map(()=>at(cx,cy,l))],c,m,[1,0,0]);};
  const frame=(pts,w,c,m)=>{const n=[...pts,pts[0]],cx=pts.reduce((s,p)=>s+p[0],0)/pts.length,cy=pts.reduce((s,p)=>s+p[1],0)/pts.length,out=(p,k)=>{const a=p[0]-cx,b=p[1]-cy,l=Math.hypot(a,b);return [p[0]+a/l*k,p[1]+b/l*k];};grid(g,[[-.004,.002],[.2,.014],[.8,.014],[1.05,.001]].map(([k,l])=>n.map(p=>at(...out(p,k*w),l))),c,m);};
  // the long window of the side: a pane with a raked front, a square one behind; the room seen through them
  const round=(l,r,k=close?4:2)=>l.flatMap((p,i)=>{const a=l[(i+l.length-1)%l.length],b=l[(i+1)%l.length],to=q=>{const h=Math.hypot(q[0]-p[0],q[1]-p[1]);return [p[0]+(q[0]-p[0])*r/h,p[1]+(q[1]-p[1])*r/h];},u=to(a),v=to(b);return range(k,t=>[0,1].map(j=>(1-t)**2*u[j]+2*t*(1-t)*p[j]+t*t*v[j]));});
  const A=round([[2.985,1.655],[3.720,1.655],[3.720,1.245],[3.370,1.245]],.060),B=round([[3.775,1.655],[4.500,1.655],[4.500,1.245],[3.775,1.245]],.050),all=round([[2.905,1.682],[4.560,1.682],[4.560,1.218],[3.340,1.218]],.090);
  sheet(all,silver,frost,.0015);
  for(const p of [A,B]){sheet(p,lin('#a5987c'),room,.0025);if(hi)frame(p,.022,silver,frost);}
  if(hi){ // (a bunk's edge, a pink curtain, the far wall in more light)
   grid(g,[[1.560,1.62],[1.30,1.36]].map(([a,b])=>range(2,t=>at(mix(3.45,3.68,t),mix(a,b,t),.0035))),lin('#cdc1a6'),room);grid(g,[1.640,1.262].map(y=>[3.800,4.180].map(d=>at(d,y,.0035))),lin('#c6bb9f'),room);
   grid(g,range(close?8:3,t=>[[mix(4.21,4.17,Math.sin(t*Math.PI))+(t>.55?-.09*smooth((t-.55)/.3):0),mix(1.640,1.275,t)],[4.484,mix(1.640,1.275,t)]].map(p=>at(...p,.0038))),lin('#dd2f78'),room);
   frame(all,.012,silver,frost);
   for(let j=0;j<7;j++)grid(g,[-.014,.014].map(o=>[-.013,.013].map(q=>at(4.605+q,mix(1.655,1.265,j/6)+o,.002))),silver,frost);}
  // fine ribs along the side
  if(close)for(let j=0;j<(hero?20:10);j++){const y=.600+j*(hero?.0555:.111),run=(a,b)=>grid(g,range(1,t=>mix(a,b,t)).map(d=>[-.0028,.0028].map(o=>at(d,y+o,.0009))),shade,coat);
   if(y<1.0)run(4.815,D1-.06);else if(y>1.190&&y<1.700){run(D0+.13,y>1.55?2.86:2.98+(1.64-y)*.55);run(4.65,D1-.06);}else if(y<1.70)run(D0+.13,D1-.06);}
  // small amber lamps high on its corners
  for(const [a,b,y] of [[D0+.190,D0+.290,1.690],[D1-.160,D1-.055,1.690]])grid(g,[[y-.016,.001],[y-.012,.010],[y+.012,.010],[y+.016,.001]].map(([v,l])=>[a,b].map(d=>at(d,v,l))),[.80,.27,.02],LENS);
  // the bed steps up behind the cab
  grid(g,[[1.018,.012],[1.060,.010],[1.150,.004],[1.166,-.012],[1.166,-.080]].map(([y,l],i)=>[2.425,2.60,2.95,3.02+(4-i)*.045,3.10+(4-i)*.060].map(d=>X(.972+l,y,d))),paint,ctx.PAINT);
  // bright pipes under the sills, their ends kicked down and out ahead of the rear wheels
  rod([[.880,.215,1.330],[.930,.212,1.390],[.935,.212,2.60],[.940,.208,2.960],[.955,.165,3.100],[.985,.120,3.215]],.032,lin('#d2d0c8'),C(.26,.80,.30),hero?12:close?8:5);
 });
 if(far)return;
 // two hatches on the roof; a door with its window, a step and a pair of lamps behind
 for(const [x,d,w,l,h] of [[0,3.420,.340,.340,.036],[.130,4.560,.190,.200,.030]]){const y=T+.018;g.loft([[-l,.90],[-l+.02,.985],[l-.02,.985],[l,.90]].map(([o,k])=>({x,z:dz(d+o),w:2*w*k,bot:y-.02,top:y+h*(k>.95?1:.7),e:9})),{seg:close?16:8,sub:1,c:lin('#a9b1b6'),m:C(.42,.62,.25)});}
 const R=(x,y,l)=>X(x,y,D1+l),panel=(a,b,c,e,l,col,m)=>grid(g,[c,e].map(y=>[a,b].map(x=>R(x,y,l))),col,m,true);
 panel(-.360,.360,.600,1.640,.002,silver,frost);panel(-.340,.340,.620,1.620,.004,shell,coat);panel(-.235,.235,1.180,1.520,.006,silver,frost);panel(-.215,.215,1.200,1.500,.008,lin('#4a463c'),enamel);
 if(hi){panel(.265,.315,1.000,1.070,.010,steel,CHROME);for(const s of [-1,1]){panel(s*.74-.075,s*.74+.075,.640,.800,.004,silver,frost);panel(s*.74-.060,s*.74+.060,.655,.785,.010,[.52,.012,.014],kit.LIGHT);panel(s*.80-.045,s*.80+.045,1.660,1.686,.006,[.80,.27,.02],LENS);}
  g.loft([[D1-.02,.9],[D1+.13,1],[D1+.15,.96]].map(([d,k])=>({x:0,z:dz(d),w:1.70*k,bot:.436,top:.512,e:6})),{seg:close?16:8,sub:1,c:steel,m:CHROME});}
};
const front75=(ctx,kit)=>{const {front,g,close,hi,hero,far,twin,blob,prow,dz}=ctx,{C,CHROME,METAL,LENS,steel,grid,range}=kit,ink=[.012,.013,.015],satin=C(.42,.1,.35);
 twin(()=>{ // (in the donor's heights: it all comes down with the body)
  const Y=1.352,X=.752,ring=(rows,n)=>grid(g,rows.map(([r,l])=>range(n,t=>front(X+r*Math.cos(t*2*Math.PI),Y+r/.86*Math.sin(t*2*Math.PI),l))),steel,CHROME);
  blob(front,[[.634,1.176,1.528],[.872,1.176,1.528]],far?[.7,.72,.74]:ink,satin,.011,{n:4,across:2,r0:.012,r1:.012,rim:far?null:[.012,steel,CHROME,.024]});
  if(!far)ring([[.112,.012],[.108,.030],[.094,.032],[.088,.018]],hero?28:close?18:8);
  grid(g,[[.090,.020],[.060,.034],[.0005,.040]].map(([r,l])=>range(hero?24:close?14:8,t=>front(X+r*Math.cos(t*2*Math.PI),Y+r/.86*Math.sin(t*2*Math.PI),l))),[.80,.82,.84],LENS);
  const sec=[[.850,-.03],[.853,.055],[.872,.090],[.930,.106],[1.030,.104],[1.066,.088],[1.078,.055],[1.080,-.03]].filter((_,i)=>close||[0,1,3,4,6,7].includes(i));
  grid(g,range(close?14:hi?8:4,t=>{const u=1.030*t,q=.35+.65*smooth((1.036-u)/.05);return sec.map(([y,l])=>prow(u,y,l>0?l*q:l));}),steel,CHROME,true);
 });
};
const backwoods={wheel:{...bare},shape:{eye:-.42,crown:.62,trimming:['#ded8cb','#c9c2b2'],arches:[[.470,.429,.02,.98],[.470,.429,.02,.98]],hem:(d,open)=>Math.max(open,d<.30?.930:d>4.36?mix(.870,.905,smooth((d-4.36)/.28)):.870),
   tail:[[.890,.060],[.950,.028],[1.030,.012],[1.120,.004],[1.200,0],[1.640,0],[1.690,.008]]},
 drop:(p,c)=>p.every(([,y,d])=>d<-.042)&&p.some(q=>q[1]>1.145)||[BONE75,[.80,.80,.78],[.62,.62,.60]].some(q=>alike(c.slice(0,3),q))||p.every(([,y,d])=>y<1.145&&(d<.42||d>4.40))||inside(p,.96,1.4,1.55,2.0,1.45,1.85)||inside(p,.62,.885,1.165,1.540,-.1,.06)
  ||inside(p,0,.80,1.15,1.47,4.70,5)||inside(p,0,.86,0,1.05,.1,4.75)||inside(p,.62,.80,.4,1.32,.3,4.2)||p.every(q=>q[1]<.92)||inside(p,.80,1.1,1.15,1.52,4.70,5)||inside(p,0,.875,1.36,1.712,2.79,4.66)||p.every(([x,y,d])=>{if(x<.90||y<.70||y>1.40)return false;const r=[.770,3.755].map(a=>Math.hypot(d-a,y-.78));return r.some(q=>q>.485&&q<.590);})||alike(c.slice(0,3),[.86,.86,.84])&&p.every(([x,y])=>y<1.4&&x>1.05),
 after:several(front75,(ctx,kit)=>{recoat(ctx,0,(p,c)=>alike(c,CREAM75),ctx.paint,ctx.PAINT);const put=()=>{down75(ctx);const {v}=ctx.g;for(let k=0;k<v.length;k+=STRIDE)if(v[k+16]<.9&&v[k+6]<.01&&v[k+2]-ctx.G.z0<.50&&v[k+1]<.285)v[k+1]=.285;camper(ctx,kit);}; // (the tray under the nose ends with the bumper)
  if(ctx.hero)ctx.g.later=put;else put();},rims('redline',{cap:'#d3d6da'}),redline([0,1],{at:.60,w:.008,c:'#a3242a'})),
 bay:({g})=>{const f=g.later;delete g.later;f?.();}, // (once the bonnet is cut free the whole of it comes down)
 art(t){const s=start(t,{front:.770,wb:2.985,half:2.75,y:.82}),{flank,plan,stroke,form,oval}=s,F='rgba(134,0,36,.86)',L='#74123f',H='#e08ac0';
  // (places read off the photograph: along by the wheels, the door's seams and the tail, up by the sill, the opening's edge and the rail)
  const D=ramp([28,0],[232,.770],[365,1.400],[575,2.300],[600,2.400],[820,3.285],[922,3.755],[1172,4.750]),V=ramp([690,0],[630,.270],[545,.655],[465,1.030],[435,1.160]);
  const a=t=>t.split(' ').map(q=>q.split(',').map(Number)).map(([x,y])=>[D(20+x/3),V(440+y/3)]),b=t=>t.split(' ').map(q=>q.split(',').map(Number)).map(([x,y])=>[D(580+x/3),V(430+(y-670)/3)]);
  flank(()=>{
   const o={sheets:[a('96,524 94,450 100,380 118,320 145,280 180,258 240,250 310,256 330,240 310,205 420,196 900,190 1500,190 1745,196 1745,600 96,600')],
    tongues:[[b('30,890 200,868 330,835 460,838 640,866 800,884 920,874 1040,826'),.135],[b('30,1000 180,1004 330,960 470,925 620,940 760,950 900,920 1040,880 1250,868'),.115],[b('560,960 760,965 960,945 1110,962 1240,935 1360,872 1480,842 1640,834'),.120],
     [b('30,1075 170,1078 300,1030 430,1010 560,1026 700,1036'),.150],[b('30,1160 120,1150 230,1112 360,1106 500,1130 630,1168'),.105],[b('30,1210 180,1210 290,1190 360,1150'),.050]],
    drops:[[a('935,240 1060,250 1200,222 1330,200'),.080],[a('1275,238 1420,248 1600,232 1800,262'),.135],[a('1322,380 1420,368 1540,322 1680,318 1860,346'),.125],[a('1552,384 1650,390 1760,392 1880,408'),.100],[a('1468,478 1580,472 1700,484 1860,500'),.120],[a('1110,524 1300,516 1520,532 1760,520'),.050],
     [b('270,874 380,880 500,868 700,872'),.100],[b('660,925 760,940 860,925'),.075],[b('1076,905 1160,925 1260,900 1330,850'),.110],[b('365,1062 480,1064 580,1050 700,1052'),.095],[b('145,1146 280,1156 420,1150 600,1172'),.090]]};
   flames(s,o,{fill:'rgba(0,0,0,0)',edge:H,w:.017});flames(s,o,{fill:F,edge:L,w:.0085,rim:.011});
   oval('#5b6068',4.690,.790,.062,.036,'#8a1550',.010);oval('#8c9096',4.690,.790,.046,.024);
  });
  // paler flames over the lid
  plan(()=>{for(const k of [-1,1]){const o={tongues:[[[[.10,k*.16],[.42,k*.12],[.70,k*.20],[1.08,k*.14]],.17],[[[.10,k*.40],[.38,k*.44],[.62,k*.36],[.98,k*.42]],.18],[[[.10,k*.64],[.34,k*.60],[.60,k*.66],[1.10,k*.60]],.15]],drops:[]};flames(s,o,{fill:'rgba(150,10,70,.34)',edge:'rgba(116,18,63,.75)',w:.007});}});
 }};

export const TRIM={
 'cv-hwf34':ford32,
 'cv-glh78':willys,
 'cv-k3826':coupe36,
 'cv-85564':coupe40,
 'cv-22247':fat40,
 'cv-53961':vicky,
 'cv-k3816':cord,
 'cv-25442':ford46,
 'cv-25444':hollywoody,
 'cv-29253':coffin,
 'cv-y0596':backwoods,
};
