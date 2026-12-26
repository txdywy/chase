import {CARS as NB} from './road100-99-b-data.js?v=1';
import {CARS as ND} from './road100-99-d-data.js?v=1';
import {CARS as ME} from './road100-mid-e-data.js?v=1';
import {CARS as NF} from './road100-99-f-data.js?v=1';
import {CARS as EB} from './road100-early-b-data.js?v=1';
import {idCoat} from './roadid-tools.js?v=1';
const H='https://hwcollectorsnews.com/',I='https://images.hwcollectorsnews.com/images/Variation/wm/',S='https://southtexasdiecast.com/hwguide/';
const rows=[
[2477,'100-29783-el-camino','29783','1959 Chevrolet El Camino Clay Smith Cams','#a39047','#282a28',82,NB.find(x=>x.id===2059),'59-1959-chevrolet-el-camino-82mm-1999/','1959%20El%20Camino-15632-8f1bb2bc.jpg', 'metalflake',1.06],
[2478,'100-29785-belair','29785','1955 Chevrolet Bel Air Aqua Ivory','#72b8b7','#e9e0ce',78,ND.find(x=>x.id===2068),'55-chevy-bel-air-78mm-1999/','1955%20Chevy%20Bel%20Air-15633-7a02b5a6.jpg','enamel',.99],
[2479,'100-29785-chevy210','29785','1956 Chevrolet 210 Sedan Black Flames','#1a1a1c','#bc2228',75,ME.find(x=>x.id===2225),'56-chevy-210-75mm-2000/','_56%20Chevy%20210-15634-91e66923.jpg','enamel',.99],
[2480,'100-29785-nomad','29785','1957 Chevrolet Nomad Stock Red Ivory','#c72b2c','#e6d3ae',75,NF.find(x=>x.id===2080),'1957-chevy-nomad-stock-75mm-2000/','1957%20Chevy%20Nomad-15635-9cf350ea.jpg','enamel',1.00],
[2487,'100-54655-design-center','54655','1957 Chevrolet Funny Car Hot Wheels Design Center','#2368c9','#232426',86,EB.find(x=>x.id===2007),'57-chevy-funny-car-86mm-1997/',null,'metalflake',.84]];
export const CARS=rows.map(([id,key,sku,name,paint,trim,mm,d,hcn,photo],i)=>({...d,id,key,sku,physicalSku:sku,physicalEdition:'2001-'+key.slice(4),hundredReleaseYear:2001,series:'100% 限定',name:name+' · 100%',short:name,code:'AT'+(i+1),collection:'HOT WHEELS 100% / 2001 / '+sku,estimated:true,paint,trim,wheel:'#d8d8d5',castingLengthMm:mm,sources:[['同模实物',H+hcn],['原版实物图',photo?I+photo:H+'wp-content/uploads/2021/11/IMG_7454.jpg'],['原款号',S+'images/'+(sku.startsWith('297')?'hwset/':'hwbox/')+sku+'.jpg']]}));
export const PAINT=Object.fromEntries(CARS.map((c,i)=>[c.key,{id:c.id,number:'HW100-'+c.id,atlas:{half:c.dims.length*.57,y:Math.min(1.12,1.55/c.dims.height),side:c.dims.width*.34},finishes:[{name:c.short+' · 实体原版',ink:c.paint,paint:c.paint,coat:idCoat(rows[i][10]),art:1},{name:c.short+' · 原色净漆（模拟）',ink:c.paint,paint:c.paint,coat:idCoat('enamel')},{name:c.short+' · 石墨（模拟）',ink:'#292c32',paint:'#292c32',coat:idCoat('metalflake')}]}]));
const K='#242324',Y='#f5d532',O='#ed8b26',R='#cc3024',W='#f1e5ca',SIL='#d7d3c8';
function flame(a,z,d,e,y,h,phase,col){const hi=[],lo=[];for(let j=0;j<=30;j++){let t=j/30,x=d+(e-d)*t,cy=y+.08*Math.sin(5*Math.PI*t+phase)*Math.sin(Math.PI*t),w=h*(1-t)*(.62+.38*Math.sin(3*Math.PI*t+phase)**2);hi.push([z(x),cy+w]);lo.unshift([z(x),cy-w]);}a.fill(col,...hi,...lo);}
function bird(a,x,y){const q=(u,v)=>[x-u,y+v],poly=(col,pts)=>a.fill(col,...pts.map(([u,v])=>q(u,v)));
 poly(K,[[-.34,-.20],[-.39,.03],[-.25,.10],[-.35,.19],[-.22,.25],[-.33,.34],[-.02,.27],[.12,.19],[.20,.10],[.21,.01],[.39,-.12],[.22,-.19],[.05,-.18],[-.04,-.25],[-.19,-.25]]);
 poly(R,[[-.30,-.168],[-.34,.01],[-.19,.09],[-.29,.18],[-.16,.22],[-.27,.29],[-.015,.23],[.095,.16],[.16,.08],[.16,-.02],[.07,-.10],[-.09,-.18],[-.22,-.19]]);
 poly(Y,[[.018,-.035],[.17,.016],[.34,-.115],[.18,-.145],[.07,-.115],[-.03,-.17],[-.11,-.12]]);
 a.disc(W,x-.035,y+.083,.051);a.disc(K,x-.050,y+.079,.022);a.line(K,.011,q(.005,-.059),q(.16,-.095),q(.31,-.116));a.line(K,.014,q(-.17,.116),q(-.06,.16),q(.06,.13));poly(W,[[-.17,-.06],[-.07,-.07],[.01,-.13],[-.055,-.19],[-.14,-.14]]);a.line(K,.011,q(-.15,-.08),q(-.07,-.15),q(-.045,-.18));}
