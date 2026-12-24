// Eight photo-matched GM Performance Parts physical Preferred castings.
import {clubTools} from './roadclub.js?v=5';
import {pack as K} from './road100-preferred-k.js?v=1';
const u=t=>Math.max(0,Math.min(1,t)),s=t=>u(t)**2*(3-2*u(t)),mix=(a,b,t)=>a+(b-a)*t,B=(x,r)=>Math.exp(-((x/r)**2));
const P=o=>({fairing:.061,crisp:.009,clearance:.024,ownDoors:true,fan:27,columns:15,shoulder:[.09,.07],sill:.16,well:.55,flare:[0,.54,.66],cuts:[[0,.035,.075,.14,.23,.32,.42,.52,.63,.74,.85,.94,1],[0,.10,.22,.38,.54,.70,.84,.94,1]],...o});
const cab=(a,b,c,d,base,roof,door,quarter,more={})=>({a,b,c,d,base,roof,door,quarter,crown:.028,round:.035,trim:.015,margin:[.89,.79],blend:.19,pull:[.11,.035,-.035,-.05],chrome:true,...more});
const nomad=P({front:.90,length:4.73,eye:.20,sill:.24,shoulder:[.065,.055],arches:[[.37,.016,0,1],[.38,.016,0,1]],body:[
 [0,.87,.91,.78],[.08,.94,.98,.86],[.27,1.05,1.07,.92],[.61,1.08,1.10,.945],[.90,1.09,1.11,.949],[1.24,1.10,1.11,.935],[1.53,1.10,1.10,.91],[1.82,1.10,1.10,.91],[2.14,1.10,1.10,.913],[2.49,1.10,1.10,.922],[2.84,1.10,1.11,.937],[3.22,1.095,1.11,.945],[3.78,1.08,1.12,.956],[4.10,1.035,1.11,.955],[4.41,.99,1.06,.927],[4.73,.91,1.01,.885]],
 nose:[[.22,.08],[.35,.022],[.58,0],[.89,.027]],tail:[[.25,.08],[.38,.02],[.68,0],[.98,.027]],sweep:[.09,.055],
 roof:[[1.49,1.10],[1.55,1.28],[1.69,1.48],[1.83,1.57],[2.01,1.60],[2.35,1.61],[2.82,1.61],[3.30,1.60],[3.72,1.59],[3.98,1.55],[4.16,1.42],[4.31,1.11]],
 cabin:cab(1.47,1.84,4.02,4.32,.76,.685,2.69,4.18,{paint:'#f3f0e5',cap:'#f3f0e5',roofHole:[.11,.36,.60],matt:true,flat:true,round:.024,header:.072,margin:[.85,.75],pull:[.06,.01,-.01,-.03],pillarless:false}),seat:2.19,trimming:['#f1eee4','#dfdcd5',true],
 sideWidth(d,y,{w,t}){return w-.026*t*t+.012*B(y-1.02,.061);},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.021*B(x,.24)*B(d-.69,.45);}});
const cam=K.shapes['100-56582-blue'];
const c1=P({front:.89,length:4.56,eye:.17,sill:.16,shoulder:[.145,.095],arches:[[.36,.008,0,1],[.38,.01,0,1]],body:[
 [0,.63,.65,.77],[.07,.70,.75,.85],[.23,.78,.85,.92],[.54,.86,.96,.94],[.89,.88,.99,.95],[1.18,.90,.98,.92],[1.45,.92,.94,.884],[1.73,.93,.94,.856],[2.10,.93,.95,.856],[2.46,.92,.96,.87],[2.78,.915,.97,.90],[3.09,.89,.99,.94],[3.48,.86,1.00,.954],[3.81,.81,.95,.942],[4.13,.75,.87,.90],[4.43,.63,.72,.83],[4.56,.57,.65,.73]],
 nose:[[.15,.12],[.26,.045],[.44,0],[.62,.04]],tail:[[.16,.12],[.30,.04],[.47,0],[.65,.05]],sweep:[.19,.14],
 cabin:{...cab(1.66,1.98,3.13,3.13,.65,.57,2.66,3.13),open:{foot:[1.66,.65],top:[1.98,.57,1.28],bow:.115,bare:true,plain:true}},seat:2.41,trimming:['#f3f0e8','#dcd8d1',true],
 lid:{start:1.74,end:3.08,half:d=>.61*Math.sqrt(Math.max(.10,1-(Math.max(0,d-2.92)/.16)**2)),open:.34,c:'#ece9df',m:[.48,.04,.40]},
 sideWidth(d,y,{w,t}){return w-.041*t*t-.06*B(d-2.02,.74)*B(y-.56,.22);},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.021*B(x,.26)*B(d-.79,.58)+.040*B(x-.34,.24)*B(d-3.36,.49);}});
