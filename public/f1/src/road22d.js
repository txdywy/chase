// The gasser of the 2022 Red Line Club releases, in the form of road26.js: a 1941 coupe with a white top, stood
// high on a straight axle, whose nose and wings tip forward in one piece off a blown V8.
// From the maker's photographs and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
// A curve through [d, y] points with level tangents at its ends (Catmull-Rom over uneven steps).
export const along=p=>d=>{
 if(d<=p[0][0])return p[0][1];if(d>=p.at(-1)[0])return p.at(-1)[1];
 const i=p.findIndex(q=>q[0]>=d)-1,h=p[i+1][0]-p[i][0],t=(d-p[i][0])/h;
 const m=k=>k<=0?(p[1][1]-p[0][1])/(p[1][0]-p[0][0]):k>=p.length-1?(p.at(-1)[1]-p.at(-2)[1])/(p.at(-1)[0]-p.at(-2)[0]):(p[k+1][1]-p[k-1][1])/(p[k+1][0]-p[k-1][0]);
 return (2*t**3-3*t*t+1)*p[i][1]+(t**3-2*t*t+t)*h*m(i)+(3*t*t-2*t**3)*p[i+1][1]+(t**3-t*t)*h*m(i+1);
};
// The bare V8 the hot rods of these files carry: block, wide ribbed covers, a blower on its manifold, belt drive.
// D is the middle of the block along the car, Y the height of the valley between its heads.
export function blownV8(kit,ctx,{shop},{D,Y,leads=[.012,.013,.015],magneto=[.55,.05,.02],belt=true}){
 const {C,CHROME,METAL,steel,rubber,enamel,range,grid,pair}=kit,{g,dz,hero,close,hi,far}=ctx,{rod,box,drum}=shop(ctx),chrome=[steel,CHROME],ink=[.010,.011,.013],satin=C(.42,.1,.35);
 const form=(rows,{e=4,seg=14}={})=>g.loft(rows.map(([d,w,bot,top])=>({x:0,z:dz(D+d),w,bot:Y+bot,top:Y+top,e})),{seg:far?6:hero?seg:close?10:hi?6:4,sub:1,c:steel,m:CHROME});
 box(0,Y-.200,D,.34,.30,.60,[.30,.31,.33],C(.36,.75,.1));form([[-.300,.25,-.140,0],[-.280,.29,-.150,.012],[.250,.29,-.150,.012],[.272,.25,-.140,0]],{e:5});
 form([[-.250,.200,0,.140],[-.230,.245,-.006,.154],[.205,.245,-.006,.154],[.225,.200,0,.140]],{seg:hero?22:14});
 if(hi)for(let j=0;j<(close?8:4);j++)box(0,Y+.074,D-.195+j*(close?.0550:.128),.266,.138,.013,...chrome);
 if(far)return;
 pair(g,()=>{
  const v=g.n;g.loft([[-.290,.130],[-.270,.160],[.240,.160],[.262,.130]].map(([d,w])=>({z:dz(D+d),x:0,w,top:.044,bot:-.044,e:3.6})),{seg:close?16:8,sub:1,c:steel,m:CHROME});if(close)for(let j=0;j<5;j++)g.box(-.045+j*.0225,.046,dz(D-.015),.007,.010,.43,...chrome);
  const a=-.62,co=Math.cos(a),sn=Math.sin(a);for(let i=v;i<g.n;i++){const o=i*17,x=g.v[o],y=g.v[o+1],nx=g.v[o+3],ny=g.v[o+4];g.v[o]=.270+x*co-y*sn;g.v[o+1]=Y-.056+x*sn+y*co;g.v[o+3]=nx*co-ny*sn;g.v[o+4]=nx*sn+ny*co;}
  if(close)for(let j=0;j<4;j++)rod([[.335,Y-.080,D-.215+j*.135],[.270,Y+.040,D-.170+j*.110],[.110,Y+.030,D+.290]],.0060,leads,rubber,4);
 });
 if(belt){
  drum([0,Y+.075,D-.290],'z',[[.0005,-.040],[.040,-.040],[.064,-.034],[.064,.030]],...chrome);drum([0,Y-.200,D-.300],'z',[[.0005,-.026],[.054,-.026],[.080,-.022],[.080,.045]],...chrome);
  pair(g,()=>grid(g,[[.067,Y+.079],[.083,Y-.200]].map(([x,y])=>[[x,y,dz(D-.324)],[x,y,dz(D-.266)]]),ink,rubber));
 }
 drum([0,Y+.040,D+.310],'y',[[.040,-.10],[.046,0],[.046,.046],[.030,.064],[.0005,.066]],magneto,enamel,14);
}
// A pipe that has taken colour from the heat: blue at the port, then violet, then bright.
export function burnt(kit,{hero,close,hi,g,dz},pts,r){
 if(!hi)return;const n=pts.length-1,tone=[[.10,.42,.80],[.24,.16,.72],[.50,.36,.70],[.62,.60,.66]],P=pts.map(([x,y,d])=>[x,y,dz(d)]);
 for(let i=0;i<n;i++)g.tube([P[i],P[i].map((v,k)=>mix(v,P[i+1][k],.5)),P[i+1]],r,r,{sides:hero?10:close?7:4,c:tone[Math.min(3,Math.round(i/Math.max(1,n-1)*3))],m:kit.C(.18,.92,.35)});
}

