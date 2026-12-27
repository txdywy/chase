// Modelled optional physical overlanding parts used by the official Elite 64
// Mod Shop releases. Every vehicle chooses its own measured mounts, dimensions
// and colors. No accessory counts as an additional release or an unverified hinge.
import {lin} from './mesh.js?v=5';
const black=lin('#202226'),silver=lin('#bfc1c0'),gray=lin('#65696a'),red=lin('#bc2529'),orange=lin('#d65027');
export function overlandKit(t){
 const {g,dz,rod,drum,box,range,grid,hi,close,hero,far,gloss,satin,C}=t,metal=t.kit.METAL,mat=C(.43,.08,.34);
 function rack({a,b,y,w=.70,color=black,bar=.027,top=.10,slats=6,lights=false,lamps=4}){
  // Fixed transverse roof mounts and two rail sides, independently attached.
  for(const s of [-1,1]){
   for(const d of [a+.13,b-.13])box(s*(w-.095),y-.045,d,.15,.10,.14,color,satin);
   rod([[s*w,y,a],[s*w,y,b],[s*w,y+top,b],[s*w,y+top,a],[s*w,y,a]],bar,color,satin,hi?8:5);
  }
  for(let j=0;j<(hi?slats:Math.max(3,Math.ceil(slats/2)));j++){const d=a+(b-a)*j/((hi?slats:Math.max(3,Math.ceil(slats/2)))-1);rod([[-w,y,d],[w,y,d]],bar,color,satin,hi?8:4);}
  for(const d of [a,b])rod([[-w,y+top,d],[w,y+top,d]],bar,color,satin,hi?8:4);
  if(lights){
   for(let j=0;j<lamps;j++){const x=(j-(lamps-1)/2)*.275;drum([x,y+top+.025,a-.025],'z',[[.069,.035],[.085,.019],[.085,-.028],[.069,-.054],[.062,-.056]],black,satin,hi?18:8);drum([x,y+top+.025,a-.085],'z',[[.064,-.004],[.052,-.012],[.001,-.014]],silver,t.kit.LENS,hi?18:8);}
  }
 }
 function board({side=1,a,b,y,x,vertical=true,color=silver,w=.23}){
  // Perforated physical traction board: frame and separate holes via rib lattice,
  // neither a solid fake black texture nor a huge undifferentiated block.
  const z0=a,z1=b,center=(z0+z1)/2,n=hi?12:5;
  if(vertical){
   for(const yy of [y-w/2,y+w/2])rod([[side*x,yy,a],[side*x,yy,b]],.018,color,metal,hi?8:4);
   for(let j=0;j<=n;j++){const d=a+(b-a)*j/n;rod([[side*x,y-w/2,d],[side*x,y+w/2,d]],.013,color,metal,hi?6:4);}
   rod([[side*x,y,a],[side*x,y,b]],.011,color,metal,6);
  }else{
   for(const xx of [x-w/2,x+w/2])rod([[xx,y,a],[xx,y,b]],.018,color,metal,hi?6:4);
   for(let j=0;j<=n;j++){let d=a+(b-a)*j/n;rod([[x-w/2,y,d],[x+w/2,y,d]],.016,color,metal,hi?6:4);}
  }
 }
 function caseBox({x,y,d,w=.56,h=.20,l=.47,color=gray}){
  box(x,y+h/2,d,w,h,l,color,mat);box(x,y+h+.018,d,w+.022,.036,l+.022,color,satin);
  if(hi){for(const xx of [-.22,.22])box(x+xx*w,y+h+.04,d,.057,.024,l*.9,black,satin);for(const z of [d-l/2,d+l/2])box(x,y+h*.67,z,.13,.045,.037,black,satin);}
 }
 function jerry({x,y,d,side=0,color=red,w=.25,h=.44,l=.18}){
  box(x,y+h/2,d,w,h,l,color,mat);box(x,y+h+.031,d,.16,.068,.09,color,satin);
  if(hi){const z=d+(side<0?-1:1)*(l/2+.011);for(const sign of [-1,1])rod([[x-sign*w*.38,y+.08,z],[x+sign*w*.38,y+h-.08,z]],.012,color,satin,6);box(x+.083,y+h+.024,d,.058,.034,.065,black,satin);}
 }
 function spare({x=0,y,d,r=.34,w=.19,wheel=silver}){
  drum([x,y,d],'z',[[.15,-w/2],[r-.022,-w/2],[r,-w*.37],[r,w*.37],[r-.022,w/2],[.15,w/2]],black,t.kit.RUBBER,hi?24:12);
  drum([x,y,d+w/2],'z',[[r*.58,.002],[r*.58,.018],[r*.15,.023],[.001,.024]],wheel,metal,hi?22:12);
  if(hi)for(let j=0;j<8;j++){let a=2*Math.PI*j/8;drum([x+Math.cos(a)*r*.46,y+Math.sin(a)*r*.46,d+w/2+.024],'z',[[.021,-.005],[.021,.005],[.001,.006]],black,satin,6);}
 }
 function ladder({x,d,y,bottom,tilt=.07}){for(const s of [-1,1])rod([[x+s*.12,bottom,d],[x+s*.12,y,d-tilt]],.024,silver,metal,8);for(let j=0;j<5;j++){let u=j/4;rod([[x-.12,bottom+(y-bottom)*u,d-tilt*u],[x+.12,bottom+(y-bottom)*u,d-tilt*u]],.019,silver,metal,6);}}
 function tent({x,y,d,w=1.10,l=1.15,h=.18,color=gray}){box(x,y+h*.5,d,w,h,l,color,mat);box(x,y+h+.025,d,w+.025,.052,l+.035,black,satin);if(hi)for(const a of [-.34,.34])box(x+a*w,y+h+.053,d,.058,.018,l*.9,black,satin);}
 function snorkel({x,d,y,bottom,end}){rod([[x,bottom,d],[x,y*.82,d+.22],[x,y,d+.36],[x,y,end]],.043,black,satin,hi?10:5);box(x,y+.015,end,.135,.11,.15,black,satin);}
 return{rack,board,caseBox,jerry,spare,ladder,tent,snorkel};
}
