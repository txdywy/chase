// Original 1970 US Swingin' Wing 6422 light-green Spectraflame. Two
// individual transparent long pods over white seats, forked ridged nose,
// fixed white overhead toy wing and a real separate cast motor that slides
// straight out of the rear (not a fictitious opening bonnet).
import{tailor,shell,lipOver}from'./road100-tailor.js?v=2';import{fit}from'./road100-sport.js?v=2';import{five,mix,smooth,bump}from'./road100-trim.js?v=1';import{parts26}from'./road26f.js?v=4';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';import{facing}from'./road21forms.js?v=1';
const key='vintage-6422-us-lightgreen',L=4.03,F=.86,WB=2.45,Z=F+WB,C0=2.06,CR=.83,CW=.262,CS=.36,M0=2.96,M1=3.98;
const shape=fit({...shell,eliteCompactLOD:true,ownDoors:true,front:F,length:L,sill:.235,clearance:.025,fairing:.060,crisp:.013,shoulder:[.075,.054],sidewall:[.006,.009],columns:19,eye:.24,well:d=>.47+.17*bump(d-F,.52)+.15*bump(d-Z,.47),arches:[[.302,.011,0,1],[.342,.013,0,1]],
 body:[[0,.323,.401,.665],[.07,.361,.449,.742],[.20,.399,.482,.819],[.43,.455,.549,.899],[.65,.511,.616,.946],[.86,.577,.672,.956],[1.10,.606,.684,.946],[1.36,.621,.671,.914],[1.63,.635,.662,.881],[1.88,.642,.664,.885],[2.14,.650,.671,.902],[2.42,.651,.687,.918],[2.68,.675,.708,.932],[2.96,.720,.753,.951],[3.20,.759,.782,.974],[3.38,.769,.797,.976],[3.57,.752,.790,.966],[3.77,.712,.766,.915],[3.96,.670,.745,.869],[4.03,.655,.741,.857]],
 nose:[[.235,.16],[.30,.10],[.37,.054],[.43,.010],[.49,.06]],tail:[[.25,.096],[.39,.052],[.59,.014],[.71,.008]],sweep:[.130,.095],
 cabin:{a:1.22,b:1.83,c:2.48,d:2.89,base:.65,roof:.55,door:2.42,quarter:2.69,open:{opaqueCowl:true},solo:true,low:.20},seat:2.13,trimming:['#efece0','#d7d2c5',true],
 frontLid:{start:1.21,end:2.91,half:d=>.65*Math.sqrt(Math.max(.008,1-((d-C0)/.88)**2)),open:.275},lid:{start:M0,end:M1,half:d=>.46+.028*bump(d-3.51,.45),open:.270,c:'#1a1e1c',m:[.55,.03,.20]},
 bonnet(d,x,{yc,yh,f}){const a=1-smooth((d-1.17)/.40),tri=.047*bump(x-.10,.075)*a+.072*bump(x-.38,.105)*a;return mix(yc,yh,f*f)+tri+.031*bump(d-Z,.52)*bump(x-.73,.20);},
 sideWidth(d,y,{w,t,top,axles}){return w-.028*t*t-.052*bump(d-2.09,.72)*bump(y-.47,.21)+lipOver(axles,d,y,top,.011);},hem:(d,o)=>Math.max(o,.235),floor:()=>.235},[.300,.338])(WB);