const DOORS=1.374,CUT=1.318;
// Down the middle: the bonnet, and the back from the roof to the hem. Half the width of the body and of the bonnet.
const TOP=along([[.02,1.165],[.08,1.196],[.30,1.220],[.60,1.246],[1.00,1.276],[1.33,1.298]]),HALF=along([[.012,.012],[.05,.085],[.14,.205],[.32,.320],[.65,.430],[1.00,.520],[1.33,.592]]);
const BACK=along([[2.40,1.700],[2.60,1.585],[2.77,1.430],[2.88,1.295],[3.00,1.226],[3.25,1.142],[3.58,.985],[3.76,.850],[3.88,.700],[3.96,.520],[4.000,.390],[4.3,-.40]]);
const CORE=along([[0,.250],[1.28,.250],[1.33,.640],[1.70,.672],[2.10,.688],[2.50,.676],[2.80,.640],[3.10,.585],[3.40,.530],[3.70,.480],[3.90,.440],[4.000,.410]]);
// Each wing: the line over its crown [station, height] from the bumper back, the edge of its opening from the same
// end, and how far out it stands.
const WING=[[[.030,.550],[.012,.620],[.010,.720],[.030,.830],[.075,.905],[.150,.955],[.330,1.002],[.590,1.018],[.850,1.004],[1.110,.925],[1.270,.760],[1.345,.570],[1.372,.410]],
 [[3.985,.430],[3.955,.520],[3.870,.640],[3.760,.752],[3.620,.856],[3.420,.965],[3.220,1.020],[3.050,1.000],[2.900,.890],[2.790,.745],[2.700,.570],[2.636,.395]]];
const OPEN=[[[.200,.545],[.215,.600],[.245,.665],[.300,.720],[.380,.760],[.480,.780],[.590,.782],[.700,.765],[.800,.715],[.880,.625],[.930,.520],[.950,.405]],
 [[3.690,.425],[3.678,.540],[3.620,.665],[3.520,.780],[3.390,.855],[3.230,.886],[3.070,.862],[2.940,.790],[2.840,.680],[2.780,.545],[2.764,.395]]];