const c4=P({front:.87,length:4.51,eye:.18,sill:.13,shoulder:[.105,.075],body:[
 [0,.36,.41,.73],[.08,.42,.48,.82],[.25,.47,.57,.887],[.50,.54,.66,.925],[.87,.60,.72,.946],[1.19,.66,.72,.931],[1.46,.70,.73,.906],[1.74,.73,.74,.884],[2.09,.75,.75,.878],[2.41,.75,.76,.891],[2.75,.75,.77,.915],[3.10,.74,.79,.939],[3.31,.73,.805,.949],[3.65,.73,.80,.946],[4.03,.70,.77,.923],[4.34,.66,.73,.875],[4.51,.64,.69,.82]],
 nose:[[.14,.12],[.24,.06],[.37,0],[.46,.018]],tail:[[.14,.08],[.25,.02],[.45,0],[.66,.02]],sweep:[.22,.10],
 roof:[[1.42,.74],[1.62,.87],[1.84,1.02],[2.05,1.14],[2.24,1.185],[2.49,1.19],[2.74,1.16],[2.98,1.09],[3.24,1.00],[3.52,.89],[3.88,.77]],
 cabin:cab(1.40,2.13,2.68,3.91,.65,.48,2.63,3.07,{chrome:false,pillarless:true,round:.075,margin:[.92,.88],slant:true,taper:.35,header:.07}),seat:2.23,trimming:['#17171a','#252629',true],
 sideWidth(d,y,{w,t}){return w-.026*t*t-.015*B(d-2.1,.74)*B(y-.43,.16);},bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.020*B(x,.25)*B(d-.75,.59);}});
