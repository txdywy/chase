// Original US 1970 Seasider physical 6413 in light green. Own open cargo
// bed, original exposed intake stacks, four bright side pipes, capped
// redline wheels, white-deck / orange-hull snap-in boat. The actual
// detachable plastic boat is the only moving assembly in studio mode.
import{tailor,shell,lipOver}from'./road100-tailor.js?v=2';import{fit}from'./road100-sport.js?v=2';import{five,mix,smooth,bump}from'./road100-trim.js?v=1';import{parts26}from'./road26f.js?v=4';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';
const key='vintage-6413-us-lightgreen',L=4.84,F=.86,WB=2.91,Z=F+WB,B0=2.78,B1=4.70;
const black=lin('#212325'),cast=lin('#c5c7c4'),white=lin('#f5eee1'),orange=lin('#e56415'),tail=lin('#a72d25'),red=[.72,.016,.020];
const S=fit({...shell,eliteCompactLOD:true,ownDoors:true,eye:.10,clearance:.033,sill:.294,fairing:.073,crisp:.013,sidewall:[.007,.008],arches:[[.345,.012,0,1],[.357,.014,0,1]],well:.52,front:F,length:L,shoulder:[.068,.052],columns:15,
 body:[[0,.790,.788,.833],[.09,.836,.831,.856],[.25,.877,.872,.889],[.50,.91,.902,.918],[.86,.937,.929,.932],[1.14,.947,.938,.938],[1.43,.95,.941,.94],[1.73,.95,.94,.94],[2.08,.95,.94,.942],[2.41,.949,.942,.947],[2.78,.953,.946,.951],[3.04,.965,.955,.954],[3.39,.973,.965,.963],[3.77,.979,.971,.972],[4.08,.977,.967,.968],[4.44,.956,.949,.950],[4.72,.921,.917,.919],[4.84,.889,.884,.883]],
 nose:[[.30,.08],[.37,.038],[.52,.008],[.72,.009],[.83,.023]],tail:[[.30,.079],[.43,.033],[.65,.007],[.79,.012],[.87,.018]],sweep:[.025,.025],
 roof:[[1.43,.94],[1.57,1.07],[1.75,1.22],[1.97,1.365],[2.15,1.416],[2.36,1.415],[2.55,1.367],[2.67,1.20],[2.80,.95]],
 cabin:{a:1.43,b:1.99,c:2.52,d:2.80,base:.734,roof:.55,door:2.47,quarter:2.53,sideOpen:true,periodSeat:true,crown:.029,round:.063,blend:.15,margin:[.93,.86],header:.058,trim:.014,low:.046,glassTint:'#6e858b',flat:true,screenInset:[[.04,.94],[.08,.91]]},seat:2.24,trimming:['#252529','#1c1c20',true],
 frontLid:{start:.41,end:1.36,half:d=>.415-.035*bump(d-.41,.14),open:.62},
 lid:{start:B0,end:B1,half:d=>.811-.018*bump(d-4.69,.13),open:.68,c:'#272729',m:[.65,.04,.24]},
 bonnet(d,x,{yc,yh,f}){return mix(yc,yh,f*f)+.045*bump(x,.20)*smooth((d-.37)/.12)*smooth((1.14-d)/.12);},
 sideWidth(d,y,{w,t,top,axles}){return w-.018-.028*t*t+.020*bump(d-F,.43)+.024*bump(d-Z,.49)+lipOver(axles,d,y,top,.014);},hem:(d,o)=>Math.max(.296,o),floor:()=>.295},[.322,.350])(WB);