const WIDE=[along([[0,.690],[.05,.765],[.14,.812],[.35,.836],[1.00,.836],[1.20,.815],[1.37,.750]]),along([[2.60,.740],[2.80,.815],[3.10,.850],[3.40,.850],[3.65,.815],[3.85,.740],[4.00,.650]])];
const skinAt=(d,x)=>{
 const w=CORE(d);x=Math.min(x,w-.05);
 if(d<2.4)return mix(.600,1.206,smooth((d-1.288)/.040));
 const y=mix(1.206,BACK(d+.42*x*x+.08*(x/w)**6),smooth((d-2.860+.10*(x/.6)**2)/.050));return Math.max(.470,Math.min(y,1.24));
};
export const SHAPES22D={
 willys:{
  thin:true,front:.577,length:4.000,crown:-.374,fairing:.05,crisp:.014,ownDoors:true,eye:.30,
  well:.30,sill:.365,flare:[0,.5,.6],sidewall:[0,0],shoulder:[.050,.045],
  arches:[[.008,-.200,0,1],[.008,-.200,0,1]],
  body:[0,.30,.577,.90,1.20,1.284,1.296,1.308,1.320,1.332,1.40,1.70,2.10,2.50,2.70,2.80,2.84,2.865,2.89,2.92,2.96,3.02,3.10,3.219,3.36,3.50,3.62,3.72,3.80,3.86,3.92,3.97,4.000].map(d=>[d,skinAt(d,0),skinAt(d,9),CORE(d)]),
  nose:[[.420,.020],[.500,0]],tail:[[.390,.020],[.440,.004],[.480,0]],sweep:[.010,.050],
  roof:[[1.42,1.402],[1.50,1.545],[1.58,1.650],[1.67,1.714],[1.82,1.750],[2.06,1.764],[2.30,1.728],[2.52,1.640],[2.68,1.520],[2.80,1.392]],pull:.050,
  cabin:{a:1.345,b:1.690,c:2.450,d:2.905,heel:1.262,base:.612,roof:.520,door:2.000,quarter:2.260,crown:.050,round:.130,blend:.26,margin:[.900,.600],trim:.014,drop:.420,header:.120,pillarless:true,closed:true,paint:'#f0eee9',pull:[.150,.080,-.010,-.090]},
  seat:2.060,trimming:['#b01822','#e8e4dc'],cuts:[[0,.10,.22,.36,.52,.68,.84,1],[0,.20,.46,.74,1]],columns:16,fan:2,
  bonnet:(d,x)=>skinAt(d,x),
  sideWidth(d,y,{w}){return w-.010+.014*smooth((d-1.33)/.1)*Math.exp(-(((y-.80)/.30)**2))-.020*smooth((.52-y)/.14)-.016*smooth((y-1.14)/.08);},
  hem:d=>d<1.30?.420:.368,floor:d=>d<1.30?.425:.375,
 },
};

export const WHEELS22D={
 // five spokes: broad and silver behind the big tyres, thin and gold in front
 willys:{count:5,width:.0300,lip:.030,twist:0,caliper:'#33363a',dish:.040,polished:true,bright:true,hub:true,taper:[1.20,.95,1.00,1.40],cap:'#a8abae',
  front:{count:5,width:.0190,lip:.018,twist:0,caliper:'#33363a',dish:.012,tone:'#f09a10',taper:[1.30,1.0,1.0,1.40],cap:'#b8bbbd'}},
};

