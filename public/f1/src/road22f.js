// A panel van of 1934 as a hot rod: white wings and boards under a tall bright body, a blown V8 with no bonnet over
// it, two doors in the tail. One of the 2022 Red Line Club releases, in the form of road26.js.
// From the maker's photographs and published dimensions; no scans, third-party meshes or badges.
import {clubTools} from './roadclub.js?v=5';
import {forms26} from './road26.js?v=3';
import {parts26} from './road26f.js?v=3';
import {blownV8,along} from './road22d.js?v=1';
const unit=t=>Math.min(1,Math.max(0,t)),smooth=t=>unit(t)**2*(3-2*unit(t)),mix=(a,b,t)=>a+(b-a)*t;
const BELT=.985; // where the flank meets the panel above it
const GATE=[.618,.455,1.704]; // the doors in the tail: half their width, foot, top
const CORE=along([[0,.007],[.440,.007],[.480,.200],[1.130,.200],[1.172,.540],[1.240,.580],[1.330,.606],[1.55,.668],[1.88,.712],[1.955,.738],[2.60,.742],[4.10,.740],[4.50,.730],[4.650,.712]]);
const TOP=along([[1.170,.990],[1.190,1.030],[1.240,1.052],[1.335,1.062],[1.42,1.030],[1.60,BELT],[4.7,BELT]]);
const skinAt=(d,x)=>{
 const u=Math.min(1,x/CORE(d));if(d<1.14)return mix(.180,.560,smooth((d-.440)/.03));
 return mix(.560,mix(TOP(d),d<1.6?mix(.955,BELT,smooth((d-1.17)/.16)):BELT,u**4),smooth((d-1.145)/.026));
};
export const SHAPES22F={
 delivery:{
  thin:true,front:.332,length:4.650,fairing:.05,crisp:.012,ownDoors:true,
  well:d=>d<.45?.004:d<1.15?.18:.60,sill:.350,flare:[0,.5,.6],sidewall:[0,0],shoulder:[.022,.020],shoulderAt:d=>d<.46?[.002,.003]:[.022,.020],
  arches:[[.008,-.200,0,1],[.452,.012,0,1]],
  body:[0,.43,.455,.480,.60,.90,1.12,1.138,1.150,1.162,1.172,1.190,1.24,1.33,1.45,1.60,1.80,1.90,1.955,2.10,2.60,3.18,3.70,4.10,4.40,4.56,4.650].map(d=>[d,skinAt(d,0),skinAt(d,9),CORE(d)]),
  nose:[[.420,.010],[.500,0]],tail:[[.440,.012],[.470,0],[.700,0],[.958,0],[.980,.010]],sweep:[0,.012],
  roof:[[1.345,1.200],[1.358,1.330],[1.385,1.420],[1.440,1.468],[1.745,1.588],[2.109,1.688],[2.563,1.758],[3.10,1.790],[3.84,1.798],[4.40,1.792],[4.575,1.780],[4.600,1.740],[4.618,1.500],[4.632,1.200]],pull:.022,
  cabin:{a:1.335,b:1.372,c:4.585,d:4.646,base:.734,roof:.694,door:1.420,quarter:1.920,drop:.050,closed:true,flat:true,low:.36,crown:.022,round:.050,blend:.14,margin:[.900,.930],trim:.014,header:.110,pillarless:true,pull:[.030,.020,-.004,-.004],
   plan:d=>Math.max(0,.740-CORE(Math.max(1.30,d)))},
  seat:1.900,trimming:['#d8d2c6','#a8a298'],cuts:[[0,.06,.14,.24,.36,.50,.64,.78,.90,1],[0,.12,.30,.55,.78,1]],columns:16,fan:20,
  bonnet:(d,x)=>skinAt(d,x),
  sideWidth(d,y,{w}){return w-.006+.008*Math.exp(-(((y-.968)/.010)**2))*smooth((d-1.30)/.06)-.012*smooth((.46-y)/.12)-.010*(1-smooth(Math.abs(d-1.932)/.012))*smooth((y-.38)/.03);},
  hem:(d,open)=>d<1.15?mix(.173,.440,smooth((d-.44)/.03)):Math.max(open,mix(.350,.425,smooth((d-3.60)/.9))),floor:d=>d<1.15?mix(.175,.445,smooth((d-.44)/.03)):mix(.358,.436,smooth((d-3.60)/.9)),
 },
};