function logo(a,z,y,scale=1){a.fill(R,[z-1.10*scale,y+.15*scale],[z-.82*scale,y+.24*scale],[z-.30*scale,y+.12*scale],[z+.34*scale,y+.17*scale],[z+1.10*scale,y-.02*scale],[z+.74*scale,y-.22*scale],[z+.12*scale,y-.23*scale],[z-.52*scale,y-.15*scale],[z-1.22*scale,y-.24*scale],[z-.86*scale,y-.05*scale]);a.word('HOT WHEELS',z-.06*scale,y-.015*scale,.218*scale,Y,{slant:1,squash:.91});}
export const ART=Object.fromEntries(CARS.map((c,i)=>[c.key,[a=>{const z=d=>d-rows[i][11]-c.dims.wheelbase/2;
 if(i===0){a.both(()=>{bird(a,z(2.35),.71);a.word('CLAY SMITH CAMS',z(4.21),.78,.089,K,{slant:1,squash:.95});a.word('CLAY SMITH CAMS',z(4.21),.788,.070,R,{slant:1,squash:.95});});a.top(()=>{for(let j=0;j<5;j++){flame(a,z,.07,1.56,-.36+j*.18,.09,j,R);flame(a,z,.10,1.4,-.36+j*.18,.038,j,K);}});}
 if(i===1){a.both(()=>{a.fill(W,[z(2.70),1.13],[z(4.99),1.15],[z(4.99),.73],[z(3.63),.75],[z(2.75),.89]);a.line(SIL,.026,[z(.14),.85],[z(2.71),.88],[z(3.65),.75],[z(4.98),.73]);a.word('Bel Air',z(4.22),.91,.065,SIL,{slant:1});});a.top(()=>a.fill(W,[z(3.59),-.82],[z(4.98),-.82],[z(4.98),.82],[z(3.59),.82]));}
 if(i===2){a.both(()=>{a.fill(Y,[z(0),.28],[z(0),.92],[z(1.24),.92],[z(1.57),.76],[z(1.20),.43],[z(.75),.28]);for(let j=0;j<5;j++){const yy=.42+j*.115;flame(a,z,.6+j*.10,3.59-j*.17,yy,.115,j,Y);flame(a,z,.86+j*.08,3.43-j*.17,yy,.073,j,O);flame(a,z,1.12+j*.08,3.25-j*.17,yy,.032,j,R);}});a.top(()=>{a.fill(Y,[z(.0),-.65],[z(.0),.65],[z(.48),.50],[z(.48),-.50]);for(let j=0;j<5;j++)flame(a,z,.05,1.54,-.4+j*.2,.10,j,O);});}
 if(i===3){a.both(()=>{a.line(W,.035,[z(.13),.72],[z(2.42),.81],[z(4.92),1.12]);a.line(SIL,.015,[z(.13),.71],[z(2.42),.80],[z(4.92),1.13]);a.word('Nomad',z(4.38),.98,.064,SIL,{slant:1});});}
 if(i===4){a.both(()=>{a.fill('#ebebe8',[z(1.54),.48],[z(1.84),.92],[z(5.36),1.12],[z(5.36),.27],[z(3.85),.28],[z(2.42),.42]);logo(a,z(2.78),.67,1.02);a.word('DESIGN CENTER',z(4.57),.41,.068,'#22519c',{squash:.8});for(let j=0;j<4;j++)a.fill(j%2?Y:R,[z(1.25),.43+j*.085],[z(1.56),.43+j*.085],[z(1.56),.48+j*.085],[z(1.25),.48+j*.085]);});a.top(()=>{a.fill(K,[z(4.78),-.86],[z(5.38),-.86],[z(5.38),.86],[z(4.78),.86]);logo(a,z(5.06),0,.53);});}
}]]));