export function features22d(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const tools=clubTools(kit),{dense}=forms26(kit),{branded}=parts26(kit);
 const satin=C(.42,.1,.35),deep=[.004,.005,.007],ink=[.010,.011,.013],clear=[.80,.81,.82],frost=[.60,.61,.62],silver=C(.34,.72,.20),white=[.86,.85,.82],WHITE=C(.2,.02,.85),chrome=[steel,CHROME];
 return {
 willys(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,rear,screen,pane,dz,line,twin,blob}=ctx,{rod,box,drum,tip}=tools.shop(ctx),shut=tint(paint,.15);
  const at=(x,y,d)=>[x,y,dz(d)],n1=close?(hero?28:15):hi?8:5;
  // ---- the wings, one half: a crown that rolls over into the side round the opening ----
  const wing=k=>{
   const n=hero?40:close?22:hi?8:6,p=WING[k],q=OPEN[k],X=along(p.map((v,i)=>[i,v[0]])),Y=along(p.map((v,i)=>[i,v[1]])),U=along(q.map((v,i)=>[i,v[0]])),V=along(q.map((v,i)=>[i,v[1]])),m=p.length-1,r=q.length-1;
   const rows=range(n,t=>{
    const i=t*m,d=X(i),y=Y(i),e=.03,dd=X(Math.min(m,i+e))-X(Math.max(0,i-e)),dy=Y(Math.min(m,i+e))-Y(Math.max(0,i-e)),l=Math.hypot(dd,dy),s=k?-1:1,nd=-dy/l*s,ny=dd/l*s;
    const xo=WIDE[k](d),xi=k?CORE(d)-.06:Math.max(0,HALF(d)*1.12-.050),valley=k?0:-.055*smooth((d-.10)/.30)*(1-smooth((d-1.10)/.2)),low=k?0:-.030*(1-smooth(d/.16));
    const pts=[[0,valley+low-.004],[.16,valley*.62+low*.7],[.34,valley*.16+low*.2],[.55,0],[.72,-.010],[.86,-.038],[.95,-.082],[1,-.145]].filter((_,j)=>hi||j%2===0||j===7).map(([u,o])=>at(mix(xi,xo,u),y+ny*o,d+nd*o)),z=pts.at(-1),d2=U(t*r),y2=V(t*r);
    return [...pts,...[.35,.70,1].filter((_,j)=>hi||j===2).map(v=>at(xo+.010*Math.sin(v*Math.PI)-.006*v,mix(z[1],y2,v),mix(z[2]-dz(0),d2,v))),at(xo-.026,y2+.004,d2),at(xo-.030,y2+.014,d2)];
   });
   grid(g,rows,paint,PAINT,k===1);if(!far)grid(g,rows.map(v=>{const w=v.at(-1);return [w,[k?.52:.45,w[1]+.01,w[2]]];}),shut,PAINT,k===0);
  };
  // ================= the nose: everything from here to ctx.frame tips forward =================
  const hood=(d,u)=>{const w=HALF(d),T=TOP(d),v=.78,b=(1-smooth((d-.30)/.60));if(u<=1){const a=u*Math.PI/2;return at(w*Math.sin(a)**.80,T-.170*(1-Math.cos(a)**.80),d);}const s=(u-1)/1;return at(w*(1+.30*b*s*s),mix(T-.170,v,s),d);};
  twin(()=>{
   wing(0);
   {const ds=[...range(close?6:3,t=>mix(.012,.14,t*t)),...range(hero?18:close?11:4,t=>mix(.14,CUT,t)).slice(1)],us=[...range(close?10:hi?6:3,t=>t),...range(close?5:2,t=>1+t).slice(1)],hole=.150;
    grid(g,ds.map(d=>us.map(u=>hood(d,u))),paint,PAINT,false);
    // (the cut-out round the scoop reads as a black collar on the lid)
    if(!far){const f=(x,d,l)=>{const w=HALF(d),a=Math.asin(Math.min(1,(x/w)**1.25)),p=hood(d,a/(Math.PI/2));return [p[0],p[1]+l,p[2]];};
     grid(g,range(close?10:4,t=>{const d=mix(.760,CUT-.004,t),h=hole*(1-.30*(1-smooth(t/.20)));return range(3,u=>f(u*h,d,.0045));}),ink,satin,false);
     g.tube([f(.002,.755,.004),f(.090,.760,.004),f(hole-.02,.80,.004),f(hole,.86,.004),f(hole,CUT-.01,.004)],.0085,.0070,{sides:close?6:4,c:paint,m:PAINT});
     // seam where the lid meets the wing, its catch
     if(hi)g.tube(range(8,t=>{const p=hood(mix(.20,1.29,t),1.55);return [p[0]+.004,p[1],p[2]];}),.0030,.0030,{sides:4,c:shut,m:seal});}}
   // Lamps: long silver bullets let into the wings, a frosted lens in each.
   {const o=[.612,.850,.050],prof=far?[[.0005,-.035],[.118,.02],[.100,.16]]:[[.112,-.012],[.124,.004],[.130,.040],[.126,.100],[.108,.180],[.070,.270],[.020,.330]];
    drum(o,'z',prof,frost,silver,n1);if(!far)drum(o,'z',[[.0005,-.052],[.040,-.049],[.074,-.036],[.094,-.016],[.112,-.010]],clear,LENS,n1);if(hi)drum(o,'z',[[.088,-.018],[.096,-.026],[.106,-.018],[.110,-.008]],...chrome,n1);}
   // Grille: a bright bar with rounded ends, slats standing on it.
   {const f=(x,y,l)=>at(x,y,.036+.050*(x/.36)**2-.016*Math.cos((y-.695)/.105*1.3)-l),b=[[0,.592,.798],[.290,.592,.798],[.335,.612,.780],[.352,.655,.740]];
    const Q=t=>{const i=Math.min(2,Math.floor(t*3)),s=t*3-i;return b[i].map((v,j)=>mix(v,b[i+1][j],s));};
    grid(g,range(close?14:5,t=>{const [x,y0,y1]=Q(t);return range(4,u=>f(x,mix(y0,y1,u),0));}),deep,grille,false);
    const N=close?14:hi?8:0;for(let j=0;j<N;j++){const x=(j+.5)*.345/N,k=x>.29?(x-.29)/.06:0,y0=.600+.050*k,y1=.790-.045*k;grid(g,[[-.0085,.002],[-.0060,.016],[.0060,.016],[.0085,.002]].map(([u,l])=>[y0,y0+.012,.695,y1-.012,y1].map((y,i)=>f(x+u*(close?1:1.7),y,i===0||i===4?.002:l))),[.74,.75,.76],silver,false);}
    if(hi)g.tube([...range(4,t=>f(.290*t,.590,.006)),f(.335,.610,.006),f(.354,.655,.006),f(.354,.740,.006),f(.335,.782,.006),...range(4,t=>f(.290*(1-t),.800,.006))],.0075,.0075,{sides:close?6:4,c:frost,m:silver});}
   // a black lip under the nose
   if(!far)grid(g,range(5,t=>{const x=.68*t;return [[.548,.032],[.520,.060],[.520,.140]].map(([y,d])=>at(x,y,d+.10*t**3));}),ink,satin,false);
  });
  ctx.frame=g.i.length;
  // ================= what stays: rear wings, doors, glass, engine, running gear =================
  twin(()=>{
   wing(1);
   const door=[[DOORS,1.200],[DOORS,.60],[1.392,.425],[1.420,.392],[2.270,.392],[2.300,.420],[2.318,.60],[2.330,1.200]];
   if(hi)line(side,close?dense(door,.10):door,.0052,shut,seal,.004);
   // a rolled edge under the white top, the sill below
   if(!far){grid(g,range(close?18:6,t=>{const d=mix(1.335,2.880,t);return [[1.222,.002],[1.216,.014],[1.204,.014],[1.198,.003]].map(([y,l])=>side(d,y,l));}),paint,PAINT,true);grid(g,[1.350,2.640].map(d=>[[.408,.002],[.404,.018],[.372,.020],[.362,.004]].map(([y,l])=>side(d,y,l))),paint,PAINT,true);}
   if(hi){rod([[side(2.170,1.105,.004)[0],1.105,2.170],[side(2.170,1.105,.034)[0],1.105,2.170],[side(2.060,1.108,.034)[0],1.108,2.060]],.0085,[.70,.42,.05],METAL,close?7:4);}
   // Side window: an arch cut into the white top, dark glass set back in a rolled rim.
   {const P=(d,y,l)=>{const q=pane(d,y);return [q[0]+l,q[1],q[2]];},O=t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a);return s>=0?[1.900+.310*Math.sign(c)*Math.abs(c)**.80,1.330+.236*s**.86]:[1.900+.310*Math.sign(c)*Math.abs(c)**.35,1.330-.030*(-s)**.5];},N=hero?40:close?24:hi?12:8,q=range(N,t=>O(t)),scale=([d,y],k)=>[1.900+(d-1.900)*(1+k/.31),1.400+(y-1.400)*(1+k/.14)];
    const lim=([d,y])=>[Math.max(1.46,Math.min(2.262,d)),Math.min(ctx.rail(d)[1]-.004,Math.max(1.245,y))];
    grid(g,q.map(p=>(hi?[[0,.002],[.006,.012],[.022,.013],[.055,.010],[.120,.009],[.200,.008]]:[[0,.010],[.060,.010],[.200,.008]]).map(([k,l])=>P(...lim(scale(p,k)),l))),white,WHITE,false);}
   // The windscreen: a wide pane with round corners in the same white shell.
   {const N=hero?26:close?16:hi?9:5,pw=(v,e)=>Math.sign(v)*Math.abs(v)**e,q=(a,k,e)=>[.450+pw(Math.sin(a),e)*mix(.330,.535,k),pw(Math.cos(a),e)*mix(.800,.985,k)];
    grid(g,range(N,t=>{const a=mix(-Math.PI/2,Math.PI/2,t);return (hi?[[0,.42,.001],[.05,.40,.012],[.18,.36,.013],[1,.16,.006]]:[[0,.42,.010],[1,.16,.008]]).map(([k,e,l])=>{const [v,u]=q(a,k,e),p=screen(0,unit(v),Math.max(0,u));return [p[0]+(u>.9?l*.5:0),p[1]+l*.6,p[2]-l*.8];});}),white,WHITE,false);}
   // Two small windows in the back like halves of an egg.
   {const back=(x,y,l=0)=>{let a=0,b=1,u=0;for(let k=0;k<6;k++){a=0;b=1;for(let j=0;j<14;j++){const m=(a+b)/2;if(screen(2,m,u)[1]>y)a=m;else b=m;}u=Math.min(.98,x/screen(2,a,1)[0]);}const p=screen(2,a,u),q=screen(2,Math.min(1,a+.02),u),r=screen(2,Math.max(0,a-.02),u),dy=q[1]-r[1],dd=q[2]-r[2],h=Math.hypot(dy,dd);return [x,p[1]+dd/h*l,p[2]-dy/h*l];};
    const N=hero?26:close?16:8,q=range(N,t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a);return [.170+(c>0?.158*c:.118*c*Math.abs(c)**-.45),1.470+.066*Math.sign(s)*Math.abs(s)**.85];});
    grid(g,[.02,.55,.98].map(k=>q.map(([x,y])=>back(.170+(x-.170)*k,1.470+(y-1.470)*k,.004))),[.018,.022,.028],C(.10,.05,.7),false);
    if(!far)grid(g,[[1.16,1.24,.000],[1.08,1.13,.010],[1.00,1.02,.010],[.94,.94,.004]].map(([a,b,l])=>q.map(([x,y])=>back(.170+(x-.170)*a,1.470+(y-1.470)*b,l))),white,WHITE,true);}
   // Tail: the lid's line, two small lamps in bright cups.
   {const tail=(x,y,l=0)=>{let a=2.95,b=3.999;for(let k=0;k<16;k++){const m=(a+b)/2;if(skinAt(m,x)>y)a=m;else b=m;}const e=.01,s=(skinAt(a+e,x)-skinAt(a-e,x))/(2*e),h=Math.hypot(1,s);return at(x,y+l/h,a-s/h*l);};
    if(hi)line(tail,close?dense([[0,1.215],[.36,1.200],[.385,1.150],[.388,.90],[.370,.72],[.320,.625],[.220,.585],[0,.575]],.06):[[0,1.215],[.36,1.200],[.388,.90],[.320,.625],[0,.575]],.0060,shut,seal,.004);
    const p=rear(.440,.560,0),z=Math.max(p[2]-dz(0),3.930);drum([.455,.560,z],'z',far?[[.045,-.03],[.0005,.02]]:[[.040,-.10],[.050,-.02],[.050,.010],[.042,.020],[.038,.012]],far?red:frost,far?LIGHT:silver,n1);if(!far)drum([.455,.560,z],'z',[[.040,.010],[.026,.026],[.0005,.032]],red,LIGHT,n1);}
   if(far)return;
   // ---- frame rails, tall coil shocks, the straight axle, four coloured pipes a side ----
   rod([[.300,.470,.180],[.300,.440,.80],[.330,.400,1.40],[.340,.390,2.60]],.038,ink,satin,close?6:4);
   rod([[0,G.rF,S.front],[G.trackF/2-.07,G.rF,S.front]],.030,...chrome,close?9:5);rod([[.300,G.rF+.025,.180],[.300,G.rF+.020,.577],[.300,G.rF+.040,1.050]],.014,ink,satin,4);
   if(hi){rod([[.420,G.rF+.02,.520],[.400,.660,.470]],.018,...chrome,7);if(close)for(let j=0;j<7;j++)drum([.418-.0022*j,.350+j*.038,.512-j*.005],'y',[[.026,-.006],[.032,0],[.026,.006]],[.70,.40,.06],METAL,10);}
   for(let j=0;j<4;j++)if(close||j%2===0)burnt(kit,ctx,[[.300,.905,.720+j*.130],[.400,.890,.750+j*.128],[.475,.780,.850+j*.110],[.545,.560,.985+j*.092],[.600,.330,1.085+j*.082]],close?.030:.036);
   if(close)for(let j=0;j<4;j++)drum([.604,.318,1.090+j*.082],'y',[[.027,-.004],[.0005,-.002]],deep,grille,8);
   rod([[.460,.385,3.190],[.400,.420,2.300]],.020,...chrome,close?7:4);
   tip(.300,.365,3.880,.034);
  });
  // ---- the engine, its tall injector and the wide pill of a scoop ----
  blownV8(kit,ctx,tools,{D:.930,Y:1.010});
  {const F=(rows,c,m,o)=>g.loft(rows.map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:o?.e||4})),{seg:far?8:hero?26:close?16:8,sub:1,c,m,...(o?.caps?{caps:o.caps}:{})});
   F([[.780,.190,1.160,1.262],[.795,.215,1.158,1.272],[1.080,.215,1.158,1.272],[1.095,.190,1.160,1.262]],...chrome,{e:5});
   F([[.730,.282,1.366,1.506],[.716,.300,1.352,1.520],[.728,.310,1.346,1.526],[.760,.292,1.352,1.518],[.800,.256,1.340,1.500],[1.120,.240,1.330,1.480],[1.180,.210,1.340,1.455],[1.190,.150,1.365,1.430]],...chrome,{e:3,caps:[false,true]});
   F([[.752,.268,1.372,1.500],[.756,.004,1.434,1.438]],deep,grille,{e:3});
   if(hi){F([[.830,.150,1.268,1.340],[1.060,.150,1.268,1.340]],...chrome,{e:5});for(let j=0;j<(close?5:3);j++)box(-.062+j*(close?.031:.062),1.487-.0,.965,.010,.014,.300,...chrome);}}
  if(!far){
   // the shell of the cooler between the rails, bulkhead, two hoses
   box(0,.720,.330,.46,.42,.060,ink,grille);if(hi){rod([[-.225,.940,.330],[.225,.940,.330]],.024,...chrome,8);rod([[-.120,.930,.350],[-.140,.940,.480],[-.080,.930,.620]],.024,ink,rubber,8);}
   box(0,.830,1.292,.98,.74,.012,ink,satin);
   rod([[-.60,G.rR,S.front+G.WB],[.60,G.rR,S.front+G.WB]],.046,ink,satin);drum([0,G.rR,S.front+G.WB+.05],'z',[[.140,-.10],[.140,.02],[.100,.070],[.0005,.090]],steel,METAL);
   box(0,.350,2.05,1.20,.020,1.40,ink,satin);
  }
  if(close){branded(ctx,1,'CHASER',.345,.052,.46,1.95);if(hero)branded(ctx,1,'CHASER',.345,.052,.46,-1.95);}
 },
 };
}

export function openers22d(kit,{carve}){
 const {tint}=kit;
 return {
 // Bonnet, wings and lamps tip forward together about the foot of the nose.
 willys(ctx,parts){
  const {paint,PAINT}=ctx,hinge=[7,0,.500,.110],back=r=>r[9]===kit.PAINTED&&r[12]>.84?[.010,tint(paint,.55),PAINT]:null;
  carve(ctx,[{pick:(c,t)=>t>=parts.features&&t<ctx.frame,hinge,back}],kit);
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES22D,wheels:WHEELS22D,features:features22d,openers:openers22d};