const W={...five,count:5,width:.038,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.66,.95,1.42,2],cap:'#d6d7d0',tone:'#c2c5c0',caliper:'#34332e'};
const cast=lin('#c1c3be'),black=lin('#191d1a'),ivory=lin('#f0ece0'),white=lin('#efeee4'),glass=lin('#adbcb5'),orange=lin('#da772b');
const b=tailor(key,{shape,wheel:W,parts:t=>{
 const{ctx,g,G,dz,hi,close,hero,grid,range,pick,twin,bonnet,side,stern,prow,box,rod,drum,paint,PAINT,C}=t,M=t.kit.METAL,mat=C(.51,.03,.24),poly=C(.43,.03,.43),glassMat=[K.GLASS,.055,.38,.76],face=facing(g,grid);
 // The original casting has a rear opening for the captive motor: remove
 // the flat central rear-face patch only. Preserve the raised outer wings.
 const keep=[];for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);if(q.every(j=>{const k=j*STRIDE,d=g.v[k+2]-G.z0;return g.v[k+16]===0&&d>L-.22&&Math.abs(g.v[k])<.52&&g.v[k+1]>.28&&g.v[k+1]<.73&&Math.abs(g.v[k+5])>.43;}))continue;keep.push(...q);}g.i=keep;
 // Separate zinc side skirt with rounded forward and rear end contours.
 twin(()=>{grid(g,range(pick(34,20,11,6),u=>{let d=mix(1.13,2.96,u),fade=smooth((d-1.13)/.18)*smooth((2.96-d)/.20);return[side(d,.237,.005),side(d,.237+.172*fade,.008),side(d,.237+.184*fade,.004)];}),cast,M,true);
  drum([.215,.363,.080],'z',[[.062,-.055],[.072,-.029],[.061,.021],[.034,.034],[.001,.034]],cast,M,pick(18,12,8,5));
 });
 // The centre spine separates the two transparent closed cocoons. The
 // opening beneath them is real, with individually molded ivory seats.
 // Remold the actual green deck between and around the two ellipse
 // apertures so that no dark rectangular generic cavity is visible.
 // The individual canopy footprints above remain real open cut-outs.
 const width=d=>CW*(.87+.13*smooth((d-1.3)/.8))*Math.sqrt(Math.max(0,1-((d-C0)/CR)**2)),outerWidth=d=>.65*Math.sqrt(Math.max(.008,1-((d-C0)/.88)**2));
 for(const s of[-1,1]){
  face(range(pick(48,30,16,8),u=>{const d=mix(1.205,2.915,u),inside=Math.max(0,CS-width(d)+.007);return range(pick(12,7,4,2),v=>bonnet(d,s*mix(0,Math.min(inside,outerWidth(d)+.010),v),.007));}),paint,PAINT,[0,1,0]);
  face(range(pick(48,30,16,8),u=>{const d=mix(1.205,2.915,u),far=Math.max(outerWidth(d)+.035,.76),near=Math.min(far,CS+width(d)-.009);return range(pick(9,6,3,2),v=>bonnet(d,s*mix(near,far,v),.007));}),paint,PAINT,[0,1,0]);
 }

 box(0,.299,2.07,1.21,.046,1.50,black,mat);
 for(const s of[-1,1]){
  const x=s*CS;
  g.loft([[1.77,.18,.31,.43],[1.94,.31,.31,.49],[2.22,.32,.31,.53],[2.43,.25,.31,.58]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.7})),{seg:pick(18,12,8,5),sub:1,c:ivory,m:mat});
  g.loft([[2.31,.26,.49,.735],[2.40,.26,.48,.75],[2.49,.19,.48,.71]].map(([d,w,bot,top])=>({x,z:dz(d),w,bot,top,e:3.2})),{seg:pick(16,10,7,5),sub:1,c:ivory,m:mat});
  // The pods are separate teardrop-shaped clear plastic pieces, with
  // elongated sloping windscreens and individually rounded rear ends.
  const at=(u,v,off=0)=>{const q=u*Math.PI*2,r=Math.cos(v*Math.PI/2),d=C0+.20*(1-r)+CR*r*Math.cos(q),w=CW*(.87+.13*smooth((d-1.3)/.8)),X=x+w*r*Math.sin(q);return[X,bonnet(d,Math.abs(X))[1]+.012+.305*Math.sin(v*Math.PI/2)*(0.72+.28*smooth((d-1.4)/1.2))+off,dz(d)];};
  face(range(pick(40,26,14,8),u=>range(pick(16,10,6,3),v=>at(u,v))),glass,glassMat,[0,1,0]);
  g.tube(range(pick(40,26,14,8),u=>at(u,0,.006)),.009,.009,{sides:hi?6:4,c:paint,m:PAINT});
  if(s<0&&hi){const Y=.68,d=1.80;rod([[x,.55,1.65],[x,Y,d]],.014,ivory,mat,7);let j0=g.n;g.tube(range(24,u=>[x+.086*Math.cos(u*Math.PI*2),Y+.066*Math.sin(u*Math.PI*2),dz(d-.035*Math.sin(u*Math.PI*2))]),.008,.008,{sides:6,c:ivory,m:mat});for(let i=j0;i<g.n;i++){let k=i*STRIDE;g.v[k+13]=x;g.v[k+14]=Y;g.v[k+15]=dz(d);g.v[k+16]=3;}}
 }
 // Fixed off-white molded overhead wing: two broad integral pylons and
 // separate rectangular curved wingskin, central molded indicator ridges.
 for(const s of[-1,1]){
  const strut=(u,v)=>[s*mix(.60,.57,v)+.032*(u-.5),mix(.695,1.30,v),dz(mix(2.74,3.10,u)+.105*v)];
  for(const o of[-.035,.035])face(range(pick(12,8,5,3),u=>range(pick(10,6,4,3),v=>{const a=strut(u,v);return[a[0]+o,a[1],a[2]];})),white,poly,[Math.sign(o),0,0]);
  box(s*.58,1.30,3.04,.12,.08,.57,white,poly);
 }
 const wing=(u,v,o=0)=>{const x=mix(-.80,.80,v),d=mix(2.68,3.44,u);return[x,1.34+.036*Math.sin(Math.PI*u)-.024*Math.abs(x/.80)**5+o,dz(d+.028*Math.abs(x/.80)**5)];};
 face(range(pick(20,12,7,4),u=>range(pick(30,18,9,5),v=>wing(u,v))),white,poly,[0,1,0]);
 face(range(pick(20,12,7,4),u=>range(pick(30,18,9,5),v=>wing(u,v,-.047))),white,poly,[0,-1,0]);
 for(const u of[0,1])face(range(pick(30,18,10,5),v=>[wing(u,v),wing(u,v,-.047)]),white,poly,[0,0,u?1:-1]);
 for(const v of[0,1])face(range(pick(20,12,7,4),u=>[wing(u,v),wing(u,v,-.047)]),white,poly,[v?1:-1,0,0]);
 if(hi){for(const x of[-.22,.22])rod([[x,1.385,2.76],[x,1.390,3.34]],.018,white,poly,8);for(let i=0;i<4;i++)rod([[-.15,1.394,3.00+i*.079],[.15,1.394,3.00+i*.079]],.012,white,poly,6);}
 // The original wheel-retention strip is orange on US copies and stays
 // attached to the body during the rear straight-slide demonstration.
 box(0,.285,3.31,.76,.035,.72,orange,poly);
 box(0,.238,2.07,1.42,.035,3.54,cast,M);for(const [d,r]of[[F,G.rF],[Z,G.rR]])rod([[-.67,r,d],[.67,r,d]],.030,cast,M,pick(11,8,6,4));
 // The real rear hump is a fixed die-cast canopy over the captive motor.
 // It must remain closed when the motor slides out; preserve the open slot.
 const rearTop=(u,v,h=0)=>{const d=mix(M0-.011,M1+.009,u),w=.46+.028*bump(d-3.51,.45)+.006;return bonnet(d,mix(-1,1,v)*w,.009+h);};
 face(range(pick(34,20,12,6),u=>range(pick(20,12,6,4),v=>rearTop(u,v))),paint,PAINT,[0,1,0]);
 face(range(pick(28,16,10,5),u=>range(pick(16,10,5,3),v=>rearTop(u,v,-.039))),paint,PAINT,[0,-1,0]);
 for(const v of[0,1])face(range(pick(28,16,10,5),u=>[rearTop(u,v),rearTop(u,v,-.039)]),paint,PAINT,[v?1:-1,0,0]);
 for(const u of[0,1])face(range(pick(20,12,6,4),v=>[rearTop(u,v),rearTop(u,v,-.039)]),paint,PAINT,[0,0,u?1:-1]);
 // Opening molded green rear arch frames the removable zinc motor.
 for(const s of[-1,1]){const at=(u,v)=>{const a=mix(0,Math.PI*.5,u),x=s*(.53*Math.cos(a)+.014*v),y=.30+.43*Math.sin(a)+.028*v;return[x,y,dz(L-.024+.012*v)];};face(range(pick(22,14,8,5),u=>range(hi?5:3,v=>at(u,v))),paint,PAINT,[0,0,1]);}
 // Real cast engine and its two integral exhaust rails are a single captive
 // piece. Geometry slides straight backward along the original slot.
 const start=g.n;
 // Captive sliding tongue remains in the rear slot even at full extension.
 box(0,.348,3.07,.29,.065,.64,cast,M);
 g.loft([[3.03,.58,.33,.54],[3.11,.78,.31,.62],[3.30,.88,.31,.66],[3.57,.88,.31,.65],[3.76,.75,.32,.57],[3.95,.68,.32,.49],[4.07,.75,.32,.51]].map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:4.1})),{seg:pick(26,16,10,6),sub:1,c:cast,m:M});
 box(0,.62,3.45,.47,.10,.57,cast,M);twin(()=>{box(.282,.558,3.45,.19,.11,.52,cast,M);for(let j=0;j<4;j++)box(.286,.627,3.22+j*.13,.17,.024,.065,cast,M);rod([[.326,.392,3.58],[.370,.39,3.85],[.371,.398,4.33]],.055,cast,M,pick(15,10,6,4));rod([[.284,.251,3.57],[.340,.27,3.95],[.340,.283,4.27]],.045,cast,M,pick(13,9,6,4));});
 for(const d of[3.27,3.50])box(0,.690,d,.26,.052,.13,cast,M);
 if(hero)for(let i=start;i<g.n;i++){let k=i*STRIDE;g.v[k+13]=0;g.v[k+14]=0;g.v[k+15]=G.z0;g.v[k+16]=29.5;}
 const{hoop:ring}=parts26(t.kit);for(let k=0;k<2;k++){const r=k?G.rR:G.rF;ring(hi?ctx:{...ctx,hi:true},k,hi?[[r-.018,.001],[r-.02,.004],[r-.033,.004],[r-.035,.001]]:[[r-.020,.003],[r-.033,.003]],[.72,.016,.020],t.kit.enamel,hi?undefined:10);}
}});
export const pack={...b,openers:()=>({[key]:()=>{}})};