export const WHEELS22F={
 // five plain spokes in a deep polished dish
 delivery:{count:5,width:.0290,lip:.030,twist:0,caliper:'#33363a',dish:.052,polished:true,bright:true,hub:true,taper:[1.35,1.0,.95,1.25],cap:'#b9babc',
  front:{count:5,width:.0270,lip:.024,twist:0,caliper:'#33363a',dish:.040,polished:true,bright:true,hub:true,taper:[1.35,1.0,.95,1.25],cap:'#b9babc'}},
};

// The wings and the board between them are one ribbon: its upper edge and its lower edge [station, height], end to end.
const UP=[[.052,.690],[.058,.752],[.110,.788],[.290,.834],[.518,.780],[.700,.652],[.882,.494],[1.110,.390],[1.336,.350],[2.000,.345],[2.640,.352],[2.735,.420],[2.795,.650],[2.965,.870],[3.200,.932],[3.440,.872],[3.640,.680],[3.790,.468],[3.940,.352],[4.040,.318]];
const LOW=[[.075,.668],[.090,.655],[.130,.660],[.300,.704],[.518,.644],[.700,.474],[.920,.322],[1.150,.246],[1.336,.226],[2.000,.216],[2.690,.216],[2.775,.262],[2.850,.630],[3.000,.790],[3.200,.838],[3.420,.784],[3.560,.640],[3.650,.420],[3.790,.284],[4.020,.262]];
const OUT=along([[.05,.780],[.075,.840],[.12,.890],[.30,.928],[.80,.920],[1.30,.905],[2.70,.905],[3.10,.930],[3.60,.930],[3.90,.905],[4.05,.880]]),IN=along([[.05,.620],[.09,.560],[.16,.520],[.35,.510],[.80,.530],[1.10,.500],[1.336,.560],[1.9,.680],[2.7,.720],[4.05,.720]]);

// Points of the outside by (distance from the nose, height) and, on the tail, (across, height), over the crease too.
const outside=ctx=>{
 const {side,rear,pane,screen}=ctx;
 const wall=(d,y,l=0)=>{if(y<=BELT)return side(d,y,l);const p=pane(d,Math.min(y,ctx.rail(d)[1]-.004));return [p[0]+l,p[1],p[2]];};
 const back=(x,y,l=0)=>{
  if(y<=BELT-.006)return rear(x,y,l);
  let lo=0,hi=1;for(let k=0;k<16;k++){const m=(lo+hi)/2;if(screen(2,m,0)[1]>y)lo=m;else hi=m;}
  const w=screen(2,lo,1)[0],p=screen(2,lo,Math.min(1,Math.abs(x)/w));return [x,p[1],p[2]+l];
 };
 return {wall,back};
};