const W={...five,count:5,twist:0,width:.028,lip:.027,dish:.028,bright:true,polished:true,hub:true,taper:[1.18,.88,1,1.22],cap:'#d7dbdc',tone:'#bfc4c4',caliper:'#383738'};
const b=tailor(key,{shape:S,wheel:W,parts:t=>{
 const{g,G,dz,ctx,hi,close,hero,far,prow,stern,side,bonnet,twin,grid,range,pick,line,blob,beam,rod,box,drum,paint,PAINT,satin,C}=t;
 const metal=[cast,t.kit.METAL],dark=C(.55,.03,.17),poly=C(.35,.05,.55),bodyMat=[paint,PAINT];
 blob(prow,[[-.774,.576,.794],[0,.576,.795],[.774,.576,.794]],black,dark,.012,{n:pick(22,16,9,5),r0:.012,r1:.012,rim:[.012,...metal,.016]});
 beam(prow,.83,[[.423,-.003],[.463,.054],[.519,.062],[.534,.004]],()=>[0,0,1],metal);
 // Eight intake trumpets of the original exposed die-cast big V8.
 const lift=bonnet(.84,0)[1]-.095;
 box(0,lift-.041,.83,.65,.082,.71,cast,t.kit.METAL);
 for(const x of[-.19,.19])for(let i=0;i<4;i++){const d=.57+i*.176;drum([x,lift+.017,d],'y',[[.033,-.018],[.033,.046],[.055,.077],[.058,.095],[.042,.107],[.030,.097],[.0005,.088]],cast,t.kit.METAL,pick(20,15,10,6));}
 // Body black painted side trim and two original bright side pipes per side.
 twin(()=>{grid(g,range(pick(36,22,10,5),u=>{const d=mix(1.26,3.20,u);return[side(d,.494,.005),side(d,.569,.005)];}),black,dark,true);
 for(const y of [.310,.263]){const X=d=>side(d,Math.max(y,.31))[0]+.012;rod([[X(1.35)-.065,y+.02,1.32],[X(1.43),y,1.43],[X(2.15),y,2.15],[X(3.12),y,3.12],[X(3.23)-.030,y+.014,3.23]],.022,cast,t.kit.METAL,pick(12,9,6,4));}});
 blob(stern,[[-.759,.57,.79],[0,.57,.792],[.759,.57,.79]],cast,t.kit.METAL,.012,{n:pick(20,14,8,5),r0:.014,r1:.014});
 twin(()=>blob(stern,[[.38,.65,.735],[.57,.65,.735]],black,dark,.018,{n:pick(12,10,6,4),r0:.008,r1:.008}));
 beam(stern,.82,[[.468,-.004],[.497,.052],[.551,.063],[.578,.004]],()=>[0,0,1],metal);
 // Open rear cargo bed: two snap slots are visible when the boat is removed.
 // Original paint covers side walls and bed floor, with cast zinc base below.
 box(0,.735,(B0+B1)/2,1.52,.036,B1-B0-.08,paint,PAINT);
 for(const s of [-1,1])box(s*.782,.812,(B0+B1)/2,.044,.202,B1-B0-.09,paint,PAINT);
 box(0,.805,B0+.06,1.52,.19,.039,paint,PAINT);box(0,.805,B1-.04,1.52,.19,.041,paint,PAINT);
 // Four rims around two molded receptacles on the rear bed shelf.
 twin(()=>{const x=.48,d=B1-.21;box(x,.758,d,.18,.05,.19,cast,t.kit.METAL);box(x,.789,d,.105,.012,.13,black,dark);
  for(const dx of [-.071,.071])rod([[x+dx,.786,d-.08],[x+dx,.786,d+.08]],.009,cast,t.kit.METAL,6);
 });
 // Original cargo tray is a plain cast floor; no modern ribbed liner.
 // Full orange plastic hull, rounded pointed bow toward the cab, white top
 // assembled as a distinct single snap-in toy. All geometry is in the
 // movable assembly and no glazed/cabin/wheels are included.
 const start=g.n;
 const rows=[[2.87,.08,.94,1.015],[2.96,.30,.89,1.055],[3.14,.64,.86,1.10],[3.39,.99,.86,1.14],[3.69,1.20,.87,1.15],[4.05,1.25,.88,1.14],[4.37,1.20,.90,1.12],[4.60,1.06,.93,1.095],[4.70,.93,.96,1.07]];
 g.loft(rows.map(([d,w,bot,top])=>({z:dz(d),w,bot,top,e:3.2})),{seg:pick(26,18,10,6),sub:1,c:orange,m:poly});
 g.loft(rows.map(([d,w,bot,top])=>({z:dz(d),w:w*.97,bot:top-.012,top:top+.081+.030*bump(d-3.65,.6),e:4.4})),{seg:pick(26,18,10,6),sub:1,c:white,m:poly});
 // Molded white deck rib / shallow molded cockpit rise, unpainted plastic.
 if(hi){for(const s of[-1,1])rod([[s*.30,1.219,3.52],[s*.35,1.244,3.75],[s*.34,1.241,4.33]],.012,white,poly,8);}
 for(const s of[-1,1])box(s*.48,.844,B1-.21,.095,.095,.11,orange,poly);
 if(hero)for(let i=start;i<g.n;i++){const k=i*STRIDE;g.v[k+13]=0;g.v[k+14]=0;g.v[k+15]=G.z0;g.v[k+16]=26.5;}
 // Fixed floor, axles and original cap wheel redline ring at every LOD.
 box(0,.29,L*.5,1.43,.037,L*.64,cast,t.kit.METAL);
 for(const [d,r] of [[F,G.rF],[Z,G.rR]])rod([[-.61,r,d],[.61,r,d]],.026,cast,t.kit.METAL,pick(10,8,5,4));
 const{hoop}=parts26(t.kit);for(let k=0;k<2;k++){const R=k?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},k,hi?[[R-.018,.001],[R-.020,.004],[R-.033,.004],[R-.035,.001]]:[[R-.02,.003],[R-.033,.003]],red,t.kit.enamel,hi?undefined:10);}
}});
export const pack={...b,openers:()=>({[key]:()=>{}})};
