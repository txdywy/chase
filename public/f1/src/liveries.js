// 2026 standard launch schemes, not one-off race liveries. Compact, original
// wordmark art; official photos are references, never downloaded by the game.
export const NUMBER_SOURCE='https://www.formula1.com/en/latest/article/all-the-2026-f1-driver-numbers-confirmed-in-full.5rh7o9mPntG7NerzVk9onc';
const white='#f6f7fa',ink='#10151f';
const rows=[
 // Model, number, driver, main/secondary/trim, front/rear wing, finish,
 // number ink, sidepod / rear wing / engine cover wordmarks.
 ['MCL40',1,'Lando Norris','#ff7900','#20252d','#303745','#252930','#24272e',.24,.06,ink,['Mastercard',white],['McLaren',white],['Gemini',white]],
 ['W17',63,'George Russell','#bbc5ce','#121820','#00c7b1','#121820','#151c25',.22,.46,ink,['PETRONAS',white],['PETRONAS',white],['Mercedes',white]],
 ['RB22',3,'Max Verstappen','#183b90','#101d46','#ffcc17','#172c69','#172c69',.24,.16,white,['ORACLE',white],['Red Bull',white],['Red Bull','#ff273c']],
 ['SF-26',16,'Charles Leclerc','#e52132','#fff5ee','#e52132','#15171e','#112e72',.24,.08,white,['UniCredit',white],['IBM',white],['hp','#0096d6']],
 ['VCARB 03',30,'Liam Lawson','#f0f4fb','#1235af','#175bf9','#19243d','#151b2b',.28,.04,ink,['VISA','#102451'],['Cash App',white],['Red Bull','#f3273a']],
 ['VF-26',87,'Oliver Bearman','#eeeef2','#1b1b22','#e63245','#1c2028','#c32138',.3,.04,ink,['HAAS','#15171c'],['HAAS',white],['TGR',white]],
 ['FW48',55,'Carlos Sainz','#1a49df','#111d45','#f1f6ff','#151d32','#17274d',.25,.12,white,['KOMATSU','#152a73'],['Atlassian',white],['Atlassian',white]],
 ['AMR26',14,'Fernando Alonso','#017569','#064238','#c6f540','#103830','#07584d',.25,.19,white,['aramco',white],['Valvoline',white],['MAADEN',white]],
 ['R26',27,'Nico Hülkenberg','#b9bec5','#171a23','#ff382e','#191c25','#272930',.23,.43,'#ff302d',['Revolut',white],['Audi','#ff503a'],['Audi','#ff503a']],
 ['MAC-26',77,'Valtteri Bottas','#e7e8e8','#15191e','#aaaeb7','#181b21','#171a20',.27,.12,ink,['TWG',white],['Cadillac',white],['Cadillac',white]],
 ['A526',10,'Pierre Gasly','#1768c8','#efa4c5','#ee86b4','#161f35','#e798bc',.24,.15,white,['BWT','#142856'],['BWT','#13265b'],['ALPINE',white]],
];
export const LIVERIES=Object.freeze(Object.fromEntries(rows.map(([model,number,driver,main,secondary,trim,front,wing,rough,metal,numberInk,pod,rear,cover],id)=>
 [model,Object.freeze({id,number,driver,main,secondary,trim,front,wing,rough,metal,numberInk,pod,rear,cover})])));

