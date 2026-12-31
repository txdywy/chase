// Original 1969 US Classic four castings. The later RLC retool provides the
// shared period cross sections only; original colors, five-spoke redlines,
// exposed engines, fixed bodies, rear-hinged rumble seat and trim are distinct.
// Official collector photos and variations are documented in each SKU record.
import{pack as vic}from'./road11f.js?v=1';import{pack as woody}from'./road12h.js?v=1';import{pack as coupe}from'./road11g.js?v=2';import{pack as bird}from'./roadrlc-2.js?v=2';
import{lin,STRIDE}from'./mesh.js?v=5';import{K}from'./car.js?v=7';import{parts26}from'./road26f.js?v=3';import{mix}from'./road100-trim.js?v=1';
const V='vintage-6250-us-bronze',W='vintage-6251-us-brown',B='vintage-6252-us-purple',C='vintage-6253-us-blue';
const entries={[V]:{pack:vic,key:'vicky32'},[W]:{pack:woody,key:'woody31'},[B]:{pack:bird,key:'bird57'},[C]:{pack:coupe,key:'coupe36'}};
const cloth=lin('#3b3b38'),cream=lin('#e4d6b9'),hard=lin('#292b29'),red=[.72,.016,.020],cast=lin('#c6c7c3');
const wheel=e=>({...e.pack.wheels[e.key],count:5,twist:0,width:.032,lip:.022,dish:.023,bright:false,polished:true,hub:true,cap:'#d2d2cc',tone:'#b9b9b3',taper:[1.17,.94,.96,1.20],front:{count:5,twist:0,width:.030,lip:.022,dish:.023,bright:false,polished:true,hub:true,cap:'#d2d2cc',tone:'#b9b9b3',taper:[1.17,.94,.96,1.20]}});
const shapes=Object.fromEntries(Object.entries(entries).map(([k,e])=>[k,{...e.pack.shapes[e.key],trimming:k===W?['#5b3b28','#543522',true]:k===B?['#e4d6b9','#d0bf9e',true]:['#292b29','#292b29',true]}]));
// Deliberately alter only original painted trim, never the geometry/material
// of the modern collector release. Static bodies cannot invoke the donor hinge.
function original(ctx,kit,key){
 const{g,G,hi,close,hero,dz,paint,PAINT}=ctx,{C:mat,grid,range}=kit,roof=lin('#181a1a'),satin=mat(.52,.04,.18);
 const woodColors=[[.225,.124,.044],[.290,.166,.064],[.172,.090,.030],[.120,.060,.018]];
 for(let i=0;i<g.v.length;i+=STRIDE){const v=g.v,[x,y,z]=v.slice(i,i+3),d=z-G.z0,kind=v[i+9],flag=v[i+16],c=v.slice(i+6,i+9);
  if(flag===0&&kind===K.GLASS){const clear=lin('#a6b0a9');for(let j=0;j<3;j++)v[i+6+j]=clear[j];v[i+11]=.12;}
  if(flag===0&&key===W&&kind===K.COLOR&&d>1.46&&d<3.90&&y>.55&&y<1.4&&Math.abs(x)<.58&&[[.66,.58,.36],[.42,.36,.21]].some(p=>p.every((q,j)=>Math.abs(q-c[j])<1e-5))){const brow=lin('#604332');for(let j=0;j<3;j++)v[i+6+j]=brow[j];}
  if(flag===0&&key===W&&kind===K.COLOR&&woodColors.some(p=>p.every((q,j)=>Math.abs(q-c[j])<1e-5))){
   // Original die-cast was a bronze painted wood-panel casting: raised
   // molded structural rails are body color, not modern printed oak.
   let light=woodColors.findIndex(p=>p.every((q,j)=>Math.abs(q-c[j])<1e-5)),f=[.96,1.04,.81,.54][light];for(let j=0;j<3;j++)v[i+6+j]=Math.min(1,paint[j]*f);v[i+10]=.35;v[i+11]=.08;v[i+12]=.68;
  }
  if(flag===0&&kind===K.COLOR&&((key===V&&y>1.625&&d>1.57&&d<3.15&&Math.abs(x)<.49)||(key===C&&y>1.565&&d>1.5&&d<2.46&&Math.abs(x)<.53))){for(let j=0;j<3;j++)v[i+6+j]=roof[j];v[i+10]=.63;v[i+11]=.03;v[i+12]=.14;}
  if(key===C&&flag===0&&d<3.85&&y>.56&&y<.97&&Math.abs(x)>.47&&kind===K.COLOR&&c.every(q=>q<.05)){
   // Blue original painted wings; modern 2011 black/fade fenders are not
   // the original body-color redline casting.
   for(let j=0;j<3;j++)v[i+6+j]=paint[j];v[i+10]=.27;v[i+11]=.05;v[i+12]=1;
  }
 }
 // Originals have no modern CLUB/VIC/OAK collector display tags.
 // Restrict removal to the known physical rear plate plane and area.
 const tags=key===V?[3.405,.65,.75,.15]:key===W?[3.935,.755,.865,.145]:key===C?[3.920,.590,.690,.145]:key===B&&ctx.stern?[ctx.stern(0,.605,.014)[2]-G.z0-.004,.56,.65,.143]:null;
 if(tags){const [d,y0,y1,x]=tags,kept=[];for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);if(q.every(k=>{const o=k*STRIDE;return g.v[o+16]===0&&g.v[o+2]-G.z0>d&&g.v[o+1]>y0&&g.v[o+1]<y1&&Math.abs(g.v[o])<x;}))continue;kept.push(...q);}g.i=kept;}
 if(key===B){
  // Original 1969 casting has smooth sides without the modern 2012
  // retool's external mirror stalks and triple vent ornaments.
  const keep=[];for(let i=0;i<g.i.length;i+=3){const q=g.i.slice(i,i+3);if(q.every(k=>{const o=k*STRIDE,d=g.v[o+2]-G.z0,x=Math.abs(g.v[o]),y=g.v[o+1];return g.v[o+16]===0&&((x>.77&&d>1.47&&d<1.62&&y>.91)||(x>.64&&d>1.11&&d<1.39&&y>.53&&y<.73&&g.v[o+6]<.085&&g.v[o+8]<.085));}))continue;keep.push(...q);}g.i=keep;
 }
 // Stock original 6253 rumble seat had a rear hinge and a molded seat,
 // not the later collector trunk's spare wheel and luggage.
 if(key===C&&hi){
  const a=ctx.frame?.[0]??g.n;const keep=[];for(let i=0;i<g.i.length;i+=3){const ix=g.i.slice(i,i+3),q=ix.map(k=>k*STRIDE);
   const drop=q.every(i=>{const d=g.v[i+2]-G.z0,x=g.v[i],y=g.v[i+1];return i/STRIDE<a&&g.v[i+16]===0&&y>.700&&y<.895&&((Math.hypot(x,d-3.12)<.306)||(Math.abs(x)<.255&&d>3.398&&d<3.585));});
   if(!drop)keep.push(...ix);
  }g.i=keep;
  // Low fixed folded seat cushion lies within the original molded recess.
  // The matching backrest is part of the lid and moves with its rear hinge.
  g.loft([{z:dz(3.04),w:.39,bot:.698,top:.736,e:4},{z:dz(3.12),w:.46,bot:.690,top:.759,e:4},{z:dz(3.28),w:.44,bot:.688,top:.742,e:4}],{seg:close?14:8,sub:1,c:hard,m:satin});
 }
 // Only the blue 36 needed an independent redline ring; the other three
 // retained the same original-sized sidewall ring from their donor.
 if(key===C&&hi){const{hoop}=parts26(kit);for(const k of[0,1]){const r=k?G.rR:G.rF;hoop(ctx,k,[[r-.016,.001],[r-.018,.005],[r-.033,.005],[r-.035,.001]],red,kit.enamel);}}
}
export const pack={shapes,wheels:Object.fromEntries(Object.entries(entries).map(([k,e])=>[k,wheel(e)])),
 features:kit=>Object.fromEntries(Object.entries(entries).map(([k,e])=>[k,c=>{e.pack.features(kit)[e.key](c);original(c,kit,k)}])),
 openers:(kit,api)=>({
  [B]:(ctx,parts)=>{const{g,G}=ctx,start=g.n;entries[B].pack.openers(kit,api).bird57(ctx,parts);
   // The 1969 original has a single unpainted die-cast V8 engine piece;
   // the later RLC donor's red wiring and colored modern trim are absent.
   for(let k=start*STRIDE;k<g.v.length;k+=STRIDE)if(g.v[k+16]===0&&g.v[k+2]-G.z0<1.50&&g.v[k+1]>.35){for(let c=0;c<3;c++)g.v[k+6+c]=cast[c];g.v[k+9]=K.METAL;g.v[k+10]=.33;g.v[k+11]=.62;g.v[k+12]=.31;}
  },
  [C]:(ctx)=>{const{g,G,frame}=ctx;const a=frame[0],b=frame[1],pivot=[0,.760,G.z0+3.615];for(let i=a;i<b;i++){const j=i*STRIDE;g.v[j+13]=pivot[0];g.v[j+14]=pivot[1];g.v[j+15]=pivot[2];g.v[j+16]=7.5;}
   const start=g.n;
   // Ribbed seat back facing the inward side of the lid, low enough not
   // to collide with the body when closed, real rear-edge hinge.
   g.loft([{z:G.z0+3.28,w:.38,bot:.808,top:.828,e:4},{z:G.z0+3.38,w:.42,bot:.759,top:.790,e:4},{z:G.z0+3.53,w:.34,bot:.710,top:.741,e:4}],{seg:14,sub:1,c:hard,m:kit.C(.64,.03,.15)});
   for(let i=start;i<g.n;i++){const j=i*STRIDE;g.v[j+13]=pivot[0];g.v[j+14]=pivot[1];g.v[j+15]=pivot[2];g.v[j+16]=7.5;}
  }})};
