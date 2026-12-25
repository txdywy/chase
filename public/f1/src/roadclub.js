// The cars of the 名车车库 inspired by the most sought-after RLC castings: their section tables, wheels
// and fascias, used by roadmodels.js like those of its own cars. Shapes are drawn by hand from the
// full-size cars' published dimensions and from looking at photographs of the cars and the castings.
// No scans, no third-party meshes or artwork, no badges or logos; the words on them are made up.
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;

// ---- section tables (metres; see CARS in roadmodels.js for the columns) ----
export const SHAPES={
 // A narrow-bodied air-cooled 911 under bolted-on arches: round front wings with the lamps leaning
 // back at their tips, a bonnet lying lower between them, a roof falling in one line to the tail.
 rwb:{
  front:.935,length:4.075,fairing:.075,crisp:.012,clearance:.026,valley:true,ownDoors:true,
  shoulder:[.075,.07],sill:.075,flare:[0,.5,.6],sidewall:[.012,.010],
  body:[[0,.488,.488,.862],[.10,.512,.512,.872],[.19,.522,.522,.872],[.235,.536,.566,.858],[.28,.556,.644,.838],[.33,.580,.706,.822],[.39,.606,.742,.812],[.47,.636,.766,.806],
   [.62,.680,.790,.803],[.80,.722,.808,.803],[.98,.760,.818,.803],[1.18,.806,.826,.801],[1.38,.846,.838,.798],[1.7,.858,.846,.797],[2.3,.866,.854,.798],[2.7,.880,.862,.800],
   [3.0,.900,.868,.803],[3.22,.890,.858,.803],[3.42,.852,.826,.800],[3.6,.782,.770,.792],[3.76,.712,.712,.780],[3.92,.662,.670,.762],[4.02,.594,.604,.748],[4.075,.552,.556,.736],[4.14,.498,.502,.72]],
  nose:[[.075,.022],[.095,.002],[.128,0],[.145,.018],[.165,.050],[.335,.050],[.358,.030],[.385,.012],[.42,.002],[.452,.004]],
  tail:[[.44,.030],[.455,.010],[.475,0],[.535,0],[.55,.012]],
  sweep:[.235,.10],
  roof:[[1.55,.950],[1.76,1.082],[1.97,1.172],[2.18,1.203],[2.40,0],[2.62,1.196],[2.88,1.132],[3.12,1.034],[3.32,.930]],pull:.22,
  cabin:{a:1.40,b:1.99,c:2.86,d:3.47,base:.672,roof:.505,door:2.62,quarter:3.13,crown:.048,round:.115,blend:.30,margin:[.93,.80],trim:.022,frame:true,lean:-.05},
  seat:2.36,trimming:['#1b1c21','#d9822b'],
  cuts:[[0,.04,.08,.12,.165,.215,.27,.33,.40,.48,.56,.62,.655,.685,.71,.84,1],[0,.09,.19,.31,.44,.57,.64,.70,.85,1]],
  shoulderAt(d){
   const fore=smooth((d-.21)/.16)*smooth((1.62-d)/.5),aft=smooth((d-2.65)/.45)*smooth((4.03-d)/.35);
   const end=1-smooth(d/.20);
   return [.075+.115*fore+.065*aft-.02*end,.07+.075*fore+.060*aft-.035*end-.025*smooth((d-3.9)/.17)];
  },
  // Each arch is a ring around its wheel: full width out to a hand's breadth beyond the tyre, then
  // rolling down into the wing. A step-out skirt joins the two along the sill.
  sideWidth(d,y,{w,t,axles}){
   const base=w+.012*Math.sin(Math.PI*t)-.022*t**3;let pod=0;
   axles.forEach(([a,r],k)=>{
    const rad=Math.hypot(d-a,Math.max(0,y-r)),amp=k?.184:.128;
    // (the front one runs out long towards the bumper, so the two meet in one sweep)
    const out=k?mix(.300,.355,smooth((d-a+.2)/.4)):mix(.395,.325,smooth((d-a+.35)/.35)),fade=k?.300:mix(.330,.250,smooth((d-a+.35)/.35));
    pod=Math.max(pod,amp*smooth((r+out-rad)/fade));
   });
   const [f,b]=axles,along=unit((d-f[0])/(b[0]-f[0]));
   const skirt=d>f[0]&&d<b[0]?mix(.122,.172,along)*smooth((.325-y)/.040):0;
   const bumper=d<.9?.060*smooth((.56-y)/.20)*smooth((d-.02)/.25)*smooth((.9-d)/.3):0;
   const p=.004+Math.abs(pod-skirt);
   const wide=(pod+skirt+p)/2-.002;
   return bumper?base+(wide+bumper+Math.hypot(wide-bumper,.022))/2-.011*smooth(bumper/.03):base+wide;
  },
  hem:(d,open)=>d>3.45&&open<=.0751?mix(.350,.440,smooth((d-3.56)/.2)):open,
  floor:d=>d>3.4?mix(.066,.33,smooth((d-3.42)/.2)):.066,
 },
 // A square-shouldered coupe on box flares: a flat bonnet in carbon with a raised vent, deep front
 // bumper with its own lip, a short high boot carrying a two-legged wing.
 r34:{
  front:.865,fairing:.10,crisp:.014,clearance:.024,ownDoors:true,rhd:true,
  shoulder:[.07,.055],sill:.150,flare:[0,.5,.6],sidewall:[.006,.006],
  body:[[0,.672,.676,.800],[.05,.700,.698,.822],[.12,.727,.716,.842],[.26,.756,.748,.852],[.45,.790,.784,.856],[.865,.858,.848,.854],[1.15,.902,.876,.848],[1.40,.936,.892,.842],[1.75,.945,.903,.838],
   [2.4,.950,.920,.836],[2.9,.960,.938,.838],[3.3,.982,.958,.842],[3.75,1.004,.972,.844],[4.1,1.010,.974,.838],[4.4,1.006,.966,.824],[4.54,.996,.954,.806],[4.6,.980,.938,.790]],
  nose:[[.150,.020],[.175,.010],[.215,.004],[.24,.012],[.42,.010],[.45,.002],[.535,0],[.552,.010],[.572,.030],[.615,.036]],
  tail:[[.185,.080],[.23,.045],[.29,.020],[.36,.004],[.48,0],[.592,0],[.612,.004],[.655,.032],[.80,.030],[.865,.034]],
  sweep:[.200,.085],
  roof:[[1.62,1.070],[1.84,1.200],[1.98,1.284],[2.10,1.310],[2.46,0],[2.82,1.321],[2.99,1.304],[3.20,1.222],[3.55,1.076]],pull:.07,
  cabin:{a:1.37,b:2.05,c:3.02,d:3.80,base:.742,roof:.565,door:2.80,quarter:3.27,crown:.034,round:.050,blend:.24,margin:[.915,.885],trim:.014,frame:true,frit:.915},
  seat:2.42,trimming:['#17181b','#c01a22'],
  lid:{start:.075,end:1.315,half:d=>.590+.075*smooth(d/.55)-.020*smooth((d-.9)/.4),c:'#16181b',carbon:true},
  cuts:[[0,.035,.08,.13,.19,.25,.32,.39,.46,.53,.60,.67,.73,.785,.835,.90,1],[0,.09,.19,.31,.44,.57,.68,.79,.88,1]],
  shoulderAt(d){const e=1-smooth(d/.26),b=1-smooth((4.6-d)/.3);return [.070-.022*e-.012*b,.055-.022*e-.010*b];},
  bonnet(d,x,{yc,yh,t,f}){
   const y=yc+(yh-yc)*f*f+.004*Math.sin(t*Math.PI);
   // the raised centre of the lid, and the shallow channel either side of it
   const along=smooth((d-.20)/.14)*(1-smooth((d-1.02)/.26));
   return y+.026*along*(1-smooth((x-.285)/.055))-.006*along*smooth((x-.33)/.05)*(1-smooth((x-.46)/.12));
  },
  // Box flares: the front one a blister round the wheel, the rear one drawn forward into the door.
  sideWidth(d,y,{w,t,axles}){
   let o=0;
   axles.forEach(([a,r],k)=>{
    const u=d-a,q=Math.hypot(u/(k&&u<0?1.75:k?1.30:1.22),Math.max(0,y-r)*(k?1.0:1.04)),R=r+(k?.315:.300);
    o=Math.max(o,(k?.050:.042)*smooth((R-.012-q)/(.175+(k?.12*smooth((-u-.25)/.35):0))));
    // the rolled edge round the opening
    const lip=Math.hypot(u,Math.max(0,y-r))-r-.024;o+=.009*Math.exp(-((lip/.022)**2))*smooth((y-.2)/.1);
   });
   const [f,b]=axles,skirt=d>f[0]&&d<b[0]?.046*smooth((.300-y)/.030)*smooth((d-f[0]-f[1]-.03)/.10):0;
   // the crease through the door, sharp above and fading below, and the undercut that lightens the sill
   const c=y-mix(.500,.560,unit((d-1.3)/1.6)),line=(c>0?.013*Math.exp(-c/.045):.013*Math.exp(-((c/.030)**2)))*smooth((d-1.22)/.2)*smooth((3.05-d)/.3)
    -.014*Math.exp(-(((y-.385)/.060)**2))*smooth((d-1.25)/.2)*smooth((3.10-d)/.25);
   const step=d>4.0?.012*smooth((.606-y)/.05)*smooth((d-4.02)/.14):0;
   return w-.012*(1-Math.sin(Math.min(1,t*1.6)*Math.PI/2))-.018*t**4+Math.max(o,skirt)+line+step;
  },
 },
 // A mid-fifties two-door sedan stood up on a straight front axle: tall round-cornered glasshouse,
 // hooded lamps on the wing tips, front arches cut high, and no bonnet at all over the engine.
 gasser:{
  front:.72,length:4.79,fairing:.12,crisp:.016,ownDoors:true,eye:.345,
  shoulder:[.105,.080],sill:.40,flare:[0,.5,.6],
  arches:[[.455,.118,.095,.985],[.385,-.002,.03,.955]],
  body:[[0,1.066,1.074,.835],[.04,1.100,1.106,.876],[.12,1.126,1.130,.908],[.35,1.140,1.142,.925],[.72,1.147,1.149,.932],[1.40,1.152,1.150,.932],[1.9,1.140,1.140,.930],[2.55,1.116,1.120,.930],
   [2.85,1.104,1.112,.934],[3.25,1.104,1.104,.938],[3.76,1.104,1.092,.938],[4.2,1.076,1.074,.932],[4.52,1.034,1.060,.920],[4.70,.994,1.050,.902],[4.79,.955,1.028,.885]],
  nose:[[.565,.060],[.590,.018],[.625,.004],[.665,.024],[.70,.044],[.80,.046],[.86,.030],[.93,.014],[.99,.010]],
  tail:[[.465,.085],[.52,.045],[.60,.016],[.72,.004],[.86,0],[.94,.010]],
  sweep:[.055,.060],
  roof:[[1.63,1.330],[1.73,1.462],[1.82,1.516],[1.98,1.536],[2.35,0],[2.80,1.535],[3.06,1.500],[3.28,1.424],[3.44,1.325],[3.60,1.205]],pull:.07,
  cabin:{a:1.50,b:1.83,c:3.32,d:3.74,base:.775,roof:.655,door:2.68,quarter:3.46,crown:.078,round:.125,blend:.30,margin:[.955,.945],trim:.030,paint:'#eeebe4',frit:1.128,chrome:true,pull:[.215,.045,-.070,-.150]},
  seat:2.42,trimming:['#1c1a1e','#d43a8a'],
  lid:{start:.100,end:1.36,half:d=>.545+.055*smooth((d-.1)/.9),open:.56},
  cuts:[[0,.05,.10,.15,.21,.28,.36,.44,.52,.60,.67,.74,.80,.86,.91,.95,1],[0,.09,.19,.31,.44,.57,.68,.79,.88,1]],
  bonnet(d,x,{w,yc,yh,t,f}){
   // ahead of the well only the wings stand up; between them the grille's top rail lies low
   if(d<.101&&x<.52)return .950;
   return yc+(yh-yc)*f*f+.010*Math.sin(t*Math.PI)*(d>1.4?1:0)+(d>3.8?-.014*smooth((d-3.8)/.4)*(1-f):0);
  },
  sideWidth(d,y,{w,t,axles}){
   const [f,b]=axles;let o=0;
   // a rolled lip round each opening, a soft crown through the doors, tucked under at the sill
   for(const [a,cy,R,k] of [[f[0],f[1]+.118,.455,.022],[b[0],b[1],.385,.016]]){const q=Math.hypot(d-a,Math.max(0,y-cy))-R;o=Math.max(o,k*Math.exp(-((q/.085)**2)));}
   const crown=.016*Math.sin(Math.PI*Math.min(1,t*1.15)),fin=d>3.4?-.012*smooth((d-3.3)/1.0)*Math.exp(-(((y-.90)/.10)**2)):0;
   return w-.004+crown+o+fin-.030*t**4;
  },
  hem:(d,open)=>Math.max(open,d<.75?.565:d<3.6?mix(.446,.382,unit((d-1.2)/2)):mix(.405,.465,smooth((d-4.0)/.6))),
  floor:d=>d<.75?.55:d<3.6?mix(.436,.372,unit((d-1.2)/2)):mix(.395,.455,smooth((d-4.0)/.6)),
 },
};