export function features22f(kit){
 const {C,LIGHT,LENS,CHROME,METAL,steel,red,rubber,enamel,grille,seal,range,tint,grid}=kit;
 const tools=clubTools(kit),{dense}=forms26(kit),{hoop}=parts26(kit);
 const satin=C(.42,.1,.35),gloss=C(.16,.05,.89),deep=[.004,.005,.007],ink=[.010,.011,.013],clear=[.80,.81,.82],white=[.86,.855,.84],WHITE=C(.2,.02,.85),chrome=[steel,CHROME];
 return {
 delivery(ctx){
  const {g,G,S,hero,close,hi,far,paint,PAINT,bonnet,side,screen,dz,line,twin,blob}=ctx,{rod,box,drum}=tools.shop(ctx),{wall,back}=outside(ctx),shut=tint(paint,.15);
  const at=(x,y,d)=>[x,y,dz(d)],n1=close?(hero?28:15):hi?8:5;
  // The tombstone of the grille: half its outline from the top middle to the point, drawn in by i.
  const lean=y=>.075+(y-.30)*.165;
  const edge=(t,i)=>{const p=[[0,1.036-i*.9],[.070,1.040-i*.95],[.160,1.050-i],[.222-i*.6,1.048-i],[.252-i*.9,1.028-i*.8],[.262-i,.990-i*.5],[.262-i,.900],[.252-i,.740],[.222-i*.95,.590],[.165-i*.85,.455+i*.2],[.085-i*.55,.352+i*.7],[0,.296+i*1.2]],s=t*(p.length-1),q=Math.min(p.length-2,Math.floor(s)),u=s-q;return p[q].map((v,j)=>mix(v,p[q+1][j],u));};
  twin(()=>{
   // ---- wings and running board ----
   {const n=hero?76:close?26:hi?15:9,m=UP.length-1,X=along(UP.map((v,i)=>[i,v[0]])),Y=along(UP.map((v,i)=>[i,v[1]])),U=along(LOW.map((v,i)=>[i,v[0]])),V=along(LOW.map((v,i)=>[i,v[1]]));
    const rows=range(n,t=>{const i=t*m,d=X(i),y=Y(i),e=U(i),v=V(i),xo=OUT(d),xi=IN(d),r=.052,end=t<.001||t>.999;
     const top=(x,k)=>[x,mix(y,v,k),dz(mix(d,e,k))],body=close?[top(xi,.10),top(mix(xi,xo,.35),0),top(mix(xi,xo,.72),0),top(xo-r*.55,.05),top(xo-r*.12,.20),top(xo,.46),top(xo-r*.10,.78),top(xo-r*.45,.97),top(xo-r,1),top(mix(xi,xo,.4),1),top(xi,.9)]:[top(xi,.10),top(xo-r*.6,.02),top(xo,.45),top(xo-r*.6,1),top(xi,.9)];
     const loop=[...body,body[0]];return end?loop.map(p=>[p[0],mix(y,v,.5),dz(mix(d,e,.5))]):loop;});
    grid(g,rows,white,WHITE,false);}
   // ---- the apron: a white V from the wings to its point under the grille ----
   {const o=t=>[mix(.560,0,t),mix(.735,.172,t**1.15)-.035*Math.sin(t*Math.PI),mix(.200,-.012,t)],q=t=>{const a=edge(mix(.50,1,t),-.006);return [a[0],a[1],lean(a[1])+.030];};
    grid(g,range(close?11:hi?6:5,t=>{const a=o(t),b=q(t);return (close?[[-.02,.10],[-.03,.040],[0,.006],[.10,0],[.5,0],[1,0]]:[[0,.05],[.1,0],[1,0]]).map(([k,l])=>at(Math.max(0,mix(a[0],b[0],k)),mix(a[1],b[1],k),mix(a[2],b[2],k)+l-.020*Math.sin(unit(k)*Math.PI)));}),white,WHITE,false);}
   // ---- grille: bright shell with a point at the foot, dark bars ----
   {const N=close?20:hi?9:6,ring=(prof,c,m)=>grid(g,range(N,t=>prof.map(([i,d])=>{const [x,y]=edge(t,i);return at(Math.max(0,x),y,lean(y)+d);})),c,m,false);
    ring(!close?[[.004,.120],[0,.010],[.034,.004]]:[[.050,.130],[.010,.128],[0,.110],[0,.018],[.007,.003],[.018,-.004],[.030,.002],[.034,.014]],...chrome);
    grid(g,range(N,t=>[0,1].map(k=>{const [x,y]=edge(t,.032);return at(Math.max(0,x)*k,y,lean(y)+.020);})),deep,grille,true);
    if(hi){const n=close?(hero?9:7):4;for(let j=0;j<n;j++){const x=.012+j*.200/n;let lo=.5,up=1;for(let k=0;k<12;k++){const q=(lo+up)/2;if(edge(q,.036)[0]>x)lo=q;else up=q;}const y=edge(lo,.036)[1];rod([[x,y+.004,lean(y)+.016],[x,.992,lean(.992)+.016]],close?.0052:.0075,[.090,.092,.098],satin,close?5:4);}
     if(close)grid(g,range(5,t=>{const x=.170*t;return [at(x,1.012,lean(1.0)+.004),at(x,.960+.032*Math.sin(Math.min(1,t*1.1)*Math.PI/2)**2,lean(.97)+.006)];}),...chrome,false);}}
   // lamps
   {const o=[.392,.835,.160],prof=far?[[.0005,-.02],[.112,.01],[.080,.15]]:!hi?[[.0005,-.034],[.098,-.010],[.115,.024],[.084,.120],[.0005,.158]]:[[.098,-.010],[.112,.000],[.115,.024],[.108,.066],[.084,.120],[.046,.150],[.0005,.158]];
    drum(o,'z',prof,...chrome,n1);if(!far){drum(o,'z',[[.0005,-.034],[.036,-.032],[.066,-.024],[.088,-.012],[.098,-.006]],clear,LENS,n1);rod([[.392,.730,.215],[.300,.640,.235],[.230,.620,.225]],.018,...chrome,close?7:4);}}
   // ---- the cowl in white ----
   if(!far){const ds=hi?[1.166,1.172,1.186,1.215,1.268]:[1.166,1.215,1.268],us=range(close?8:4,t=>t),ys=range(close?6:3,t=>mix(.930,.400,t));
    grid(g,ds.map((d,j)=>{const w=CORE(d)-.030,l=d>1.26?.002:.012;return [...us.map(u=>{const p=bonnet(d,w*u);return [p[0],p[1]+l,p[2]-(j<2?.008:0)];}),...ys.map(y=>{const p=side(d,y);return [p[0]+l,y,p[2]-(j<2?.008:0)];})];}),white,WHITE,false);
    grid(g,range(close?6:4,t=>range(2,k=>{const u=t,w=CORE(1.166)-.030,p=bonnet(1.166,w*u);return at((w+.020)*u,mix(p[1]+.012,.400,k),1.156);})),white,WHITE,true);}
   // ---- cab: door, windows, screen, peak ----
   if(hi)line(wall,close?dense([[1.930,1.300],[1.930,.400],[1.330,.400],[1.330,1.300]],.10):[[1.930,1.300],[1.930,.400],[1.330,.400],[1.330,1.300]],.0052,shut,seal,.004);
   blob(wall,[[1.660,.946,.958],[1.690,.942,.962],[1.840,.948,.956]],...chrome,.020,{n:9,across:3,r0:.006,r1:.006});
   {const Y0=BELT+.004,sup=(c,s,p)=>[Math.sign(c)*Math.abs(c)**p,Math.sign(s)*Math.abs(s)**p],[cd,cy,rd,ry]=[1.636,1.172,.222,.106],d0=1.350,d1=1.960;
    const N=hero?44:close?18:hi?10:7,ring=k=>range(N,t=>{const a=t*2*Math.PI,[c,s]=sup(Math.cos(a),Math.sin(a),.26);return [cd+(rd+k)*c,cy+(ry+k)*s];});
    const out=range(N,t=>{const a=t*2*Math.PI,c=Math.cos(a),s=Math.sin(a),m=Math.max(Math.abs(c),Math.abs(s)),u=c/m,v=s/m;return [u<0?mix(cd,d0,-u):mix(cd,d1,u),v<0?mix(cy,Y0,-v):mix(cy,1.72,v)];});
    const rows=(close?[[0,.000],[.004,.012],[.014,.018],[.026,.015],[.036,.008]]:[[0,.006],[.036,.008]]).map(([k,l])=>ring(k).map(([d,y])=>wall(d,y,l))),r=ring(.036);
    for(const k of close?[.33,.66,1]:[1])rows.push(r.map((v,i)=>wall(mix(v[0],out[i][0],k),mix(v[1],out[i][1],k),k===1&&out[i][0]===d1?.001:.008)));
    grid(g,range(N,t=>{const i=Math.round(t*N);return rows.map(q=>q[i]);}),paint,PAINT,false);}
   {const pw=(v,e)=>Math.sign(v)*Math.abs(v)**e,N=hero?26:close?14:hi?6:5,q=(a,k,e)=>[.440+pw(Math.sin(a),e)*mix(.345,.560,k),pw(Math.cos(a),e)*mix(.800,1,k)];
    grid(g,range(N,t=>{const a=mix(-Math.PI/2,Math.PI/2,t);return [[0,.24,.002],[.05,.24,.018],[.20,.22,.020],[.32,.20,.010],[1,.08,.006]].map(([k,e,l])=>{const [v,u]=q(a,k,e),p=screen(0,unit(v),Math.max(0,u));return [p[0]+(u>.95?l*.6:0),p[1]+l*.1,p[2]-l];});}),paint,PAINT,false);
    // (its foot let down on to the cowl)
    grid(g,range(close?10:4,u=>{const p=screen(0,0,u);return [[p[0],p[1]+.006,p[2]-.006],[p[0]*1.004,Math.min(p[1],skinAt(1.322,p[0]))-.010,dz(1.318)]];}),paint,PAINT,false);}
   {const sec=hi?[[1.560,.004,.96],[1.440,.008,1],[1.320,1.430,1],[1.230,1.392,1],[1.206,1.378,1],[1.202,1.366,1],[1.212,1.354,1],[1.350,1.340,1]]:[[1.480,.006,1],[1.206,1.378,1],[1.212,1.354,1],[1.350,1.340,1]];
    const roofAt=(d,u)=>{let lo=0,up=1;for(let k=0;k<14;k++){const m=(lo+up)/2;if(screen(1,m,u)[2]<dz(d))lo=m;else up=m;}return screen(1,lo,u);},W=d=>mix(.590,.636,unit((d-1.20)/.25)),P=([d,y],u)=>{if(y<.5){const p=roofAt(d,u*.985);return [p[0],p[1]+y,p[2]];}return at(W(d)*u,y-.012*u**4,d);};
    grid(g,range(close?10:4,u=>sec.map(q=>P(q,u))),paint,PAINT,true);
    if(!far)grid(g,sec.slice(1).map(q=>{const p=P(q,1);return [p,[p[0]-.004,Math.min(p[1],1.342),p[2]]];}),paint,PAINT,true);}
   // the box behind the cab stands a little proud; filler cap low down ahead of the wing
   if(close)g.tube(range(hero?10:6,t=>wall(1.955,mix(.40,1.60,t),.002)),.010,.006,{sides:close?6:4,c:paint,m:PAINT,up:[0,0,1]});
   if(!far)for(const [p,q] of [[1.334,1.926],[1.936,4.630]])grid(g,range(close?7:4,t=>(close?[[.972,.001],[.978,.010],[.990,.013],[1.002,.010],[1.024,.002]]:hi?[[.972,.001],[.990,.012],[1.024,.002]]:[[.972,.008],[1.024,.004]]).map(([y,l])=>wall(mix(p,q,t),y,l))),paint,PAINT,true);
   if(hi){const p=side(2.520,.462);drum([p[0],.462,2.520],'x',[[.086,-.010],[.080,.012],[.066,.014],[.060,.004],[.052,.006],[.044,.016],[.0005,.020]],paint,PAINT,close?22:10);}
   // ---- tail: two doors with tall oval lights, lamps, plate ----
   {const N=hero?34:close?20:hi?10:7,cx=.312,cy=1.325,ov=(k,l)=>range(N,t=>{const a=t*2*Math.PI;return back(cx+(.152+k)*Math.cos(a),cy+(.268+k)*Math.sin(a),l);}),c0=back(cx,cy,.004);
    grid(g,range(N,t=>[c0,ov(0,.004)[Math.round(t*N)]]),[.018,.022,.028],gloss,true);
    if(hi){const r=(close?[[0,.003],[.004,.016],[.014,.018],[.024,.012],[.030,.001]]:[[0,.003],[.010,.018],[.030,.001]]).map(([k,l])=>ov(k,l));grid(g,range(N,t=>r.map(q=>q[Math.round(t*N)])),paint,PAINT,true);}}
   if(hi){const [w,y0,y1]=GATE;line(back,dense([[.003,y0],[w-.02,y0],[w,y0+.02],[w,y1-.04],[w-.04,y1],[.003,y1]],.06),.0056,shut,seal,.005);line(back,dense([[.004,y0],[.004,y1]],.06),.0070,shut,seal,.005);
    grid(g,range(close?6:3,t=>[[.968,.001],[.974,.009],[.990,.011],[1.006,.009],[1.020,.002]].map(([y,l])=>back(mix(.012,w-.012,t),y,l))),paint,PAINT,false);if(close)for(const y of [.640,1.080,1.560])drum([w+.004,y,back(w,y)[2]-dz(0)+.006],'y',[[.0005,-.036],[.011,-.036],[.011,.036],[.0005,.036]],paint,PAINT,8);}
   if(!far)blob(back,[[.030,.962,.982],[.060,.956,.988],[.190,.964,.980]],...chrome,.022,{n:9,across:3,r0:.008,r1:.006});
   {const z=back(.480,.600)[2]-dz(0);drum([.480,.600,z],'z',far?[[.044,-.03],[.0005,.03]]:[[.052,-.02],[.058,.006],[.056,.018],[.044,.022]],...(far?[red,LIGHT]:chrome),n1);if(!far)drum([.480,.600,z],'z',[[.045,.018],[.034,.030],[.018,.037],[.0005,.040]],red,LIGHT,n1);}
   if(hi){const z=back(0,.640)[2];g.tube([[0,.712],[.148,.712],[.158,.702],[.158,.578],[.148,.568],[0,.568]].map(([x,y])=>[x,y,z+.008]),.0060,.0060,{sides:close?6:4,c:steel,m:CHROME});}
   if(far)return;
   // ---- running gear ----
   rod([[0,.290,.332],[.34,.290,.332],[.50,.310,.332],[.74,G.rF,.332]],.034,...chrome,close?9:5);
   rod([[0,.360,.300],[.30,.350,.300],[.52,.315,.310]],.018,...chrome,close?7:4);
   if(hi)drum([.640,G.rF,S.front],'x',close?[[.050,-.075],[.126,-.060],[.134,-.030],[.126,-.016],[.134,0],[.120,.050]]:[[.050,-.075],[.130,-.060],[.120,.050]],...chrome,close?18:9);
   if(hi)rod([[.450,.230,.270],[.400,.560,.340]],.018,...chrome,close?8:4);
   rod([[.340,.390,.460],[.440,.340,1.00],[.500,.300,1.60],[.500,.300,4.10]],.036,ink,satin,close?7:4);
   // five short pipes a side, swept back to a row of mouths under the board
   for(let j=0;j<5;j++)if(close||j%2===0){const d=.640+j*.108,e=.880+j*.132;if(hi)g.tube([[.290,.690,d],[.390,.670,d+.010],[.470,.520,d+.050],[.560,.300,mix(d,e,.55)],[.700,.172,e-.070],[.850,.140,e]].filter((_,q)=>close||q!==1&&q!==4).map(([x,y,q])=>at(x,y,q)),close?.034:.042,close?.034:.042,{sides:hero?9:close?6:4,c:steel,m:CHROME});
    drum([.852,.140,e+.002],'x',!hi?[[.052,-.020],[.0005,.004]]:!close?[[.052,-.020],[.052,.012],[.0005,.004]]:[[.034,-.020],[.052,-.010],[.052,.012],[.040,.016],[.030,.004],[.0005,0]],...chrome,close?(hero?18:9):6);}
   if(hi){box(.800,.158,2.180,.060,.070,.90,...chrome);for(const d of close?[1.80,1.98,2.18,2.38,2.56]:[1.80,2.56])box(.806,.160,d,.070,.094,.040,...chrome);}
  });
  // ---- the engine: a second tier on the blower, a wide mouth over it ----
  blownV8(kit,ctx,tools,{D:.860,Y:.752});
  {const F=(rows,c,m,o)=>g.loft(rows.map(([d,w,bot,top])=>({x:0,z:dz(d),w,bot,top,e:o?.e||4})),{seg:far?8:hero?26:close?16:8,sub:1,c,m});
   F([[.590,.220,.895,1.020],[.606,.250,.890,1.030],[1.070,.250,.890,1.030],[1.086,.220,.895,1.020]],...chrome,{e:4});
   if(close)for(let j=0;j<4;j++)box(0,.960,.690+j*.107,.272,.128,close?.046:.050,...chrome);
   F([[.640,.170,1.020,1.080],[.660,.190,1.020,1.085],[1.030,.190,1.020,1.085],[1.050,.170,1.020,1.080]],...chrome,{e:5});
   F([[.500,.386,1.096,1.262],[.486,.420,1.080,1.278],[.498,.434,1.074,1.284],[.530,.416,1.080,1.276],[.620,.350,1.078,1.256],[1.060,.270,1.076,1.194],[1.092,.230,1.082,1.180],[1.098,.150,1.100,1.160]],...chrome,{e:3.2});
   F([[.512,.372,1.102,1.256],[.516,.004,1.178,1.182]],deep,grille,{e:3});
   if(hi){rod([[-.180,1.180,.500],[.180,1.180,.500]],.0060,...chrome,5);if(close)twin(()=>{for(let j=0;j<3;j++)rod([[.028+j*.062,1.092,.502],[.028+j*.062,1.266,.502]],.0055,...chrome,5);});}}
  if(!far){
   box(0,.700,.290,.38,.50,.050,ink,grille);if(hi){rod([[-.100,.900,.330],[-.150,.910,.440],[-.090,.860,.600]],.026,ink,rubber,8);drum([0,.905,.560],'z',[[.0005,-.05],[.052,-.05],[.060,-.03],[.060,.03]],ink,rubber,close?16:8);}
   box(0,.445,.80,.30,.050,.70,ink,satin);
   rod([[-.62,G.rR,S.front+G.WB],[.62,G.rR,S.front+G.WB]],.046,ink,satin);drum([0,G.rR,S.front+G.WB+.05],'z',[[.140,-.10],[.140,.02],[.100,.070],[.0005,.090]],steel,METAL);
  }
  for(const k of [0,1]){const R=k?G.rR:G.rF;hoop(ctx,k,[[R-.018,.0010],[R-.020,.0060],[R-.032,.0060],[R-.034,.0010]],[.66,.020,.016],enamel);}
 },
 };
}