for(const [o,scale] of [[nomad,.97],[c1,.94],[c4,.955]])o.body=o.body.map(([d,y,h,w])=>[d,y,h,w*scale]);
const keys=[['100-56591-aqua','100-56591-red'],['100-56592-lime','100-56592-magenta'],['100-56593-magenta','100-56593-yellow'],['100-56594-red','100-56594-silver']];
export const shapes=Object.fromEntries(keys.flatMap((ks,i)=>ks.map(k=>[k,[nomad,cam,c1,c4][i]])));
const rr={count:5,width:.033,lip:.023,twist:0,dish:.022,polished:true,bright:true,cap:'#dcdcd7',tone:'#c6c6c3'};
export const wheels=Object.fromEntries(keys.flatMap((ks,i)=>ks.map(k=>[k,[rr,{...rr,holes:[.092,.023,1],hub:true},{...rr,holes:[.092,.023,1],hub:true},{...rr,taper:[1,.8,.88,1.2]}][i]])));
const alias=(f,key)=>(c,p)=>{const k=c.key;c.key=key;try{return f(c,p);}finally{c.key=k;}};
export function features(kit,{roundedC1Seats=false}={}){
 const {C,CHROME,METAL,LENS,LIGHT,GLASS,lin,grid,range,grille,seal}=kit,{shop,letters}=clubTools(kit),chrome=lin('#d9d7d0'),black=lin('#161719'),white=lin('#f3eee5'),red=lin('#bd2226'),amber=lin('#e6a52b'),mat=C(.43,.05,.34);
 const face=(c,f,x0,x1,y0,y1,col,m,l=.023,rev=true)=>grid(c.g,range(c.hi?14:6,t=>[f(mix(x0,x1,t),y0,l),f(mix(x0,x1,t),y1,l)]),col,m,rev);
 const pipe=(c,f,p,r=.011,col=chrome,m=CHROME,l=.025)=>c.g.tube(p.map(([x,y])=>f(x,y,l)),r,r,{sides:c.hi?8:4,c:col,m,up:[0,1,0]});
 const lamp=(c,f,x,y,r,col=white,m=LENS)=>{const p=f(x,y,.027);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[0,0,f===c.prow?-1:1],r,{c:col,m,ring:chrome,out:.011,bucket:.018});};
 const doors=(c,a,b,y)=>c.twin(()=>{pipe(c,c.side,[[a,y],[a,.36],[b,.36],[b,y]],.005,black,seal,.008);pipe(c,c.side,[[b-.23,y-.07],[b-.10,y-.07]],.010);});
 const nomadArt=c=>{const {g,hi,twin,bonnet,prow,stern,dz}=c,{rod}=shop(c);
  // Older 1969-tool Nomad: ribbed white canopy with a molded sunroof, visible rear ribs.
  face(c,prow,-.61,.61,.39,.72,chrome,CHROME);for(let j=0;j<3;j++)pipe(c,prow,[[-.56,.43+j*.083],[.56,.43+j*.083]],.010,black,grille,.032);
  twin(()=>{lamp(c,prow,.73,.77,.096);lamp(c,stern,.73,.65,.049,red,LIGHT);pipe(c,c.side,[[.27,.82],[.95,.87],[1.55,.89],[3.62,.89],[4.52,.81]],.011);rod([[.76,.28,1.45],[.82,.26,2.16],[.84,.29,3.10]],.04,chrome,CHROME,hi?9:5);});
  pipe(c,prow,[[-.79,.28],[0,.27],[.79,.28]],.055);pipe(c,stern,[[-.82,.28],[0,.27],[.82,.28]],.034);doors(c,1.55,2.75,1.07);
  if(c.screen){const f=(t,u,l=.005)=>{const p=c.screen(1,t,u);p[1]+=l;return p;};for(const t of [.11,.36])g.tube(range(hi?16:7,q=>f(t,mix(-.60,.60,q),.006)),.010,.010,{sides:hi?8:4,c:white,m:mat,up:[0,1,0]});for(const q of [-.60,.60])g.tube(range(hi?10:4,t=>f(mix(.11,.36,t),q,.006)),.010,.010,{sides:hi?8:4,c:white,m:mat,up:[0,1,0]});for(let j=0;j<9;j++){const t=.39+j*.065;g.tube(range(hi?12:6,q=>f(t,mix(-.82,.82,q),.008)),.010,.010,{sides:hi?6:4,c:white,m:mat,up:[0,1,0]});}}
  for(let i=-3;i<=3;i++)pipe(c,stern,[[i*.20,.37],[i*.20,.85]],.011,chrome,CHROME,.02);
 };
 const camDonorArt=alias(K.features(kit)['100-56582-blue'],'100-56582-blue');
 const camArt=c=>{camDonorArt(c);const {g,hi,twin,stern,paint,PAINT,dz}=c;
  // 2003 GM release has a body-colour rectangular four-lens tail panel.
  face(c,stern,-.78,.78,.50,.72,paint,PAINT,.061,false);
  twin(()=>{for(const x of [.43,.62]){face(c,stern,x-.082,x+.082,.548,.652,chrome,CHROME,.066,false);face(c,stern,x-.071,x+.071,.557,.643,red,LIGHT,.075,false);}});
  const p=stern(0,.60,.078);shop(c).lamp([p[0],p[1],p[2]-c.G.z0],[0,0,1],.044,{c:paint,m:PAINT,ring:chrome,out:.005,bucket:.006});
 };
 const c1Art=c=>{const {g,hi,twin,bonnet,prow,stern,side,dz}=c,{box,rod}=shop(c),cloth=C(.66,.04,.25);
  if(roundedC1Seats){
    const mouth=(x,t,l=0)=>{let b=.27+.11*(x/.58)**4,h=.18*(1-.51*(x/.58)**4);return prow(x,b+h*t,.019+l);};
    grid(g,range(hi?24:10,t=>[mouth(mix(-.58,.58,t),0),mouth(mix(-.58,.58,t),1)]),black,grille,true);
    for(const t of [0,1])g.tube(range(hi?28:12,q=>mouth(mix(-.58,.58,q),t,.012)),.019,.019,{sides:hi?8:5,c:chrome,m:CHROME});
    for(let j=0;j<(hi?11:7);j++){const x=mix(-.50,.50,j/(hi?10:6));g.tube([mouth(x,.12,.012),mouth(x,.88,.012)],.018,.018,{sides:hi?8:4,c:chrome,m:CHROME});}
  }else{face(c,prow,-.57,.57,.29,.60,black,grille);for(let j=0;j<(hi?14:7);j++){let x=mix(-.54,.54,j/(hi?13:6));pipe(c,prow,[[x,.31],[x,.57]],.012);}}
  twin(()=>{lamp(c,prow,.56,.72,.077);lamp(c,prow,.73,.71,.071);lamp(c,stern,.68,.61,.040,red,LIGHT);
   for(let j=0;j<4;j++){const d=2.04+j*.13;rod([[.72,.22,d],[.87,.22,d+.06],[.89,.22,d+.12]],.026,chrome,CHROME,hi?10:5);}
   for(let j=0;j<3;j++)pipe(c,side,[[1.51+j*.077,.48],[1.56+j*.077,.64]],.010,chrome,METAL,.021);
   if(roundedC1Seats){
    // Rounded vinyl upholstery fitted to the specific two-seat open cabin.
    g.loft([[1.98,.26,.57,.64],[2.04,.33,.57,.71],[2.20,.35,.57,.73],[2.35,.31,.58,.72],[2.42,.24,.59,.68]].map(([d,w,bot,top])=>({z:dz(d),x:.30,w,bot,top,e:3.8})),{seg:c.close?20:hi?10:6,sub:1,c:white,m:cloth});
    g.loft([[2.34,.26,.67,.91],[2.39,.34,.63,1.065],[2.45,.34,.63,1.085],[2.52,.27,.65,1.035],[2.56,.19,.68,.94]].map(([d,w,bot,top])=>({z:dz(d),x:.30,w,bot,top,e:3.5})),{seg:c.close?20:hi?10:6,sub:1,c:white,m:cloth});
    if(hi)for(const x of [.23,.30,.37])rod([[x,.73,2.08],[x,.745,2.24],[x,.75,2.32]],.004,lin('#d0cec6'),cloth,5);
   }else{box(.30,.64,2.19,.36,.16,.41,white,cloth);box(.30,.86,2.42,.34,.42,.12,white,cloth);}});
  pipe(c,prow,[[-.77,.25],[0,.23],[.77,.25]],.040);pipe(c,stern,[[-.70,.28],[0,.27],[.70,.28]],.030);doors(c,1.70,2.97,.92);
  // Actual molded hood seam and two chrome deck ridge ornaments, fixed not falsely articulated.
  twin(()=>{pipe(c,bonnet,[[.22,.05],[.26,.45],[.37,.53],[1.54,.53],[1.60,.03]],.005,black,seal,.008);pipe(c,bonnet,[[3.00,.29],[3.29,.29],[3.69,.24],[3.90,.20]],.010,chrome,METAL,.008);});
  const from=g.n,x=-.30,y=.97,d=2.02;const rim=(a,r)=>[x+r*Math.cos(a),y+r*Math.sin(a),d-.12*r*Math.sin(a)];
  rod(range(hi?30:16,t=>rim(t*Math.PI*2,.13)),.014,black,mat,hi?8:5);
  for(const i of [0,Math.PI,Math.PI*1.5])rod([rim(i,.012),rim(i,.122)],.010,chrome,CHROME,hi?8:4);
  for(let i=from;i<g.n;i++){let k=i*17;g.v[k+13]=x;g.v[k+14]=y;g.v[k+15]=dz(d);g.v[k+16]=3;}
  if(c.screen){for(const z of [-1,1])g.tube(range(hi?16:6,t=>c.screen(0,t,z)),.013,.013,{sides:hi?8:4,c:chrome,m:CHROME});g.tube(range(hi?18:8,t=>c.screen(0,1,mix(-1,1,t))),.013,.013,{sides:hi?8:4,c:chrome,m:CHROME});}
 };
 const c4Art=c=>{const {g,hi,twin,bonnet,prow,stern,side,dz}=c,{rod}=shop(c);
  face(c,prow,-.61,.61,.22,.36,black,grille);twin(()=>{ // closed, body-colored popup headlamp panels, separate thin auxiliary lamps
   pipe(c,bonnet,[[.12,.31],[.12,.68],[.52,.68],[.52,.31],[.12,.31]],.005,black,seal,.008);
   face(c,prow,.66,.78,.29,.36,amber,LENS);for(const x of [.51,.70])lamp(c,stern,x,.53,.075,red,LIGHT);
   for(let j=0;j<2;j++)pipe(c,side,[[1.44+j*.074,.38],[1.44+j*.074,.56]],.012,black,mat,.012);
  });doors(c,1.43,2.75,.74);face(c,stern,-.26,.26,.35,.46,black,grille,.024,false);for(const x of [-.27,.27])g.lathe([x,.18,dz(4.48)],[[.040,-.044],[.040,.023],[.026,.023],[.026,-.020]],{axis:'z',segs:hi?12:6,c:chrome,m:CHROME});
 };
 return Object.fromEntries(keys.flatMap((ks,i)=>ks.map(k=>[k,[nomadArt,camArt,c1Art,c4Art][i]])));
}
export function openers(kit,more){const k=K.openers(kit,more)['100-56582-blue'];return Object.fromEntries(keys[1].map(x=>[x,alias(k,'100-56582-blue')]));}
export const pack={shapes,wheels,features,openers};