// ---- wheels (see RIMS in roadmodels.js) ----
export const WHEELS={
 rwb:{count:6,width:.026,lip:.030,twist:0,caliper:'#b9912f',dish:.070,polished:true,matt:true,hub:true,taper:[.80,.82,1.06,1.30],
  front:{count:6,width:.026,lip:.026,twist:0,caliper:'#b9912f',dish:.034,polished:true,matt:true,hub:true,taper:[.80,.82,1.06,1.30]}},
 r34:{count:5,width:.031,lip:.018,twist:0,caliper:'#b3161c',dish:.014,matt:true,cap:'#c8161d',taper:[.86,.84,.94,1.22]},
 gasser:{count:5,width:.030,lip:.020,twist:0,dish:.030,polished:true,hub:true,taper:[1.0,1.35,2.0,2.35],
  front:{count:5,width:.030,lip:.020,twist:0,dish:.012,polished:true,hub:true,taper:[1.0,1.35,2.0,2.35]}},
};

// Single-stroke capitals on a 4 by 6 grid, for lettering cut from thin strips.
const F={A:[[0,6,2,0,4,6],[.8,4,3.2,4]],B:[[0,0,0,6,3,6,4,5,4,4,3,3,0,3],[0,0,3,0,3.8,1,3.8,2,3,3]],C:[[4,1,3,0,1,0,0,1,0,5,1,6,3,6,4,5]],D:[[0,0,0,6,3,6,4,5,4,1,3,0,0,0]],E:[[4,0,0,0,0,6,4,6],[0,3,3,3]],F:[[4,0,0,0,0,6],[0,3,3,3]],
  G:[[4,1,3,0,1,0,0,1,0,5,1,6,3,6,4,5,4,3,2.4,3]],H:[[0,0,0,6],[4,0,4,6],[0,3,4,3]],I:[[2,0,2,6]],K:[[0,0,0,6],[4,0,0,3.4],[1.2,2.6,4,6]],L:[[0,0,0,6,4,6]],M:[[0,6,0,0,2,3,4,0,4,6]],N:[[0,6,0,0,4,6,4,0]],O:[[1,0,3,0,4,1,4,5,3,6,1,6,0,5,0,1,1,0]],P:[[0,6,0,0,3,0,4,1,4,2.4,3,3.4,0,3.4]],
  R:[[0,6,0,0,3,0,4,1,4,2.2,3,3.2,0,3.2],[2.2,3.2,4,6]],S:[[4,1,3,0,1,0,0,1,0,2.2,1,3,3,3,4,3.8,4,5,3,6,1,6,0,5]],T:[[0,0,4,0],[2,0,2,6]],U:[[0,0,0,5,1,6,3,6,4,5,4,0]],V:[[0,0,2,6,4,0]],W:[[0,0,1,6,2,2,3,6,4,0]],Y:[[0,0,2,3,4,0],[2,3,2,6]],Z:[[0,0,4,0,0,6,4,6]],
  0:[[1,0,3,0,4,1,4,5,3,6,1,6,0,5,0,1,1,0]],1:[[1,1,2,0,2,6]],2:[[0,1,1,0,3,0,4,1,4,2,0,6,4,6]],3:[[0,.8,1,0,3,0,4,1,4,2.2,3,3,1.4,3],[3,3,4,3.8,4,5,3,6,1,6,0,5.2]],4:[[3,6,3,0,0,4,4,4]],5:[[4,0,0,0,0,2.6,3,2.6,4,3.6,4,5,3,6,1,6,0,5.2]],6:[[4,.8,3,0,1,0,0,1,0,5,1,6,3,6,4,5,4,3.6,3,2.8,0,2.8]],9:[[0,5.2,1,6,3,6,4,5,4,1,3,0,1,0,0,1,0,2.4,1,3.2,4,3.2]],'-':[[.8,3,3.2,3]],X:[[0,0,4,6],[4,0,0,6]],J:[[4,0,4,5,3,6,1,6,0,5,0,4]],7:[[0,0,4,0,1.4,6]],8:[[1,3,0,2.2,0,1,1,0,3,0,4,1,4,2.2,3,3,1,3,0,3.8,0,5,1,6,3,6,4,5,4,3.8,3,3]]};

