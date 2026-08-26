(() => {
const canvas=document.querySelector('#boy'),ctx=canvas.getContext('2d');
let gesture='silent',gestureAt=performance.now(),nextBlink=performance.now()+4000+Math.random()*1000,blinkUntil=0;
const setGesture=name=>{gesture=['silent','smile','talking','shocked','laughing'].includes(name)?name:'silent';gestureAt=performance.now();document.querySelectorAll('[data-expression]').forEach(b=>b.classList.toggle('active',b.dataset.expression===gesture))};
window.shivratriBoy={setGesture};
document.querySelectorAll('[data-expression]').forEach(b=>b.addEventListener('click',()=>setGesture(b.dataset.expression)));
const shape=(d,f,s=null,w=3)=>{ctx.beginPath();d(ctx);if(f){ctx.fillStyle=f;ctx.fill()}if(s){ctx.strokeStyle=s;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke()}};
const oval=(x,y,rx,ry,f,r=0,s=null,w=3)=>shape(p=>p.ellipse(x,y,rx,ry,r,0,Math.PI*2),f,s,w);
const line=(d,c,w=3)=>shape(d,null,c,w);

function smoke(t){
 ctx.save();ctx.globalCompositeOperation='screen';
 for(let i=0;i<12;i++){
  const age=(t*.018+i*37)%260;
  const x=366+Math.sin(age*.026+i*1.4)*34+age*.22;
  const y=264-age*.63;
  const a=Math.sin(age/260*Math.PI)*.13;
  oval(x,y,22+age*.16,14+age*.1,`rgba(244,250,248,${a})`,Math.sin(i)*.3);
 }
 ctx.restore();
}

function draw(t){
 ctx.clearRect(0,0,500,520);smoke(t);
 if(t>=nextBlink){blinkUntil=t+180;nextBlink=t+4000+Math.random()*1000}
 const gt=t-gestureAt,blink=t<blinkUntil?Math.max(.06,Math.abs(t-blinkUntil+90)/90):1;
 const bob=Math.sin(t*.0022)*1.5;
 ctx.save();ctx.translate(0,bob);
 if(gesture==='head-wobble')ctx.rotate(Math.sin(gt*.0022)*.018);
 if(gesture==='slow-head-turn'){const turn=Math.min(1,gt/2400);ctx.translate(turn*6,0);ctx.rotate(turn*.013)}
 if(gesture==='loose-posture'){ctx.translate(-8,7);ctx.rotate(-.026)}
 if(gesture==='trying-focus'){const lean=Math.sin(Math.min(gt,2600)/2600*Math.PI);ctx.translate(lean*12,lean*4);ctx.scale(1+lean*.025,1+lean*.01)}
 if(gesture==='slow-nod')ctx.translate(0,(Math.sin(gt*.0022)+1)*3);
 if(gesture==='forgot-hand'){const q=Math.sin(Math.min(gt,3200)/3200*Math.PI);ctx.rotate(q*.014)}
 oval(245,490,175,7,'rgba(46,135,171,.22)');
 // back leg
 shape(p=>{p.moveTo(213,322);p.lineTo(271,324);p.bezierCurveTo(279,376,258,425,244,472);p.lineTo(205,472);p.quadraticCurveTo(218,404,213,322);p.closePath()},'#205b49');
 // front leg
 shape(p=>{p.moveTo(164,318);p.lineTo(225,321);p.bezierCurveTo(222,373,202,428,187,473);p.lineTo(146,473);p.quadraticCurveTo(166,397,164,318);p.closePath()},'#205b49');
 line(p=>{p.moveTo(195,337);p.quadraticCurveTo(189,403,168,459)},'#194c3c',3);
 // shoes
 shape(p=>{p.moveTo(144,461);p.lineTo(186,461);p.quadraticCurveTo(208,466,205,482);p.quadraticCurveTo(171,488,137,481);p.closePath()},'#fff','#d9e7e7',2);
 shape(p=>{p.moveTo(204,461);p.lineTo(244,461);p.quadraticCurveTo(268,467,266,482);p.quadraticCurveTo(232,488,198,481);p.closePath()},'#fff','#d9e7e7',2);
 // torso/shirt
 shape(p=>{p.moveTo(132,205);p.quadraticCurveTo(181,179,230,201);p.bezierCurveTo(253,237,259,282,254,319);p.quadraticCurveTo(201,346,137,318);p.bezierCurveTo(135,275,129,234,132,205);p.closePath()},'#ffb238');
 // shirt leaf emblem
 ctx.save();ctx.translate(205,260);ctx.fillStyle='#fff9e5';
 for(let i=0;i<7;i++){ctx.save();ctx.rotate((i-3)*.47);ctx.beginPath();ctx.moveTo(0,8);ctx.quadraticCurveTo(-8,-4,0,-26-i%2*5);ctx.quadraticCurveTo(8,-4,0,8);ctx.fill();ctx.restore()}
 ctx.fillRect(-2,3,4,27);ctx.restore();
 // left arm on hip
 shape(p=>{p.moveTo(136,208);p.bezierCurveTo(97,224,89,260,108,294);p.bezierCurveTo(120,313,141,326,158,333);p.lineTo(170,312);p.bezierCurveTo(140,296,122,275,126,246);p.bezierCurveTo(128,232,143,224,150,221);p.closePath()},'#f2a28f');
 shape(p=>{p.moveTo(156,307);p.bezierCurveTo(166,307,174,314,168,322);p.lineTo(180,328);p.quadraticCurveTo(181,337,170,334);p.lineTo(150,321);p.closePath()},'#f2a28f');
 // right arm holding vessel
 shape(p=>{p.moveTo(228,209);p.bezierCurveTo(253,230,276,252,311,248);p.lineTo(327,269);p.bezierCurveTo(281,282,244,263,217,238);p.closePath()},'#f2a28f');
 oval(321,258,13,17,'#f2a28f',-.25);
 // neck/head
 shape(p=>p.rect(168,170,42,43),'#f2a28f');
 oval(178,120,70,79,'#f3a492',0,'#c87968',2);oval(111,128,11,22,'#f3a492',0,'#c87968',2);
 // swept hair
 shape(p=>{p.moveTo(111,130);p.bezierCurveTo(84,78,112,33,159,28);p.lineTo(139,16);p.quadraticCurveTo(173,5,195,26);p.lineTo(188,4);p.quadraticCurveTo(224,18,232,49);p.lineTo(229,8);p.bezierCurveTo(267,31,270,78,243,92);p.bezierCurveTo(215,107,179,91,153,77);p.bezierCurveTo(144,105,127,126,111,130);p.closePath()},'#864a32');
 line(p=>{p.moveTo(149,113);p.quadraticCurveTo(174,96,198,112);p.moveTo(201,111);p.quadraticCurveTo(223,97,244,114)},'#11172a',7);
 // exaggerated half-lidded, bloodshot blue eyes
 ctx.save();ctx.translate(0,130);ctx.scale(1,blink);ctx.translate(0,-130);
 oval(174,132,21,18,'#f16570',0,'#18202d',3);oval(222,132,21,18,'#f16570',0,'#18202d',3);
 oval(177,132,13,14,'#22aee0');oval(219,132,13,14,'#22aee0');oval(177,129,7,8,'#102538');oval(219,129,7,8,'#102538');
 oval(172,127,4,5,'#fff',-.3);oval(214,127,4,5,'#fff',-.3);
 line(p=>{p.moveTo(155,132);p.lineTo(164,136);p.moveTo(156,143);p.lineTo(165,139);p.moveTo(241,132);p.lineTo(232,137);p.moveTo(240,144);p.lineTo(231,140)},'#d9253d',1.5);
 shape(p=>{p.moveTo(153,124);p.quadraticCurveTo(174,108,195,124);p.lineTo(194,130);p.quadraticCurveTo(174,122,154,131);p.closePath()},'#f3a492','#18202d',2);
 shape(p=>{p.moveTo(201,124);p.quadraticCurveTo(222,108,243,125);p.lineTo(242,131);p.quadraticCurveTo(222,122,202,131);p.closePath()},'#f3a492','#18202d',2);
 ctx.restore();
 // nose/mouth and exhale puff
 shape(p=>{p.moveTo(196,132);p.lineTo(188,149);p.quadraticCurveTo(194,154,202,150)},null,'#d77e6d',2);
 oval(222,152,8,7,'rgba(235,242,235,.55)');oval(239,148,14,10,'rgba(235,242,235,.35)');
 // cone-shaped burning roll replaces the glass vessel
 ctx.save();ctx.translate(326,258);ctx.rotate(.2);
 shape(p=>{p.moveTo(-7,-7);p.lineTo(43,-10);p.quadraticCurveTo(48,0,43,10);p.lineTo(-7,7);p.closePath()},'#8ca45d','#3f512c',3);
 shape(p=>{p.moveTo(-7,-7);p.lineTo(-27,-5);p.lineTo(-27,5);p.lineTo(-7,7);p.closePath()},'#aa8e56','#665334',2);
 shape(p=>{p.moveTo(43,-10);p.quadraticCurveTo(52,0,43,10);p.quadraticCurveTo(38,4,40,0);p.quadraticCurveTo(38,-4,43,-10);p.closePath()},'#ef5a1d','#5b5542',2);
 oval(45,0,6,8,'#55584f',0,null);oval(48,-1,3,4,'#ff8727',0,null);
 line(p=>{p.moveTo(4,-5);p.lineTo(17,4);p.moveTo(12,5);p.lineTo(28,-5);p.moveTo(28,4);p.lineTo(37,-4)},'#61743d',1.5);ctx.restore();
 drawGestureFace(t,blink);
 ctx.restore();
}

function drawGestureFace(t,baseBlink){
 const e=t-gestureAt,open=baseBlink,gazeX=0,gazeY=2,brow=gesture==='shocked'?-9:0;
 oval(198,132,56,30,'#f3a492',0,null);
 line(p=>{p.moveTo(148,113+brow);p.quadraticCurveTo(174,95+brow,199,112+brow);p.moveTo(200,111+brow);p.quadraticCurveTo(224,96+brow,246,114+brow)},'#11172a',7);
 ctx.save();ctx.translate(0,132);ctx.scale(1,open);ctx.translate(0,-132);
 for(const [x,dir] of [[174,-1],[222,1]]){oval(x,133,22,19,'#f16570',0,'#18202d',3);oval(x+gazeX,134+gazeY,13,15,'#22aee0');oval(x+gazeX,131+gazeY,7,8,'#102538');oval(x-5+gazeX,128+gazeY,4,5,'#fff',0,null);line(p=>{p.moveTo(x+dir*19,133);p.lineTo(x+dir*11,137);p.moveTo(x+dir*18,144);p.lineTo(x+dir*10,140)},'#d9253d',1.4)}ctx.restore();
 if(gesture==='silent'){
  shape(p=>{p.moveTo(169,178);p.bezierCurveTo(181,173,190,175,196,177);p.bezierCurveTo(204,174,215,174,224,177);p.bezierCurveTo(211,184,183,185,169,178);p.closePath()},'#b95f61','#7b3638',2);
  line(p=>{p.moveTo(172,179);p.bezierCurveTo(188,181,207,181,222,178)},'#713235',1.3);
  line(p=>{p.moveTo(181,184);p.quadraticCurveTo(196,188,211,183)},'rgba(126,62,59,.38)',1.4);
 } else if(gesture==='smile'){
  shape(p=>{p.moveTo(166,173);p.bezierCurveTo(183,176,207,174,227,171);p.bezierCurveTo(220,192,176,195,166,173);p.closePath()},'#672b31','#762d31',2.5);
  shape(p=>{p.moveTo(170,175);p.bezierCurveTo(188,178,209,176,223,174);p.bezierCurveTo(216,183,180,186,170,175);p.closePath()},'#fff8ec',null);
  shape(p=>{p.moveTo(178,188);p.quadraticCurveTo(196,181,215,187);p.quadraticCurveTo(197,196,178,188);p.closePath()},'#d8757d',null);
 } else if(gesture==='shocked'){
  shape(p=>{p.ellipse(196,181,14,20,0,0,Math.PI*2)},'#64242c','#762d31',3);
  oval(192,174,6,8,'rgba(255,255,255,.12)',-.35,null);
 } else if(gesture==='talking'){
  const h=8+Math.abs(Math.sin(e*.012))*11;
  shape(p=>{p.moveTo(176,179);p.quadraticCurveTo(196,169-h*.18,216,178);p.quadraticCurveTo(211,179+h,196,181+h);p.quadraticCurveTo(181,180+h,176,179);p.closePath()},'#64242c','#762d31',2.5);
  if(h>13){shape(p=>{p.moveTo(181,177);p.quadraticCurveTo(196,173,211,177);p.lineTo(209,181);p.quadraticCurveTo(196,178,183,181);p.closePath()},'#fff8ec',null);oval(197,184+h*.45,10,4,'#d8757d',0,null)}
 } else if(gesture==='laughing'){
  shape(p=>{p.moveTo(164,168);p.bezierCurveTo(182,161,211,160,229,169);p.bezierCurveTo(224,196,211,207,196,208);p.bezierCurveTo(178,206,167,191,164,168);p.closePath()},'#57222a','#762d31',3);
  shape(p=>{p.moveTo(169,169);p.bezierCurveTo(187,165,210,165,224,171);p.lineTo(220,180);p.bezierCurveTo(205,175,184,175,172,180);p.closePath()},'#fff8ec',null);
  shape(p=>{p.moveTo(180,198);p.quadraticCurveTo(196,184,214,197);p.quadraticCurveTo(198,207,180,198);p.closePath()},'#df7780',null);
 }
}
function frame(t){draw(t);requestAnimationFrame(frame)}requestAnimationFrame(frame);
})();
