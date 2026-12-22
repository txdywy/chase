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
    pod=Math.max(pod,amp*smooth((r+(k?.355:.325)-rad)/(k?.255:.235)));
   });
   const [f,b]=axles,along=unit((d-f[0])/(b[0]-f[0]));
   const skirt=d>f[0]&&d<b[0]?mix(.122,.172,along)*smooth((.325-y)/.040):0;
   const bumper=d<.9?.060*smooth((.50-y)/.07)*smooth((d-.02)/.25):0;
   const p=.004+Math.abs(pod-skirt);
   return base+Math.max((pod+skirt+p)/2-.002,bumper);
  },
  hem:(d,open)=>d>3.45&&open<=.0751?mix(.350,.440,smooth((d-3.56)/.2)):open,
  floor:d=>d>3.4?mix(.066,.33,smooth((d-3.42)/.2)):.066,
 },
};

// ---- wheels (see RIMS in roadmodels.js) ----
export const WHEELS={
 rwb:{count:6,width:.026,lip:.030,twist:0,caliper:'#b9912f',dish:.070,polished:true,matt:true,hub:true,taper:[.80,.82,1.06,1.30],
  front:{count:6,width:.026,lip:.026,twist:0,caliper:'#b9912f',dish:.034,polished:true,matt:true,hub:true,taper:[.80,.82,1.06,1.30]}},
};

// Single-stroke capitals on a 4 by 6 grid, for lettering cut from thin strips.
const F={A:[[0,6,2,0,4,6],[.8,4,3.2,4]],B:[[0,0,0,6,3,6,4,5,4,4,3,3,0,3],[0,0,3,0,3.8,1,3.8,2,3,3]],C:[[4,1,3,0,1,0,0,1,0,5,1,6,3,6,4,5]],D:[[0,0,0,6,3,6,4,5,4,1,3,0,0,0]],E:[[4,0,0,0,0,6,4,6],[0,3,3,3]],F:[[4,0,0,0,0,6],[0,3,3,3]],
  G:[[4,1,3,0,1,0,0,1,0,5,1,6,3,6,4,5,4,3,2.4,3]],H:[[0,0,0,6],[4,0,4,6],[0,3,4,3]],I:[[2,0,2,6]],K:[[0,0,0,6],[4,0,0,3.4],[1.2,2.6,4,6]],L:[[0,0,0,6,4,6]],M:[[0,6,0,0,2,3,4,0,4,6]],N:[[0,6,0,0,4,6,4,0]],O:[[1,0,3,0,4,1,4,5,3,6,1,6,0,5,0,1,1,0]],P:[[0,6,0,0,3,0,4,1,4,2.4,3,3.4,0,3.4]],
  R:[[0,6,0,0,3,0,4,1,4,2.2,3,3.2,0,3.2],[2.2,3.2,4,6]],S:[[4,1,3,0,1,0,0,1,0,2.2,1,3,3,3,4,3.8,4,5,3,6,1,6,0,5]],T:[[0,0,4,0],[2,0,2,6]],U:[[0,0,0,5,1,6,3,6,4,5,4,0]],V:[[0,0,2,6,4,0]],W:[[0,0,1,6,2,2,3,6,4,0]],Y:[[0,0,2,3,4,0],[2,3,2,6]],Z:[[0,0,4,0,0,6,4,6]],
  0:[[1,0,3,0,4,1,4,5,3,6,1,6,0,5,0,1,1,0]],1:[[1,1,2,0,2,6]],2:[[0,1,1,0,3,0,4,1,4,2,0,6,4,6]],3:[[0,.8,1,0,3,0,4,1,4,2.2,3,3,1.4,3],[3,3,4,3.8,4,5,3,6,1,6,0,5.2]],4:[[3,6,3,0,0,4,4,4]],5:[[4,0,0,0,0,2.6,3,2.6,4,3.6,4,5,3,6,1,6,0,5.2]],6:[[4,.8,3,0,1,0,0,1,0,5,1,6,3,6,4,5,4,3.6,3,2.8,0,2.8]],9:[[0,5.2,1,6,3,6,4,5,4,1,3,0,1,0,0,1,0,2.4,1,3.2,4,3.2]],'-':[[.8,3,3.2,3]]};

export function clubFeatures(kit){
 const {C,GLASS,LIGHT,LENS,CARBON,WING,CHROME,METAL,black,dark,lamp,amber,grey,steel,red,smoke,mesh,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const white=[.80,.79,.76],satin=C(.42,.1,.35);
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
 };
}