// Small parts the feature functions share (also those of roadicons.js and roadopen.js).
export function clubTools({grid,range,steel,CHROME,METAL,LENS,black,grille}){
 const clear=[.78,.79,.80];
 // Lettering cut from strips and laid on a surface: at(x, y, lift) with x, y in metres round the middle.
 const letters=(g,at,text,cx,cy,w,h,col,mat,{lift=.004,pen=.13,gap=1.45,flip=false}={})=>{
  const n=text.length,cw=w/(n*gap-(gap-1)),k=cw/4,q=h/6,r=pen*h/2;
  [...text].forEach((ch,i)=>{for(const s of F[ch]||[]){
   const pts=[];for(let j=0;j<s.length;j+=2)pts.push([cx-w/2+i*cw*gap+s[j]*k,cy+h/2-s[j+1]*q]);
   for(let j=1;j<pts.length;j++){
    const [a,b]=[pts[j-1],pts[j]],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,ux=(b[0]-a[0])/l*r,uy=(b[1]-a[1])/l*r;
    const e=[a[0]-ux*.7,a[1]-uy*.7],f=[b[0]+ux*.7,b[1]+uy*.7],m=[(e[0]+f[0])/2,(e[1]+f[1])/2];
    grid(g,[e,m,f].map(p=>[at(p[0]-uy,p[1]+ux,lift),at(p[0]+uy,p[1]-ux,lift)]),col,mat,flip);
   }
  }});
 };
 // A small domed bolt head on a surface.
 const stud=(g,at,u,v,r,col,mat,n=6)=>{
  const s=g.n,i=g.i.length,mid=g.add(at(u,v,r*.55),[0,1,0],col,mat);
  const ring=Array.from({length:n},(_,k)=>g.add(at(u+r*Math.cos(k*2*Math.PI/n),v+r*Math.sin(k*2*Math.PI/n),.0008),[0,1,0],col,mat));
  for(let k=0;k<n;k++)g.tri(mid,ring[k],ring[(k+1)%n]);
  g.smooth(s,i);
 };
 // Anything turned about a tilted axis: frame(origin, axis) -> (radius, along, angle) -> point.
 const turned=(o,ax)=>{
  const l=Math.hypot(...ax),z=ax.map(v=>v/l),x0=[z[2],0,-z[0]],xl=Math.hypot(...x0),x=x0.map(v=>v/xl);
  const y=[z[1]*x[2]-z[2]*x[1],z[2]*x[0]-z[0]*x[2],z[0]*x[1]-z[1]*x[0]];
  return (r,h,a)=>o.map((v,k)=>v+r*(Math.cos(a)*x[k]+Math.sin(a)*y[k])+h*z[k]);
 };
 const spin=(g,at,profile,n,c,m)=>grid(g,range(n,t=>profile.map(([r,h])=>at(r,h,t*2*Math.PI))),c,m);
 // Tools bound to one car at one level of detail.
 const shop=ctx=>{
  const {g,hero,close,hi,dz}=ctx;
  const rod=(pts,r,c=steel,m=CHROME,sides)=>g.tube(pts.map(([x,h,d])=>[x,h,dz(d)]),r,r,{sides:sides||(hero?12:close?8:hi?5:4),c,m,up:[0,1,0]});
  const drum=(o,axis,prof,c=steel,m=CHROME,n)=>g.lathe([o[0],o[1],dz(o[2])],prof,{axis,segs:n||(hero?28:close?18:hi?10:6),c,m});
  const box=(x,y,d,w,h,l,c=steel,m=CHROME)=>g.box(x,y,dz(d),w,h,l,c,m);
  // A blade with a rounded face along a path in plan: [x, d] points, section [height, out].
  const bar=(path,sec,c,m)=>grid(g,path.map(([x,d],i)=>{
   const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,nd=(b[0]-a[0])/l;
   return sec.map(([y,o])=>[x+nx*o,y,dz(d+nd*o)]);
  }),c,m);
  // An open-ended pipe pointing straight back.
  const tip=(x,y,d,r,c=steel,m=METAL)=>{
   const n=hero?28:close?20:hi?14:8;
   drum([x,y,d],'z',[[r,-.20],[r,0],[r*.80,0],[r*.80,-.05]],c,m,n);
   drum([x,y,d],'z',[[r*.81,-.026],[.0005,-.028]],black,grille,n);
  };
  // A round lamp set in a surface: bezel, reflector and a domed lens about a tilted axis.
  const lamp=(o,ax,r,{ring=steel,ringM=CHROME,c=clear,m=LENS,out=.022,bucket=.05,shell=null}={})=>{
   const at=turned([o[0],o[1],dz(o[2])],ax),n=close?(hero?34:20):hi?12:7;
   if(ctx.far){spin(g,at,[[r,0],[.0005,out]],n,c,m);return at;}
   if(shell)spin(g,at,[[r*1.20,-bucket],[r*1.18,-.012],[r*1.08,.006]],n,shell,ctx.PAINT);
   spin(g,at,[[r*1.12,shell?-.004:-bucket],[r*1.13,.004],[r*1.06,.012],[r*.97,.004]],n,ring,ringM);
   spin(g,at,[[r*.98,.003],[r*.78,.003+out*.55],[r*.42,.003+out*.9],[.0005,.003+out]],n,c,m);
   return at;
  };
  return {rod,drum,box,bar,tip,lamp};
 };
 return {letters,stud,turned,spin,shop};
}