// 4 tightly padded strips. Within each strip y grows down (same as Canvas).
// Layout: nose number (top projection), sidepod (side), rear, engine (side).
export function decals(l,canvas=document.createElement('canvas')){
 canvas.width=512;canvas.height=256;
 const c=canvas.getContext('2d');
 if(!c) return canvas;
 function text(word,x,y,w,fill,size=43,italic=false){
  c.textAlign='center';c.textBaseline='middle';c.fillStyle=fill;
  c.font=(italic?'italic ':'')+'900 '+size+'px Arial,sans-serif';
  const width=c.measureText(word).width;
  c.save();c.translate(x,y);c.scale(Math.min(w/width,1.6),1);
  c.fillText(word,0,0,w);c.restore();
 }
 function logo([word,fill],y){
  const circle=(x,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();};
  if(word==='hp'){
   c.save();c.translate(256,0);c.scale(y===224?2.1:1.34,1);c.translate(-256,0);
   circle(256,23,fill);text('hp',255,y+1,44,white,33,true);c.restore();
   return;
  }
  if(word==='Audi'){
   c.strokeStyle=fill;c.lineWidth=4.2;c.save();c.translate(256,0);c.scale(y===224?1.75:1.15,1);c.translate(-256,0);
   for(let i=0;i<4;i++){c.beginPath();c.arc(220+24*i,y,16,0,Math.PI*2);c.stroke();}
   c.restore();return;
  }
  if(word==='IBM'){
   c.save();c.beginPath();
   for(let j=-18;j<=18;j+=5)c.rect(128,y+j,256,3);
   c.clip();text('IBM',256,y,226,fill,55);c.restore();return;
  }
  if(word==='Gemini'){
   c.fillStyle='#a8c7ff';c.beginPath();c.moveTo(103,y-19);c.quadraticCurveTo(108,y-4,126,y);
   c.quadraticCurveTo(108,y+4,103,y+19);c.quadraticCurveTo(98,y+4,80,y);
   c.quadraticCurveTo(98,y-4,103,y-19);c.fill();text(word,276,y,268,fill,46);return;
  }
  if(word==='Red Bull'&&fill!==white){
   circle(256,25,'#ffcc17');
   c.font='italic 900 47px Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';
   c.lineJoin='round';c.strokeStyle=white;c.lineWidth=3.2;c.strokeText(word,256,y,392);
   c.fillStyle=fill;c.fillText(word,256,y,392);return;
  }
  if(word==='Mastercard'){
   circle(102,20,'#ea001b');circle(127,20,'#f6a600');
   c.fillStyle='#ff5f00';c.beginPath();c.ellipse(114.5,y,7,15,0,0,Math.PI*2);c.fill();
   text('mastercard',297,y,295,fill,41);return;
  }
  if(word==='Valvoline'){
   c.fillStyle='#075dae';c.beginPath();c.moveTo(77,y-16);c.lineTo(93,y-16);c.lineTo(107,y+10);c.lineTo(100,y+18);c.fill();
   c.fillStyle='#ef3340';c.beginPath();c.moveTo(100,y+18);c.lineTo(121,y-16);c.lineTo(137,y-16);c.lineTo(116,y+18);c.fill();
   text(word,293,y,295,fill,45,true);return;
  }
  if(word==='aramco'){
   const g=c.createLinearGradient(92,y+16,126,y-18);g.addColorStop(0,'#0077ba');g.addColorStop(1,'#6fcc2d');
   c.fillStyle=g;c.fillRect(92,y-17,34,34);c.fillStyle=white;
   for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i+j>2){c.beginPath();c.arc(99+i*6,y-10+j*6,.8+j*.22,0,2*Math.PI);c.fill();}
   text(word,281,y,282,fill,49);return;
  }
  if(word==='TGR'){
   c.fillStyle='#121212';c.fillRect(195,y-20,61,40);c.fillStyle='#e4142a';c.fillRect(256,y-20,61,40);
   text('G',226,y,56,white,40,true);text('R',286,y,56,white,40,true);return;
  }
  text(word,256,y,448,fill,word.length<5?54:43,/VISA|HAAS|Cadillac|Red Bull|McLaren|BWT/.test(word));
 }
 c.font='italic 900 58px Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';
 c.lineJoin='round';c.strokeStyle=l.numberInk===white?ink:white;c.lineWidth=3.5;
 // The nose projects over a narrow chassis: spread the numerals across its width.
 c.save();c.translate(256,33);c.scale(3.5,.92);
 c.strokeText(String(l.number),0,0,108);c.fillStyle=l.numberInk;c.fillText(String(l.number),0,0,108);c.restore();
 logo(l.pod,96);logo(l.rear,160);logo(l.cover,224);
 return canvas;
}
