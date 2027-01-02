// The two other actual 1970 HK Hot Wheels Club Kit Silver Specials.
// 6189 Heavy Chevy (champagne cabin, original #1) and 6190 King Kuda
// (champagne cabin, #2), different physical mail-in SKUs than regular
// 6408/6411 Spoilers. Exact original photo reference, polished body,
// paired black stripes, dark rocker bands and blue glazing, fixed castings.
import{SHAPES17,WHEELS17,features17}from'./road17.js?v=2';
import{clubTools}from'./roadclub.js?v=5';
import{parts26}from'./road26f.js?v=4';
import{lin,STRIDE}from'./mesh.js?v=5';
import{K}from'./car.js?v=7';
const HC='vintage-6189-hk-chrome-1',KK='vintage-6190-hk-chrome-2';
const cream='#dfd2b7',trim='#bbac91',shade=lin('#232423'),plate=lin('#c6c7be'),glass=lin('#87b7bd'),white=lin('#f5efdb');
const shape=key=>({...SHAPES17[key],eliteCompactLOD:true,cabin:{...SHAPES17[key].cabin,sideOpen:true,periodSeat:true,glassTint:'#87b7bd'},trimming:[cream,trim,true]});
const wheel=w=>({...w,count:5,width:.039,lip:.026,dish:.027,bright:true,polished:true,hub:true,taper:[.62,.95,1.45,2.05],tone:'#c5c7c1',cap:'#d6d8d1'});
const shapes={[HC]:shape('heavychevy'),[KK]:shape('kingkuda')},wheels={[HC]:wheel(WHEELS17.heavychevy),[KK]:wheel(WHEELS17.kingkuda)};
const mix=(a,b,t)=>a+(b-a)*t;
function features(kit){const donor=features17(kit),{C,grid,range}=kit,{letters,shop}=clubTools(kit),{hoop}=parts26(kit),mat=C(.53,.03,.23);
 return Object.fromEntries([HC,KK].map(key=>[key,ctx=>{
 const{g,G,hi,close,hero,paint,PAINT,side,bonnet,screen}=ctx,chevy=key===HC,first=g.n;donor[chevy?'heavychevy':'kingkuda'](ctx);
 // Exact original period tooling, no modern display plate, protruding
 // retool mirror or overlong header geometry on the fixed sides.
 const keep=[];for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);if(q.every(j=>{const k=j*STRIDE,d=g.v[k+2]-G.z0,x=Math.abs(g.v[k]),y=g.v[k+1],f=Math.floor(g.v[k+16]+1e-5);return j>=first&&f===0&&((x<.515&&y>.574&&d>.407&&d<(chevy?1.267:1.222))||(chevy?((x<.113&&d>4.62&&y>.412&&y<.5)||(x>.645&&d>1.19&&d<1.78&&y>.175&&y<.385)):((x<.105&&d>4.82&&y>.605&&y<.705)||(x>.79&&d>1.71&&d<1.98&&y>.885)||(x>.64&&d>1.27&&d<1.91&&y>.175&&y<.37))));}))continue;keep.push(...q);}
 const map=new Map(),verts=[],ix=[];for(const j of keep){let n=map.get(j);if(n===undefined){n=verts.length/STRIDE;map.set(j,n);verts.push(...g.v.slice(j*STRIDE,(j+1)*STRIDE));}ix.push(n);}g.v=verts;g.i=ix;g.n=verts.length/STRIDE;
 for(let k=0;k<g.v.length;k+=STRIDE){const v=g.v,d=v[k+2]-G.z0,x=Math.abs(v[k]),y=v[k+1],a=v.slice(k+6,k+9),f=Math.floor(v[k+16]+1e-5);
  if(v[k+9]===K.LIGHT){if(!chevy&&d>4.70){for(let j=0;j<3;j++)v[k+6+j]=plate[j];v[k+9]=K.METAL;v[k+10]=.27;v[k+11]=.83;v[k+12]=.48;}else{v[k+9]=K.COLOR;v[k+10]=.48;v[k+11]=.03;v[k+12]=.25;}}
  if(v[k+9]===K.GLASS){for(let j=0;j<3;j++)v[k+6+j]=glass[j];v[k+11]=.78;}
  if(f===0&&x<.52&&d>.34&&d<(chevy?1.43:1.36)&&y>.51&&((v[k+9]===K.COLOR&&a[0]>.12&&a[0]>a[1]*3&&a[0]>a[2]*3&&!paint.every((q,j)=>Math.abs(q-a[j])<1e-6)&&!paint.every((q,j)=>Math.abs(q*.62-a[j])<1e-6))||v[k+9]===K.RUBBER)){for(let j=0;j<3;j++)v[k+6+j]=plate[j];v[k+9]=K.METAL;v[k+10]=.36;v[k+11]=.69;v[k+12]=.33;}
  if([1,2].includes(f)&&a[0]>.55&&a[1]<.045&&a[2]<.045){v[k+6]=.72;v[k+7]=.016;v[k+8]=.020;}
 }
 // Re-create the original low one-piece zinc engine, rather than the
 // modern donor's tall separate air scoops, drive belt and spark leads.
 // Heavy Chevy and King Kuda originals have distinct cast upper profile.
 const {box,drum}=shop(ctx),dz=ctx.dz,D=chevy?.055:.015,Y=chevy?.035:.012,
  cast=[K.METAL,.29,.88,.43],shadow=[K.METAL,.48,.61,.28],recess=lin('#92958a');
 const form=(x,rows,c=plate,m=cast)=>g.loft(rows.map(([d,w,bot,top])=>({x,z:dz(d+D),w,bot:bot+Y,top:top+Y,e:4.6})),{seg:hero?24:close?16:hi?7:6,sub:1,c,m});
 form(0,[[.46,.40,.59,.75],[.52,.56,.58,.82],[1.07,.56,.58,.82],[1.14,.40,.59,.75]]);
 form(0,[[.51,.29,.79,.85],[.57,.35,.79,.93],[.70,.34,.79,chevy?1.035:1.005],[.99,.32,.79,chevy?1.035:.995],[1.10,.27,.79,.90]]);
 for(let j=0;j<5;j++){
  const d=.683+j*.067,h=(chevy?1.047:1.017)-.003*j;
  g.loft([[d-.019,.345,.800,h-.016],[d-.010,.395,.790,h],[d+.010,.395,.790,h],[d+.019,.345,.800,h-.016]].map(([z,w,bot,top])=>({x:0,z:dz(z+D),w,bot:bot+Y,top:top+Y,e:4.1})),{seg:hero?18:close?10:6,sub:1,c:plate,m:cast});
 }
 for(const s of[-1,1]){
  form(s*.254,[[.50,.13,.69,.82],[.55,.17,.69,.908],[1.06,.17,.69,.908],[1.11,.13,.70,.82]]);
  for(let j=0;j<4;j++)drum([s*.337,.859+Y,.62+D+j*.131],'x',[[.037,-s*.005],[.042,s*.006],[.025,s*.016],[.001,s*.017]],recess,shadow,hero?16:close?12:5);
 }
 // Paired shallow round reliefs are part of the same casting, not a
 // black opening or tall, box-shaped separate scoop.
 for(const s of[-1,1])drum([s*.077,.924+Y,.58+D],'z',[[.038,.007],[.043,.000],[.027,-.008],[.001,-.009]],plate,cast,hero?16:close?12:5);
 // The original four short side stubs are cast into the base, as seen
 // in each actual Silver Special example; no false hanging exhaust.
 if(hi){const{rod}=shop(ctx),start=chevy?1.36:1.43,outer=chevy?.849:.853;ctx.twin(()=>{for(let j=0;j<4;j++){const d=start+j*.074;rod([[outer-.13,.312,d-.035],[outer-.032,.294,d],[outer,.281,d+.023]],.020,plate,kit.METAL,close?10:6);}});}
 // Painted black original roof stripes. Unlike conventional body paint,
 // this is actual dark opaque decal over the polished mirror body.
 for(const s of[-1,1]){
  grid(g,range(hero?36:close?24:hi?12:5,u=>[.045,.40].map(w=>{const p=screen(1,u,w);return[s*p[0],p[1]+.012,p[2]];})),shade,mat,s<0);
  const [a,b,r0,r1]=chevy?[1.455,1.620,3.825,4.30]:[1.40,1.56,4.23,4.64];
  for(const[p,q]of[[a,b],[r0,r1]])grid(g,range(hero?30:close?20:hi?11:5,u=>[.035,.172].map(x=>{const d=mix(p,q,u),z=bonnet(d,x,.015);return[s*z[0],z[1],z[2]];})),shade,mat,s<0);
  // Actual black rocker band from just behind front arch to rear arch.
  const bandA=chevy?1.46:1.47,bandB=chevy?3.01:3.05;
  grid(g,range(hero?35:close?22:hi?12:5,u=>{const d=mix(bandA,bandB,u);return[.35,.426].map(y=>{const p=side(d,y,.015);return[s*p[0],p[1],p[2]];});}),shade,mat,s<0);
  // The photographed Club Kit cars use #1 and #2. The separately
  // supplied roundels are not another body variant or invented logo.
  const at=(u,v,l)=>{const p=side((chevy?2.28:2.25)-s*u,v,l);return[s*p[0],p[1],p[2]];},cy=.643,rx=.218,ry=.168;
  grid(g,range(hero?32:close?22:hi?14:8,u=>{const a=2*Math.PI*u;return[at(rx*Math.cos(a),cy+ry*Math.sin(a),.025),at(0,cy,.025)];}),white,mat,s<0);
  letters(g,at,chevy?'1':'2',0,cy,.176,.22,shade,mat,{lift:.031,pen:.18,gap:1.1,flip:s<0});
 }
 if(!hi)for(let k=0;k<2;k++){const R=k?G.rR:G.rF;hoop({...ctx,hi:true},k,[[R-.019,.003],[R-.035,.003]],[.72,.016,.020],kit.enamel,10);}
 }]));
}
export const pack={shapes,wheels,features,openers:()=>({})};