export function clubFeatures(kit){
 const {C,GLASS,LIGHT,LENS,CARBON,WING,CHROME,METAL,black,dark,lamp,amber,grey,steel,red,smoke,mesh,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const white=[.80,.79,.76],satin=C(.42,.1,.35);
 const {letters,stud,turned,spin}=clubTools(kit);

 return {
 rwb(ctx){
  const {g,hero,close,hi,far,paint,PAINT,B,front,rear,bonnet,side,dz,band,patch,line,twin,wrap,blob,prow,stern,screen,G,S}=ctx;
  const shut=tint(paint,.16),frame=C(.3,.05,.6),ceramic=C(.5,0,.25);
  twin(()=>{
   // Front apron: a long slot between two square ducts, turn signals above them, a bolted-on lip.
   blob(front,[[-.02,.186,.312],[.30,.186,.312],[.345,.196,.302]],black,grille,.004,{n:12,across:3,r0:0,r1:.012,rim:[.006,tint(paint,.4),PAINT,.006]});
   blob(front,[[.51,.212,.326],[.70,.216,.326]],black,grille,.004,{n:8,across:3,r0:.012,r1:.012,rim:[.006,tint(paint,.4),PAINT,.006]});
   blob(front,[[.485,.382,.452],[.71,.384,.450]],amber,LENS,.007,{n:10,across:3,r0:.02,r1:.02,rim:[.005,shut,PAINT,.006]});
   if(!far){
    if(hi)for(let j=0;j<3;j++)band(front,0,.325,.214+j*.031,.219+j*.031,grey,grille,.008,6);
    blob(front,[[-.02,.205,.228],[.050,.205,.228]],dark,rubber,.018,{n:6,across:2,r0:0,r1:.02});
   }
   if(hero)for(let j=0;j<13;j++)stud(g,prow,.03+j*.066,.112,.007,grey,METAL);
   // Lamps: a round bucket leaning back at the tip of each wing, a clear bowl and a taped cross.
   const o=[.614,.642,dz(.318)],at=turned(o,[.10,.50,-1]),n=close?36:hi?14:8;
   spin(g,at,[[.112,-.16],[.107,-.03],[.103,.012],[.098,.018]],n,paint,PAINT);
   spin(g,at,[[.098,.018],[.094,.021],[.090,.018]],n,close?steel:grey,close?CHROME:METAL);
   spin(g,at,[[.090,.017],[.072,.030],[.045,.039],[.0004,.043]],n,[.62,.65,.67],LENS);
   if(!far)for(const s of [1,-1]){
    const bar=t=>{const u=-.088+.176*t,h=.044-.026*(u/.09)**2+.002;return [-1,1].map(k=>{const x=u*.72+k*.0062*.72,y=s*(u*.70-k*.0062*.70);return at(Math.hypot(x,y),h,Math.atan2(y,x));});};
    grid(g,range(hi?6:2,bar),black,rubber);
   }
   if(!far){
    // Bonnet lid, cowl louvres, pins, the shut lines of the doors.
    line(bonnet,[[1.352,0],[1.352,.40],[1.33,.485],[1.24,.500],[.90,.470],[.55,.425],[.33,.395],[.268,.35],[.250,.27],[.246,0]],.003,shut,seal,.002);
    if(close){
     stud(g,bonnet,.44,.335,.012,steel,CHROME,8);
     line(side,[[1.535,.772],[1.512,.68],[1.500,.55],[1.503,.42],[1.525,.362],[1.57,.345],[2.29,.345],[2.355,.375],[2.43,.50],[2.51,.65],[2.555,.772]],.0036,shut,seal,.003);
    }else if(hi)line(side,[[1.535,.772],[1.50,.55],[1.525,.362],[2.29,.345],[2.43,.50],[2.555,.772]],.0036,shut,seal,.004);
    patch(side,[[2.355,.722,.728],[2.38,.712,.738],[2.47,.712,.738],[2.50,.720,.732]],black,rubber,.010,2);
    if(hi)line(side,[[1.47,.336],[1.8,.334],[2.50,.332]],.0030,shut,seal,.004);
    if(hero){
     for(let j=0;j<9;j++)stud(g,side,1.46+j*.135,.306,.0075,grey,METAL);
     // Bolts round the back edge of each arch.
     for(const [a,r,q,k0,k1,k] of [[S.front,G.rF,.262,.10,.92,8],[S.front+G.WB,G.rR,.292,.08,.92,9]])for(let j=0;j<=k;j++){
      const th=Math.PI*mix(k0,k1,j/k),u=a-Math.cos(th)*(r+q),v=r+Math.sin(th)*(r+q);
       if(v<B(u).yh-S.shoulderAt(u)[1]-.02)stud(g,side,u,v,.0065,grey,METAL);
     }
    }
    // Black teardrop mirrors on short stalks.
    const mz=1.80,mh=.925,mx=.79;
    g.tube([[.655,mh-.075,dz(mz+.05)],[mx-.05,mh-.02,dz(mz+.01)]],.017,.013,{sides:hi?6:4,c:black,m:rubber});
    g.loft([[-.115,.03,.012],[-.075,.115,.044],[-.01,.158,.062],[.045,.160,.062],[.05,.150,.056]].map(([v,w,r])=>({z:dz(mz+v),x:mx,w,top:mh+r,bot:mh-r,e:2.3})),{seg:close?18:8,sub:close?3:1,c:black,m:C(.25,.05,.6)});
    if(hi)grid(g,range(12,t=>[.0004,1].map(q=>[mx+q*.070*Math.cos(t*2*Math.PI),mh+q*.050*Math.sin(t*2*Math.PI),dz(mz+.052)])),steel,CHROME,true);
    // Riveted plastic side window with its sliding pane.
    if(close){
     const pane=(z,y,l=0)=>{const p=ctx.pane(z,y);return [p[0]+l,p[1],p[2]];};
     const box=[[2.085,.935],[2.085,1.045],[2.215,1.045],[2.215,.935],[2.085,.935]];
     for(let j=1;j<box.length;j++){const [a,b]=[box[j-1],box[j]];const v=a[0]===b[0];grid(g,range(3,t=>[-1,1].map(k=>pane(mix(a[0],b[0],t)+(v?k*.006:0),mix(a[1],b[1],t)+(v?0:k*.006),.006))),dark,rubber);}
     if(hero)for(let j=0;j<8;j++)stud(g,(z,y,l)=>pane(z,y,l+.002),1.80+j*.095,.888,.006,steel,METAL,5);
    }
   }
   // One red strip of lamps across the tail, a clear lens let into each side.
   blob(stern,[[-.02,.462,.538],[.60,.462,.538],[.80,.462,.537],[.845,.466,.533]],red,LIGHT,.008,{n:30,across:3,r0:0,r1:.02,rim:[.004,black,seal,.007]});
   if(!far){
    blob(stern,[[.405,.466,.534],[.475,.466,.534]],[.72,.74,.76],LENS,.014,{n:6,across:2,r0:.003,r1:.003});
    if(hi)for(const x of [.30,.60,.70])band(stern,x,x+.005,.466,.534,smoke,LENS,.013,1);
    line(bonnet,[[3.50,.50],[3.62,.50],[3.80,.505],[3.96,.51],[4.035,.505]],.003,shut,seal,.002);
   }
   // The haunch intake ahead of the rear arch.
   if(hi)line(bonnet,[[3.02,.700],[3.18,.690],[3.36,.662]],.003,shut,seal,.002);
  });
  // The sunstrip across the top of the windscreen.
  const glassAt=(t,u,l)=>{const p=screen(0,t,Math.abs(u));return [Math.sign(u||1)*p[0],p[1]+l,p[2]-l*.6];};
  if(!far){
   grid(g,range(close?4:2,t=>range(close?16:8,u=>glassAt(mix(.735,.968,t),mix(-.925,.925,u),.006))),white,enamel);
   if(hi)letters(g,(x,y,l)=>glassAt(.852+y,-x,.006+l),'KATZENWELT',0,0,1.26,.112,[.02,.02,.022],enamel,{pen:.25,gap:1.4});
  }
  ctx.tail=[g.i.length];
  // The tea-tray tail: a tray of louvres inside a rolled lip, its corners swept up to carry the wing.
  const lobe=x=>smooth((Math.abs(x)-.415)/.10);
  const shell=x=>{
   const k=lobe(x),lip=.965+.115*k-.012*Math.cos(Math.min(1,Math.abs(x)/.42)*Math.PI/2);
   return [[3.44,.835],[3.44,.862],[3.50,.905+.045*k],[3.60,.925+.095*k],[3.67,.918+.120*k],[3.80,.915+.135*k],[3.95,.922+.150*k],[4.03,.942+.142*k],[4.085,lip],[4.125,lip+.004],[4.150,lip-.022],[4.146,lip-.075],[4.110,.840+.045*k],[4.060,.755+.02*k],[4.025,.690],[3.998,.604],[3.90,.600],[3.80,.660],[3.62,.745],[3.44,.835]];
  };
  // Stations straight across, then round the corner of a thick casting (radius .055) at each side.
  const flat=far?2:hero?13:close?8:4,bend=far?1:hero?7:close?5:hi?3:2,half=[...range(flat,t=>[.562*t,1]).slice(1),...range(bend,t=>[.562+.052*Math.sin(t*Math.PI/2),Math.cos(t*Math.PI/2)]).slice(1)];
  const stations=[...half.map(([x,q])=>[-x,q]).reverse(),[0,1],...half];
  // (rounded profile: the controls above joined by a spline, denser on the close mesh)
  const dense=hero?3:close?2:1,cat=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
  grid(g,stations.map(([x,q])=>{
   const P=shell(x).map(([d,y])=>[d,y]),n=P.length-1,cz=3.86,cy=.86,out=[];
   for(let i=0;i<n;i++)for(let k=0;k<dense;k++){
    const [d,y]=[0,1].map(m=>cat(P[i?i-1:n-1][m],P[i][m],P[i+1][m],P[(i+2)>n?1:i+2][m],k/dense));
    // the corner pulls the outline in by its own radius, not towards a point
    const l=Math.hypot(d-cz,y-cy)||1,in_=.052*(1-q);out.push([x,y-(y-cy)/l*in_,dz(d-(d-cz)/l*in_)]);
   }
   return out.slice(0,15*dense+1); // (the rest lies under the lid)
  }),paint,PAINT,true);
  for(const s of [-1,1]){const x=s*.614,row=shell(x).map(([d,y])=>{const l=Math.hypot(d-3.86,y-.86)||1;return [x,y-(y-.86)/l*.052,dz(d-(d-3.86)/l*.052)];});
   // a flat side: strips between the upper and the lower edge of the outline
   const top=row.slice(1,10),low=row.slice(10).reverse(),at=(e,t)=>{const i=Math.min(e.length-2,Math.floor(t*(e.length-1))),f=t*(e.length-1)-i;return e[i].map((v,k)=>mix(v,e[i+1][k],f));};
   grid(g,range(far?3:12,t=>[at(top,t),at(low,t)]),paint,PAINT,s<0);}
  const tray=(d,x,l=0)=>{const P=shell(x);let i=1;while(P[i][0]<d)i++;const [a,b]=[P[i-1],P[i]];return [x,mix(a[1],b[1],(d-a[0])/(b[0]-a[0]))+l,dz(d)];};
  if(!far){
   grid(g,range(3,t=>range(hi?8:4,u=>tray(mix(3.63,3.93,t),mix(-.36,.36,u),.007))),black,grille);
   if(hi)for(let j=0;j<8;j++){const d=3.650+j*.034;grid(g,[[d,.012],[d+.010,.022],[d+.022,.012]].map(([z,l])=>range(6,u=>tray(z,mix(-.345,.345,u),l))),tint(paint,.75),PAINT);}
  }
  // The wing: a deep section arched across the car, cast end plates, struts rising from the lobes.
  g.wing({x0:-.79,x1:.79,z:dz(3.70),y:1.235,chord:.345,aoa:.12,th:.16,camber:-.055,te:.035,yf:x=>-.085*Math.abs(x/.79)**3.2,steps:hero?28:close?16:hi?6:4,c:dark,m:WING});
  twin(()=>{
   g.plateX(.800,[[dz(3.672),1.110],[dz(3.664),1.125],[dz(3.664),1.190],[dz(3.680),1.212],[dz(3.71),1.222],[dz(3.98),1.246],[dz(4.02),1.240],[dz(4.036),1.215],[dz(4.040),1.130],[dz(4.025),1.105],[dz(3.99),1.092],[dz(3.70),1.092]],.034,dark,satin);
   g.plateX(.505,[[dz(3.80),1.02],[dz(3.785),1.245],[dz(3.95),1.268],[dz(4.00),1.04]],.040,dark,satin);
   if(hero)for(const [z,y] of [[3.84,1.09],[3.95,1.10]])g.lathe([.526,y,dz(z)],[[.012,0],[.010,.006],[.0004,.007]],{segs:8,c:steel,m:METAL});
  });
  ctx.tail.push(g.i.length);
  // Under the cut-away tail: engine, white headers, a cross silencer and three slash tips.
  if(!far){
   const y=.236,tube=(pts,r,c=white,m=ceramic)=>g.tube(pts.map(([x,h,d])=>[x,h,dz(d)]),r,r,{sides:hero?12:close?8:hi?6:5,c,m,up:[0,1,0]});
   g.loft([[3.52,.62,.24,.44],[3.70,.86,.22,.45],[3.92,.80,.23,.45],[3.99,.66,.27,.44]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4})),{seg:hi?16:8,sub:1,c:dark,m:C(.6,.45,.1)});
   if(close)for(let j=0;j<9;j++)for(const s of [-1,1])g.box(s*(.13+j*.030),.345,dz(3.995),.008,.12,.05,grey,METAL);
   if(hi)g.lathe([0,.355,dz(3.99)],[[.095,0],[.092,.03],[.070,.034],[.020,.030],[.001,.034]],{axis:'z',segs:close?28:14,c:steel,m:METAL});
   const bend=[[.44,y,4.045],[.53,y+.001,4.035],[.585,y+.012,4.0],[.607,y+.035,3.95],[.60,y+.075,3.86],[.52,y+.12,3.72]];
   tube([...bend.map(([x,h,d])=>[-x,h,d]).reverse(),[-.2,y,4.05],[0,y,4.05],[.2,y,4.05],...bend],.044);
   for(const s of [-1,1]){
    if(hi)tube([[s*.47,y,4.03],[s*.475,y+.10,4.02],[s*.47,y+.19,3.99]],.024);
   }
   for(const x of [-.40,0,.40]){
    tube([[x,y,4.03],[x,y,4.12],[x,y,4.272]],.0495);
    g.lathe([x,y,dz(4.285)],[[.050,-.02],[.050,0],[.0405,0],[.0405,-.05]],{axis:'z',segs:hero?28:close?16:hi?12:8,c:steel,m:METAL});
    g.lathe([x,y,dz(4.285)],[[.041,-.030],[.0005,-.032]],{axis:'z',segs:close?16:hi?12:8,c:black,m:grille});
   }
  }else for(const x of [-.40,0,.40])g.lathe([x,.236,dz(4.285)],[[.05,-.28],[.05,0],[.0005,0]],{axis:'z',segs:6,c:white,m:ceramic});
  // Roll cage seen through the glass.
  if(close){
   const rod=pts=>g.tube(pts.map(([x,h,d])=>[x,h,dz(d)]),.019,.019,{sides:hero?10:6,c:white,m:C(.35,.05,.5),up:[0,0,1]});
   rod([[-.55,.80,2.66],[-.50,1.02,2.66],[-.40,1.142,2.66],[0,1.165,2.66],[.40,1.142,2.66],[.50,1.02,2.66],[.55,.80,2.66]]);
   rod([[-.50,.84,2.66],[.42,1.13,2.66]]);
   for(const s of [-1,1]){rod([[s*.44,1.09,2.66],[s*.46,.93,3.02],[s*.47,.86,3.18]]);rod([[s*.54,.86,2.62],[s*.62,.87,2.1],[s*.63,.87,1.7]]);}
  }
 },
 r34(ctx){
  const {g,hero,close,hi,far,paint,PAINT,B,front,rear,bonnet,side,dz,band,patch,line,twin,nose,blob,prow,stern,plate,S,G}=ctx;
  const shut=tint(paint,.16),bright=[.60,.63,.66],bronze=[.30,.19,.10],pipeM=[METAL[0],.34,1,0];
  twin(()=>{
   // The lip: a black blade under the bumper, wrapping round to the wheel.
   grid(g,range(hero?26:close?14:hi?8:3,t=>{const u=1.16*t,k=smooth((1.18-u)/.10);return [[.176,.003],[.170,.026*k],[.150,.050*k],[.112,.056*k],[.096,.044*k],[.100,-.02]].map(([y,l])=>prow(u,y+.018*smooth((u-.55)/.35),l));}),dark,satin);
   // Radiator mouth, brake ducts and the slots under them.
   blob(front,[[-.02,.232,.408],[.37,.232,.408],[.412,.242,.402]],black,grille,.004,{n:14,across:3,r0:0,r1:.016,rim:[.006,tint(paint,.5),PAINT,.006]});
   if(hi)for(let j=0;j<(close?6:3);j++){const y=close?.255+j*.027:.27+j*.05;band(front,0,.395,y,y+.005,grey,grille,.008,close?6:3);}
   blob(prow,[[.468,.262,.372],[.56,.258,.370],[.735,.282,.364],[.775,.300,.360]],black,grille,.004,{n:12,across:3,r0:.012,r1:.02,rim:[.006,tint(paint,.45),PAINT,.006]});
   blob(prow,[[.462,.200,.226],[.70,.212,.236],[.80,.222,.242]],black,grille,.004,{n:10,across:2,r0:.01,r1:.012,rim:close?[.004,tint(paint,.5),PAINT,.005]:undefined});
   // Two small lamps in the corner of the bumper: a dark one and the turn signal.
   blob(prow,[[.548,.462,.520],[.640,.460,.520]],smoke,LENS,.006,{n:10,across:3,r0:.022,r1:.022,rim:[.006,shut,PAINT,.006]});
   blob(prow,[[.690,.462,.524],[.835,.466,.522]],bright,LENS,.006,{n:12,across:3,r0:.024,r1:.024,rim:[.006,shut,PAINT,.006]});
   if(hi)blob(prow,[[.728,.474,.512],[.792,.476,.511]],amber,LENS,.011,{n:8,across:2,r0:.012,r1:.012});
   // Upper grille in its raised frame.
   blob(front,[[-.02,.568,.638],[.395,.568,.638],[.418,.574,.634]],black,grille,.005,{n:12,across:2,r0:0,r1:.010,rim:[.009,paint,PAINT,.012]});
   if(hi)for(let j=0;j<2;j++)band(front,0,.40,.588+j*.022,.592+j*.022,grey,grille,.009,5);
   // Headlamps: a clear shell over a dark box with two round units, wrapping onto the wing.
   const lampLine=[[.474,.572,.652],[.56,.568,.678],[.68,.568,.702],[.77,.572,.714],[.808,.578,.716]];
   blob(nose,lampLine,[.33,.35,.38],LENS,.005,{n:22,across:7,r0:.010,r1:.010,rim:[.006,black,seal,.006]});
   if(!far)for(const [x,y,r] of [[.556,.620,.040],[.722,.636,.052]]){
    const ring=(r0,r1,l,c,m)=>grid(g,range(close?20:10,t=>[r0,r1].map(q=>nose(x+q*Math.cos(t*2*Math.PI),y+q*Math.sin(t*2*Math.PI),l))),c,m);
    ring(r*.72,r,.010,dark,seal);ring(r*.40,r*.74,.012,steel,CHROME);ring(.0005,r*.42,.015,[.95,.96,.98],LENS);
   }
   if(hi)blob(nose,[[.620,.584,.672],[.655,.584,.680]],[.80,.82,.85],LENS,.009,{n:6,across:3,r0:.012,r1:.012});
   // the lamp carries on round the corner along the edge of the wing
   blob(side,[[.012,.584,.625],[.060,.582,.655],[.125,.590,.678],[.200,.624,.684]],[.33,.35,.38],LENS,.006,{n:10,across:3,r0:.01,r1:.03,rim:[.005,black,seal,.006]});
   if(!far){
    // Bonnet gap, its vent and pins, the seams of wing, door and boot.
    line(bonnet,[...range(hi?12:5,t=>{const d=mix(.075,1.315,t);return [d,S.lid.half(d)+.003];}),[1.318,.5],[1.318,0]],.0032,black,seal,.002);
    line(bonnet,[[.073,0],[.073,.585]],.0030,shut,seal,.002);
    blob(bonnet,[[.400,-.002,.245],[.700,-.002,.258]],black,grille,.003,{n:10,across:5,r0:.012,r1:.012,rim:[.006,dark,CARBON,.004]});
    for(let j=0;j<(hi?5:3);j++){const d=.415+j*(hi?.056:.10);grid(g,[[d,.004],[d+.016,.024],[d+.044,.019]].map(([z,l])=>range(close?7:3,u=>bonnet(z,mix(0,.236,u),l))),[.055,.058,.064],CARBON);}
    if(hi)for(const [d,x] of [[.93,.40],[1.10,.34]]){stud(g,(u,v,l)=>bonnet(d+u,x+v,l),0,0,.016,steel,CHROME,close?10:6);}
    if(hero)line(bonnet,range(8,t=>[mix(.30,1.0,t),.345]),.0022,black,seal,.003);
    // Outlet in the corner of the bumper, ahead of the wheel.
    blob(side,[[.318,.285,.352],[.365,.268,.392],[.425,.262,.392]],black,grille,.005,{n:8,across:3,r0:.02,r1:.012,rim:[.006,tint(paint,.5),PAINT,.006]});
    line(side,[[.075,.560],[.25,.566],[.47,.582]],.003,shut,seal,.003);
    band(side,1.285,1.365,.610,.648,[.62,.60,.58],LENS,.008,3);if(hi)band(side,1.303,1.347,.618,.640,amber,LENS,.012,2);
    if(close)line(side,[[1.500,.838],[1.478,.70],[1.470,.50],[1.478,.34],[1.50,.304],[2.58,.304],[2.66,.36],[2.72,.47],[2.765,.62],[2.80,.80],[2.80,.865]],.0036,shut,seal,.003);
    else if(hi)line(side,[[1.500,.838],[1.470,.50],[1.50,.304],[2.58,.304],[2.72,.47],[2.80,.80]],.0036,shut,seal,.004);
    patch(side,[[2.500,.742,.752],[2.525,.728,.768],[2.68,.728,.768],[2.705,.740,.756]],black,rubber,.010,2);
    if(close)band(side,2.53,2.67,.748,.764,dark,enamel,.017,2);
    if(hi)line(side,[[1.32,.302],[1.9,.300],[2.94,.300]],.0028,shut,seal,.003);
    line(side,[[4.03,.590],[4.10,.618],[4.30,.622],[4.52,.622]],.0036,shut,seal,.006);
    // Door mirrors in the body colour.
    const mz=1.70,mh=.985,mx=.905;
    g.tube([[.775,mh-.055,dz(mz+.05)],[mx-.045,mh-.030,dz(mz+.015)]],.026,.014,{sides:hi?6:4,c:black,m:rubber});
    g.loft([[-.085,.05,.020],[-.05,.145,.050],[.01,.178,.062],[.050,.180,.062],[.055,.166,.054]].map(([v,w,r])=>({z:dz(mz+v),x:mx,w,top:mh+r,bot:mh-r,e:3.2})),{seg:close?20:8,sub:close?3:1,c:paint,m:PAINT});
    if(hi)grid(g,[-1,1].map(q=>[-1,1].map(k=>[mx+q*.074,mh+k*.044,dz(mz+.0565)])),steel,CHROME);
   }
   // Round tail lamps, the outer one larger, each a red ring round its own bright centre.
   for(const [x,y,r,c,ax] of [[.698,.772,.103,[.78,.03,.02],.30],[.480,.765,.087,[.85,.17,.02],.07]]){
    const z=rear(x,y,0)[2],at=turned([x,y,z],[ax,.02,1]),n=close?(hero?34:20):hi?14:6;
    if(far){spin(g,at,[[r,.012],[.0005,.016]],n,red,LIGHT);continue;}
    spin(g,at,[[r*1.10,-.03],[r*1.10,.006],[r,.014]],n,tint(paint,.55),PAINT);
    spin(g,at,[[r,.014],[r*.90,.020],[r*.62,.020],[r*.57,.012]],n,red,LIGHT);
    spin(g,at,[[r*.57,.012],[r*.50,.010]],n,smoke,LENS);
    spin(g,at,[[r*.50,.010],[r*.30,.019],[.0005,.022]],n,c,LENS);
   }
   if(!far){
    line(rear,[[0,.664],[.360,.664],[.395,.690],[.385,.80],[.345,.868]],.0036,shut,seal,.003);
    line(rear,[[0,.846],[.24,.846],[.29,.832]],.0050,shut,seal,.003);
    line(bonnet,[[3.86,0],[3.86,.60],[3.90,.655],[4.30,.650],[4.585,.60]],.0032,shut,seal,.004);
    if(hi)line(stern,[[0,.618],[.5,.618],[.86,.618]],.0036,shut,seal,.012);
   }
   // Black undertray between the finned corners of the rear bumper.
   blob(rear,[[-.02,.176,.232],[.56,.176,.232],[.62,.182,.220]],black,grille,.004,{n:8,across:2,r0:0,r1:.01});
   if(hi)for(const x of [.115,.235])g.box(x,.200,rear(x,.20,0)[2]-.03,.012,.07,.14,dark,rubber);
   grid(g,range(hero?16:close?10:hi?6:3,t=>{const u=mix(.66,1.10,t),k=smooth((u-.655)/.06)*smooth((1.105-u)/.05);return [[.318,.002],[.300,.026*k],[.262,.034*k],[.205,.040*k],[.186,.030*k],[.188,-.01]].map(([y,l])=>stern(u,y,l));}),paint,PAINT,true);
   // Wing: two cast legs, a deep blade, swept end plates.
   const foot=bonnet(4.23,.36)[1];
   g.loft([{z:dz(4.10),x:.365,w:.13,top:foot+.022,bot:foot-.02,e:4},{z:dz(4.37),x:.365,w:.19,top:foot+.024,bot:foot-.02,e:4}],{seg:close?12:8,sub:1,c:dark,m:satin});
   g.plateX(.365,[[dz(4.15),foot+.01],[dz(4.185),1.225],[dz(4.335),1.232],[dz(4.335),foot+.01]],.062,dark,satin);
   g.plateX(.800,[[dz(4.110),1.225],[dz(4.125),1.262],[dz(4.19),1.288],[dz(4.48),1.282],[dz(4.535),1.262],[dz(4.545),1.196],[dz(4.50),1.150],[dz(4.42),1.138],[dz(4.30),1.155],[dz(4.17),1.190]],.036,dark,satin);
  });
  g.wing({x0:-.790,x1:.790,z:dz(4.135),y:1.236,chord:.385,aoa:-.05,th:.20,camber:.02,te:.09,steps:hero?20:close?12:hi?6:2,c:dark,m:WING});
  if(!far){
   // Clear and coloured lamps either side of the plate.
   blob(rear,[[-.400,.402,.470],[-.262,.402,.470]],bright,LENS,.006,{n:10,across:3,r0:.014,r1:.014,rim:[.005,shut,PAINT,.006]});
   blob(rear,[[.262,.402,.470],[.400,.402,.470]],[.62,.16,.03],LENS,.006,{n:10,across:3,r0:.014,r1:.014,rim:[.005,shut,PAINT,.006]});
   plate(.405,.205);
  }
  // One wide tail pipe under the left side.
  const px=-.47,py=.208,pr=.062,end=dz(4.6)+.022,n=hero?30:close?22:hi?14:8;
  g.lathe([px,py,end],[[pr,-.24],[pr,0],[pr*.80,0],[pr*.80,-.05]],{axis:'z',segs:n,c:bronze,m:pipeM});
  g.lathe([px,py,end],[[pr*.81,-.026],[.0005,-.028]],{axis:'z',segs:n,c:black,m:grille});
 },
 gasser(ctx,rust=false){
  const {g,hero,close,hi,far,paint,PAINT,B,front,rear,bonnet,side,dz,band,patch,line,twin,blob,stern,plate,S,G}=ctx;
  const shut=tint(paint,.18),iron=C(.42,.5,.2),copper=[.42,.13,.045],{rF,rR,zf,zr}=G;
  const rod=(pts,r,c=steel,m=CHROME,sides)=>g.tube(pts.map(([x,h,d])=>[x,h,dz(d)]),r,r,{sides:sides||(hero?12:close?8:hi?5:4),c,m,up:[0,1,0]});
  const drum=(o,axis,prof,c=steel,m=CHROME,n)=>g.lathe([o[0],o[1],dz(o[2])],prof,{axis,segs:n||(hero?28:close?18:hi?9:6),c,m});
  const box=(x,y,d,w,h,l,c=steel,m=CHROME)=>g.box(x,y,dz(d),w,h,l,c,m);
  // A bar with a rounded face following a path in plan: [x, d] points, face section [height, out].
  const bar=(path,sec,c,m)=>{
   grid(g,path.map(([x,d],i)=>{const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,nd=(b[0]-a[0])/l;
    return sec.map(([y,o])=>[x+nx*o,y,dz(d+nd*o)]);}),c,m);
  };
  twin(()=>{
   // Lamps in the hooded wing tips: chrome ring, fluted lens, and the oval turn signals below.
   const n=close?(hero?36:22):hi?12:8;
   const at=turned([.708,.962,dz(.052)],[.05,.03,-1]);
   if(!far){spin(g,at,[[.126,-.10],[.128,.024],[.122,.036],[.112,.030]],n,paint,PAINT);if(hi)spin(g,at,[[.112,.030],[.107,.034],[.101,.022]],n,steel,CHROME);}
   spin(g,at,[[.103,.020],[.080,.036],[.045,.046],[.0005,.050]],n,[.80,.80,.80],LENS);
   if(!far){
    const low=(k,l)=>range(n,t=>{const a=t*2*Math.PI,x=.715+.100*k*Math.cos(a),y=.752+.044*k*Math.sin(a);return front(x,y,l);});
    const rings=[[1.08,.000],[1.04,.016],[.96,.014]],lens=[[.97,.014],[.6,.027],[.01,.031]];
    grid(g,rings.map(([k,l])=>low(k,l)),steel,CHROME);
    grid(g,lens.map(([k,l])=>low(k,l)),[.80,.78,.74],LENS);
    // Trim: the spear along the wing, the step down behind the door, the sweep to the tail.
    const chrome=(pts,w=.011,l=.008)=>line(side,pts,w,[.66,.68,.70],C(.22,.15,.7),l,true);
    if(!rust){
     chrome([[.10,1.000],[.17,1.000],[.26,.999],[.37,.999],[.5,.998],[.72,.995],[1.0,.990],[1.44,.980]]);
     chrome([[2.50,.768],[2.9,.764],[3.25,.758]],.011);
     chrome([[2.98,1.035],[2.90,.90],[2.83,.775]],.010);
     chrome([[4.02,.735],[4.30,.722],[4.62,.712],[4.66,.60],[4.70,.545]],.010);
    }
    // Door, wing and boot seams.
    if(hi){
     line(side,[[1.535,1.050],[1.520,.80],[1.520,.500],[1.545,.462],[2.60,.440],[2.655,.465],[2.672,.60],[2.680,.85],[2.680,1.030]],.0042,shut,seal,.004);
     line(bonnet,[[3.80,0],[3.80,.56],[3.88,.640],[4.30,.640],[4.68,.600]],.0036,shut,seal,.004);
    }
    patch(side,[[2.440,.985,.995],[2.46,.976,1.004],[2.60,.978,1.004],[2.62,.984,.998]],steel,CHROME,.018,2);
    if(hi)drum([side(2.62,.90)[0]+.004,.90,2.62],'x',[[.016,0],[.014,.010],[.0005,.012]],steel,CHROME,10);
   }
   // Tail lamps: a small red dome over a clear foot, in the ends of the fins.
   blob(rear,[[.790,.900,.965],[.830,.900,1.000],[.872,.900,.968]],red,LIGHT,.022,{n:12,across:4,r0:.012,r1:.012,rim:[.006,steel,METAL,.016]});
   blob(rear,[[.788,.855,.897],[.874,.855,.897]],[.74,.74,.75],LENS,.020,{n:8,across:3,r0:.012,r1:.012});
   // Rear bumper: one deep chrome blade that turns forward round the corner.
   bar([...range(far?2:6,t=>[.78*t,4.815-.055*t*t]),...range(far?1:6,t=>{const a=t*Math.PI/2;return [.822+.098*Math.sin(a),4.655+.105*Math.cos(a)];}),[.920,4.46]],
    far?[[.40,0],[.47,.05],[.54,0]]:[[.396,-.02],[.402,.020],[.425,.044],[.470,.052],[.512,.042],[.534,.018],[.538,-.02]],steel,CHROME);
   if(far)return;
   // Fender-well headers: four pipes out over the frame into a slashed collector behind the wheel.
   for(let j=0;j<(hi?4:2);j++){const k=hi?j:j*2;rod([[.40,.93-.012*k,.62+k*.115],[.60,.95-.008*k,.66+k*.10],[.76,.90-.012*k,.80+k*.065],[.84,.80,.94+k*.035],[.875,.72,1.03+k*.018]],.024,steel,CHROME,hi?undefined:4);}
   rod([[.868,.755,1.00],[.895,.66,1.09],[.930,.545,1.20],[.955,.450,1.29]],.052);
   const m=turned([.957,.444,dz(1.295)],[.24,-.90,.86]);
   if(hi)spin(g,m,[[.050,.004],[.043,.004],[.040,-.03],[.0005,-.032]],close?18:10,black,grille);
   // Straight axle on leaf springs, ladder bars and the frame rail between the wheels.
   rod([[0,rF,S.front],[.66,rF,S.front]],.036);
   rod([[.42,rF+.075,S.front-.42],[.42,rF+.030,S.front-.18],[.42,rF+.024,S.front+.18],[.42,rF+.085,S.front+.44]],.020,dark,iron);
   box(.42,.475,2.05,.075,.09,2.35,dark,iron);
   rod([[.50,rR-.07,3.50],[.47,.345,2.35]],.018,grey,iron);rod([[.50,rR+.08,3.52],[.47,.345,2.35]],.016,grey,iron);
   rod([[.50,.41,3.05],[.50,.300,3.02]],.010,grey,iron);
   // The NFT has its own whitewall and copper rim.
   if(!rust)for(const [x,z,r,w,f] of [[G.trackF/2,zf,rF,G.wF,2],[G.trackR/2,zr,rR,G.wR,1]]){
    const q=S.redline||.80,rim=.1905;
    g.lathe([x,r,z],[[rim+(r-rim)*(q-.045),w/2+.0045],[rim+(r-rim)*q,w/2+.0065],[rim+(r-rim)*(q+.045),w/2+.0045]],{segs:hero?56:close?36:14,c:[.58,.006,.045],m:C(.6),e:[x,r,z,f]});
   }
   // Inner wings and radiator support, seen through the open bay and the arches.
   if(hi)grid(g,range(4,t=>{const d=mix(.16,1.36,t);return [[.60,1.06,dz(d)],[.585,.74,dz(d)],[.52,.58,dz(d)]];}),black,rubber);
  });
  // Grille: a wide rounded mouth of dark egg-crate inside a chrome rail.
  twin(()=>{
   blob(front,[[-.02,.682,.918],[.46,.682,.918],[.578,.700,.900]],black,grille,.012,{n:16,across:4,r0:0,r1:.055,rim:[.016,steel,CHROME,.018]});
   if(hi){for(let j=0;j<(close?5:3);j++){const y=close?.718+j*.041:.735+j*.065;band(front,0,.545,y-(rust?.006:.003),y+(rust?.006:.003),rust?steel:grey,rust?CHROME:iron,.018,4);}
    if(close)for(let j=0;j<13;j++)band(front,.02+j*.042,(rust?.03:.025)+j*.042,.692,.908,rust?steel:grey,rust?CHROME:iron,.017,1);}
  });
  // Tube bumper carrying the round spun tank, and the black pan under it.
  if(!far){
   rod([[-.50,.590,-.045],[-.25,.590,-.050],[.25,.590,-.050],[.50,.590,-.045]],.034);
   twin(()=>{drum([.50,.590,-.045],'x',[[.047,-.02],[.047,.030],[.034,.040],[.0005,.042]]);rod([[.44,.590,-.04],[.44,.56,.12],[.44,.53,.40]],.024,dark,iron);});
   drum([0,.582,-.058],'x',[[.0005,-.200],[.052,-.190],[.080,-.150],[.084,-.10],[.084,.10],[.080,.150],[.052,.190],[.0005,.200]],rust?black:steel,rust?satin:CHROME);
   if(hi)for(const x of [-.115,.115])drum([x,.582,-.058],'x',[[.0845,-.012],[.088,-.010],[.088,.010],[.0845,.012]],black,rubber);
   grid(g,[[.500,.545,-.005],[.485,.40,.030],[.440,.300,.085]].map(([w,y,d])=>range(4,t=>[mix(-w,w,t),y,dz(d)])),dark,satin,true);
   grid(g,[[.400,.300,.075],[.390,.180,.105],[.370,.130,.150]].map(([w,y,d])=>range(4,t=>[mix(-w,w,t),y,dz(d)])),grey,iron,true);
  }
  // Radiator: polished top tank over a copper core.
  box(0,.985,.235,.70,.11,.075,copper,C(.4,.7,.2));
  if(hi)for(let j=0;j<(close?22:6);j++){const n=close?22:6;box(-.335+.67*j/(n-1),.985,.194,.012,.105,.012,[.62,.24,.09],METAL);}
  g.loft([{z:dz(.180),w:.72,top:1.085,bot:1.035,e:5},{z:dz(.300),w:.72,top:1.085,bot:1.035,e:5}],{seg:close?16:8,sub:1,c:steel,m:CHROME});
  // The engine: iron block, finned covers, a big roots blower and two four-barrels in the open air.
  box(0,.76,.86,.42,.36,.66,dark,iron);
  box(0,1.000,.86,.24,.10,.60,steel,METAL);
  g.loft([[.560,.300,1.045,1.230],[.600,.330,1.040,1.240],[1.060,.330,1.040,1.240],[1.100,.300,1.045,1.230]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4.2})),{seg:hero?24:close?16:8,sub:1,c:steel,m:CHROME});
  if(hi)for(let j=0;j<(close?9:3);j++){const n=close?9:3;box(0,1.142,.625+.41*j/(n-1),.350,.205,.012,steel,CHROME);}
  for(const d of [.715,.955]){
   box(0,1.265,d,.215,.055,.185,steel,CHROME);
   if(!far){
    drum([0,1.292,d],'y',[[.080,0],[.080,.045],[.066,.050],[.066,.085],[.0005,.092]],steel,CHROME);
    if(hi)drum([0,1.378,d],'y',[[.036,0],[.036,.022],[.0005,.026]],black,rubber,10);
    if(close)for(const x of [-.105,.105])drum([x,1.292,d],'y',[[.020,0],[.020,.030],[.0005,.032]],steel,CHROME,10);
   }
  }
  if(!far){
   twin(()=>{
    // Valve covers lying over on each bank, their fins, plug leads and the magneto.
    const v0=g.n;g.loft([{z:dz(.570),x:0,w:.150,top:.050,bot:-.045,e:3.4},{z:dz(1.150),x:0,w:.150,top:.050,bot:-.045,e:3.4}],{seg:close?14:8,sub:1,c:steel,m:CHROME});
    const a=-.62,co=Math.cos(a),sn=Math.sin(a);
    for(let i=v0;i<g.n;i++){const o=i*17,x=g.v[o],y=g.v[o+1],nx=g.v[o+3],ny=g.v[o+4];g.v[o]=.300+x*co-y*sn;g.v[o+1]=.985+x*sn+y*co;g.v[o+3]=nx*co-ny*sn;g.v[o+4]=nx*sn+ny*co;}
    if(close)for(let j=0;j<4;j++)rod([[.375,.945,.66+j*.13],[.30,1.075,.70+j*.115],[.12,1.055,1.16]],.0065,[.55,.02,.03],rubber,4);
   });
   // Belt drive on the nose: crank and blower pulleys with a wide toothed belt.
   drum([0,1.135,.530],'z',[[.0005,-.055],[.050,-.055],[.078,-.050],[.078,.02]]);
   drum([0,.800,.505],'z',[[.0005,-.030],[.060,-.030],[.095,-.026],[.095,.045]]);
   twin(()=>grid(g,[[.081,1.140],[.098,.800]].map(([x,y])=>[[x,y,dz(.478)],[x,y,dz(.545)]]),black,rubber));
   if(close){drum([.30,.93,.40],'y',[[.070,-.10],[.070,.02],[.062,.05],[.030,.06],[.0005,.062]],black,satin);rod([[-.12,1.05,.27],[-.16,1.04,.42],[-.10,.98,.56]],.032,dark,rubber);}
   // Rear axle housing and its polished cover.
   rod([[-.66,rR,S.front+G.WB],[.66,rR,S.front+G.WB]],.045,dark,iron);
   drum([0,rR,S.front+G.WB+.06],'z',[[.150,-.12],[.150,.02],[.110,.075],[.0005,.095]],steel,METAL);
  }
  if(!far)plate(.700,.180);
 },
 };
}
