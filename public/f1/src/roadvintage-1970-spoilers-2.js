// Original 1970 Hong Kong King Kuda 6411 (red #4) and Light My Firebird
// 6412 (aqua #9). Period fixed shells, factory decal roundels, original
// trunk/rocker stripes, molded seats, clear blue glazing, cast V8 and
// bearing-style cap redlines. No RLC retool hardware or invented plate.
import{SHAPES17,WHEELS17,features17}from'./road17.js?v=2';import{SHAPES16,WHEELS16,features16}from'./road16.js?v=2';import{clubTools}from'./roadclub.js?v=5';import{parts26}from'./road26f.js?v=4';import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';
const KK='vintage-6411-hk-red-4',LF='vintage-6412-hk-aqua-9',kb=SHAPES17.kingkuda,fb=SHAPES16.lightfire;
const W=lin('#f1eee3'),ink=lin('#242524'),cast=lin('#c4c5bc'),glass=lin('#83afb9'),cream=lin('#e4dbc0'),shade=lin('#cbbf9e');
const shapes={[KK]:{...kb,eliteCompactLOD:true,cabin:{...kb.cabin,sideOpen:true,periodSeat:true,glassTint:'#83afb9'},trimming:['#e4dbc0','#cbbf9e',true]},[LF]:{...fb,eliteCompactLOD:true,trimming:['#e4dbc0','#cbbf9e',true]}};
const wh=w=>({...w,count:5,width:.039,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],tone:'#c5c7c1',cap:'#d6d8d1'});const wheels={[KK]:wh(WHEELS17.kingkuda),[LF]:wh(WHEELS16.lightfire)};
// Same hand-reconstructed Firebird side curve used by its actual body.
const unit=t=>Math.min(1,Math.max(0,t)),mix=(a,b,t)=>a+(b-a)*t,smooth=t=>unit(t)**2*(3-2*unit(t));
const table=rows=>d=>{let k=1;while(k<rows.length-1&&d>rows[k][0])k++;const[a,p]=rows[k-1],[b,q]=rows[k];return mix(p,q,unit((d-a)/(b-a)));};
const curve=(rows,w=.07)=>{const f=table(rows);return d=>(f(d-w)+f(d-w/2)+f(d)+f(d+w/2)+f(d+w))/5;};
const crest=curve([[.10,.748],[.40,.775],[.90,.808],[1.60,.806],[2.10,.790],[2.60,.782],[3.05,.812],[3.45,.862],[3.90,.872],[4.60,.852],[4.670,.842],[4.880,.560]],.05),reach=curve([[.10,.800],[.25,.835],[.50,.872],[.90,.902],[1.50,.905],[2.20,.888],[2.75,.882],[3.20,.908],[3.65,.930],[4.10,.918],[4.50,.888],[4.80,.848]]);
const fireX=(d,h)=>reach(d)-.060*unit((.70-h)/.36)**1.7-.010*unit((h-.70)/(crest(d)-.70+.001))**2+.012*Math.exp(-(((h-.70)/.045)**2))*smooth((d-.3)/.5)*(1-smooth((d-4.2)/.5));
function features(kit){const old={[KK]:features17(kit).kingkuda,[LF]:features16(kit).lightfire},{C,grid,range}=kit,{shop}=clubTools(kit),mat=C(.50,.03,.25);return Object.fromEntries([KK,LF].map(key=>[key,ctx=>{
 const{g,G,hi,close,hero,paint,PAINT,side,bonnet,dz}=ctx,fire=key===LF;old[key](ctx);
 // Remove actual fabricated modern display tag and overlong separate
 // external headers. Preserve original short cast sidepipe details.
 const keep=[];for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);if(q.every(j=>{const k=j*STRIDE,d=g.v[k+2]-G.z0,x=Math.abs(g.v[k]),y=g.v[k+1],f=Math.floor(g.v[k+16]+1e-5),a=g.v.slice(k+6,k+9);return (f===0&&(fire?(x<.14&&d>4.785&&y>.478&&y<.562):((x<.105&&d>4.82&&y>.605&&y<.705)||(x>.79&&d>1.71&&d<1.98&&y>.885))))||(!fire&&f===0&&x>.64&&d>1.27&&d<1.91&&y>.175&&y<.37)||(fire&&(f===1||f===2)&&[.50,.022,.012].every((c,h)=>Math.abs(c-a[h])<1e-5));}))continue;keep.push(...q);}g.i=keep;
 const map=new Map(),verts=[],ix=[];for(const j of g.i){let n=map.get(j);if(n===undefined){n=verts.length/STRIDE;map.set(j,n);for(let k=0;k<STRIDE;k++)verts.push(g.v[j*STRIDE+k]);}ix.push(n);}g.v=verts;g.i=ix;g.n=verts.length/STRIDE;
 for(let k=0;k<g.v.length;k+=STRIDE){const d=g.v[k+2]-G.z0,x=Math.abs(g.v[k]),y=g.v[k+1],a=g.v.slice(k+6,k+9),is=c=>c.every((q,j)=>Math.abs(q-a[j])<1e-5),f=Math.floor(g.v[k+16]+1e-5);
  if(g.v[k+9]===K.LIGHT){g.v[k+9]=K.COLOR;g.v[k+10]=.48;g.v[k+11]=.03;g.v[k+12]=.28;}
  if(g.v[k+9]===K.GLASS){for(let j=0;j<3;j++)g.v[k+6+j]=glass[j];g.v[k+11]=.74;}
  if(fire&&f===0&&g.v[k+9]===K.COLOR&&x<.71&&d>1.92&&d<3.41&&y>.33&&(is([.030,.031,.035])||is([.014,.015,.018]))){const c=is([.030,.031,.035])?cream:shade;for(let j=0;j<3;j++)g.v[k+6+j]=c[j];}
  if(f===0&&x<.52&&d>.34&&d<(fire?1.64:1.36)&&y>.51&&((g.v[k+9]===K.COLOR&&a[0]>.12&&a[0]>a[1]*3&&a[0]>a[2]*3&&!paint.every((q,j)=>Math.abs(q-a[j])<1e-6)&&!paint.every((q,j)=>Math.abs(q*.62-a[j])<1e-6))||g.v[k+9]===K.RUBBER)){for(let j=0;j<3;j++)g.v[k+6+j]=cast[j];g.v[k+9]=K.METAL;g.v[k+10]=.36;g.v[k+11]=.69;g.v[k+12]=.33;}
 }
 if(!fire&&hi){const{rod}=shop(ctx);ctx.twin(()=>{for(let j=0;j<4;j++){const d=1.43+j*.072;rod([[.71,.312,d-.035],[.82,.292,d],[.853,.282,d+.02]],.019,cast,kit.METAL,close?10:6);}});}
 for(const s of[-1,1]){
  if(!fire){
   const at=(u,v,l)=>{
    const a=side(2.23-s*u,.682+v,l);
    return [s*a[0],a[1],a[2]];
   };
   grid(g,range(hero?52:close?36:hi?18:12,t=>range(close?4:2,v=>{
    const angle=2*Math.PI*t,r=.196*(1-v);
    return at(r*Math.cos(angle),r*Math.sin(angle),.010);
   })),W,mat,false);
   // A closed four with a triangular counter. Divide at the crossbar
   // so no pieces of the numeral overlap on the curved door.
   const stroke=rows=>grid(g,rows.map(([y,left,right])=>
    range(close?4:2,t=>at(mix(left,right,t),y,.016))),ink,mat,true);
   stroke([[-.112,.018,.060],[-.051,.018,.060]]);
   stroke([[-.051,-.098,.094],[-.012,-.098,.094]]);
   stroke([[-.012,-.098,-.049],[.061,-.043,.018],[.111,-.005,.018]]);
   stroke([[-.012,.018,.060],[.061,.018,.060],[.111,.018,.060]]);
   continue;
  }
  // The Firebird door narrows above its shoulder. Centre the roundel
  // between that fold and the rocker print, with a sliver of paint on both.
  const p=(x,y,l)=>{const d=2.53-s*x,h=.601+y;return[s*(fireX(d,h)+l),h,dz(d)];};
  grid(g,range(hero?52:close?36:hi?20:12,u=>range(hero?6:close?4:2,v=>{
   const a=u*2*Math.PI,r=.170*(1-v);
   return p(r*Math.cos(a),r*Math.sin(a),.010);
  })),W,mat,false);
  // The nine's curved tail starts on the lower right arc of the bowl.
  const n=hero?40:close?32:hi?16:8;
  const ring=(a,r)=>p(-.003+r*Math.cos(a),.034+.94*r*Math.sin(a),.016);
  grid(g,range(n,u=>[.075,.034].map(r=>ring(u*2*Math.PI,r))),ink,mat,false);
  const tail=[range(n/8,u=>ring((u-1)*Math.PI/4,.075))];
  for(const [x0,y0,x1,y1] of [[.017,-.043,.074,-.046],[-.004,-.064,.045,-.084],
   [-.028,-.063,.008,-.105],[-.043,-.045,-.043,-.101],[-.045,-.043,-.079,-.068]]){
   tail.push(range(n/8,t=>p(mix(x0,x1,t),mix(y0,y1,t),.016)));
  }
  grid(g,tail,ink,mat,false);
  grid(g,range(hero?48:close?30:hi?14:6,u=>{
   const d=mix(1.45,3.12,u);
   return [.389,.419].map(y=>[s*(fireX(d,y)+.008),y,dz(d)]);
  }),W,mat,s>0);
 }
 // The King Kuda original factory stripe runs transversely on the boot.
 if(!fire)grid(g,range(hero?44:close?26:hi?12:6,u=>{
  // Continue across the first two rising sections of the cast spoiler.
  const x=mix(-.778,.778,u),q=Math.abs(x)/.822,t=Math.max(0,(q-.86)/.14),e=t*t*(3-2*t);
  return [[4.563,0],[4.600,.0015],[4.700,.016]].map(([d,h])=>
   [x*(1+.012*e),bonnet(d,x)[1]+h*(1-.42*e)+.006,dz(d-.030*q**4)]);
 }),W,mat,true);
 if(fire||!hi){const{hoop}=parts26(kit);for(let k=0;k<2;k++){const r=k?G.rR:G.rF;hoop(hi?ctx:{...ctx,hi:true},k,hi?[[r-.020,.001],[r-.022,.004],[r-.035,.004],[r-.037,.001]]:[[r-.021,.003],[r-.036,.003]],[.72,.016,.020],kit.enamel,hi?undefined:10);}}
}]))}
export const pack={shapes,wheels,features,openers:()=>({})};