export function openers22f(kit,{tools,moving,carve,lacquer}){
 const {C,CHROME,METAL,steel,black,rubber,enamel,range,grid}=kit;
 const satin=C(.42,.1,.35),cloth=C(.70,.03,.10),sheen=C(.38,.30,.30),pale=[.60,.565,.50],cream=[.74,.70,.62],ink=[.010,.011,.013],wood=[.36,.18,.070],card=[.52,.34,.18],chrome=[steel,CHROME];
 return {
 // Two doors part in the tail; the load bay is lined in buttoned cloth over a wooden floor.
 delivery(ctx,parts){
  const {g,dz,paint,PAINT}=ctx,{box,form,rod}=tools(ctx),{wall,back}=outside(ctx),[w,h0,h1]=GATE;
  const T=.032,lining=[cream,sheen],tails=[-1,1].map(s=>[8,s*(w+.010),1,4.628]),skin=r=>lacquer(r)&&r[5]>.3?[T,...lining]:null;
  // The flat deck at the height of the crease, which closes the body under a glazed cabin, has no place in a van.
  carve(ctx,[{pick:([x,y,d],t)=>t<parts.cabin&&y>BELT-.03&&Math.abs(x)<(d>4.5?w-.01:.690)&&d>1.62}],kit);
  for(const j of [0,1])carve(ctx,[{pick:([x,y,d])=>d>4.3&&(j?x>0:x<0)&&Math.abs(x)<w+.25&&y>h0-.3&&y<h1+.12&&Math.abs(dz(d)-back(x,y)[2])<.060,cut:[[j?1:-1,0,0,w],[0,1,0,h1],[0,-1,0,-h0]],hinge:tails[j],back:skin,jamb:([x,y,d])=>Math.abs(x)<.002?null:[x,y,d-.050]}],kit);
  const quilt=(at,nu,nv,k,c0,m,flip=false)=>grid(g,range(nu*4,s=>range(nv*4,t=>{const p=s*nu,q=t*nv,h=Math.abs(Math.sin(Math.PI*(p+q))*Math.sin(Math.PI*(p-q)));return at(s,t,k*Math.sqrt(h));})),c0,m,flip);
  tails.forEach((hinge,j)=>moving(ctx,hinge,()=>{const s0=j?1:-1;quilt((s,t,l)=>{const o=back(s0*mix(.040,w-.045,s),mix(.520,.930,t));return [o[0],o[1],o[2]-T-.016-l];},2,2,.020,pale,sheen,!j);
   box(s0*.300,.975,4.585,.44,.022,.030,...chrome);}));
  const F=.500,Z0=2.040,Z1=4.560,at=(x,y,d)=>[x,y,dz(d)],inner=(d,y)=>wall(d,y)[0]-.045;
  // floor of planks with bright strips, boxes over the wheels, a bright threshold
  for(let j=0;j<9;j++){const x=-.660+j*.1467;grid(g,range(2,t=>[.004,.1427].map(o=>at(x+o,F,mix(Z0,Z1,t)))),wood.map(v=>v*(j%2?1:.82)),sheen,true);if(j)box(x,F+.001,(Z0+Z1)/2,.008,.006,Z1-Z0,steel,METAL);}
  grid(g,range(4,u=>{const x=mix(-w,w,u);return [at(x,F,Z1),at(x,h0,4.600),[x,h0-.001,back(x,h0)[2]-.004]];}),steel,METAL,true);
  for(const s of [-1,1])form(s*.640,[[2.690,.10,F,.66],[2.790,.14,F,.82],[3.560,.14,F,.82],[3.660,.10,F,.66]],ink,rubber,{e:5,seg:14});
  // walls: ribbed grey below, buttoned above; the roof; a partition behind the cab
  for(const s of [-1,1]){const n=60;
   grid(g,range(n,t=>{const d=mix(Z0,Z1-.02,t),r=(Math.round(t*n)%2)*.010;return [F,.760,1.010].map(y=>at(s*(Math.min(.690,inner(d,Math.min(y,.94)))-r),y,d));}),[.20,.19,.18],sheen,s>0);
   quilt((u,v,l)=>{const d=mix(Z0,Z1-.02,u),y=mix(1.022,Math.min(1.700,ctx.rail(d)[1]-.060),v);return at(s*(inner(d,y)-l),y,d);},8,2,.024,pale,sheen,s>0);
   box(s*.672,1.014,(Z0+Z1)/2,.016,.022,Z1-Z0-.04,...chrome);
   grid(g,range(8,t=>{const y=mix(h0,h1-.02,t);return [w,mix(w,.70,.5),.690].map(x=>[s*Math.min(x,inner(4.5,y)+.01),y,back(Math.min(x,inner(4.5,y)-.02),y)[2]-.052]);}),cream,sheen,s<0);}
  grid(g,range(8,t=>range(6,u=>{const d=mix(Z0,Z1,t),x=mix(-.640,.640,u);return at(x,ctx.rail(d)[1]-.045-.010*(x/.64)**2,d);})),cream,cloth,true);
  grid(g,range(5,u=>[F,1.02,1.66].map(y=>at(mix(-.690,.690,u),Math.min(y,ctx.rail(Z0)[1]-.045),Z0))),[.20,.19,.18],sheen);
  // the load: three crates tied with tape, a rail along the roof
  for(const [x,d,W,H,D] of [[-.300,2.700,.46,.40,.50],[.260,2.560,.42,.62,.46],[-.200,3.420,.40,.30,.42]]){box(x,F+H/2+.004,d,W,H,D,card,cloth);box(x,F+H+.006,d,.060,.006,D+.004,paint,PAINT);box(x,F+H/2+.004,d+D/2+.002,.060,H,.006,paint,PAINT);}
  rod([[-.40,1.660,2.20],[-.40,1.690,4.40]],.010,...chrome,8);rod([[.40,1.660,2.20],[.40,1.690,4.40]],.010,...chrome,8);
  // cab: floor, lower halves of the seats
  grid(g,range(3,u=>[1.180,Z0].map(d=>at(mix(-.560,.560,u),.470,d))),black,rubber);
  for(const s of [-1,1])form(s*.290,[[1.500,.36,.47,.760],[1.540,.42,.47,.800],[1.860,.42,.47,.800],[1.920,.38,.47,1.000]],cream,cloth,{e:4,seg:16});void satin;
 },
 };
}

// What this file adds to the garage (roadload.js fetches it when one of its cars is wanted).
export const pack={shapes:SHAPES22F,wheels:WHEELS22F,features:features22f,openers:openers22f};
