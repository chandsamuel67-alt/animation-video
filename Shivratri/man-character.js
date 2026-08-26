(() => {
const canvas=document.querySelector('#man'),ctx=canvas.getContext('2d');
let gesture='silent',gestureAt=performance.now(),nextBlink=performance.now()+4000+Math.random()*1000,blinkUntil=0;
const setGesture=name=>{gesture=['silent','smile','talking','shocked','laughing'].includes(name)?name:'silent';gestureAt=performance.now();document.querySelectorAll('[data-expression]').forEach(b=>b.classList.toggle('active',b.dataset.expression===gesture))};
window.shivratriMan={setGesture};
document.querySelectorAll('[data-expression]').forEach(b=>b.addEventListener('click',()=>setGesture(b.dataset.expression)));
const shape=(d,f,s='#26311d',w=4)=>{ctx.beginPath();d(ctx);if(f){ctx.fillStyle=f;ctx.fill()}if(s){ctx.strokeStyle=s;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke()}};
const oval=(x,y,rx,ry,f,r=0,s='#26311d',w=4)=>shape(p=>p.ellipse(x,y,rx,ry,r,0,Math.PI*2),f,s,w);
const line=(d,c='#26311d',w=4)=>shape(d,null,c,w);

function smoke(t){
 ctx.save();ctx.globalCompositeOperation='multiply';
 for(let i=0;i<5;i++){
   const age=(t*.025+i*46)%230,x=93+Math.sin(age*.035+i)*23,y=264-age;
   ctx.globalAlpha=Math.sin(age/230*Math.PI)*.22;
   line(p=>{p.moveTo(x,y+35);p.bezierCurveTo(x-30,y+12,x+28,y-5,x,y-31)},'#afb69a',8+age*.025);
 }
 ctx.restore();
}

function draw(t){
 ctx.clearRect(0,0,430,620);smoke(t);
 if(t>=nextBlink){blinkUntil=t+180;nextBlink=t+4000+Math.random()*1000}
 const gt=t-gestureAt,blink=t<blinkUntil?Math.max(.06,Math.abs(t-blinkUntil+90)/90):1;
 const bob=Math.sin(t*.002)*1.4;
 ctx.save();ctx.translate(0,bob);
 if(gesture==='head-wobble')ctx.rotate(Math.sin(gt*.0022)*.018);
 if(gesture==='slow-head-turn'){const turn=Math.min(1,gt/2400);ctx.translate(turn*5,0);ctx.rotate(turn*.012)}
 if(gesture==='loose-posture'){ctx.translate(-7,8);ctx.rotate(-.022)}
 if(gesture==='trying-focus'){const lean=Math.sin(Math.min(gt,2600)/2600*Math.PI);ctx.translate(lean*10,lean*5);ctx.scale(1+lean*.025,1+lean*.01)}
 if(gesture==='slow-nod')ctx.translate(0,(Math.sin(gt*.0022)+1)*3);
 if(gesture==='forgot-hand'){const q=Math.sin(Math.min(gt,3200)/3200*Math.PI);ctx.rotate(-q*.012)}
 oval(272,574,103,25,'rgba(51,54,39,.25)',0,null);
 // rear leg
 shape(p=>{p.moveTo(270,340);p.lineTo(328,343);p.quadraticCurveTo(324,423,332,510);p.lineTo(287,515);p.quadraticCurveTo(269,426,270,340);p.closePath()},'#405d86');
 line(p=>{p.moveTo(303,355);p.quadraticCurveTo(292,430,310,501)},'#7390b5',3);
 // rear sandal and foot
 shape(p=>{p.moveTo(286,505);p.quadraticCurveTo(313,501,337,511);p.lineTo(345,528);p.quadraticCurveTo(309,539,269,526);p.closePath()},'#e7cda2');
 shape(p=>{p.moveTo(277,517);p.quadraticCurveTo(311,529,345,519);p.lineTo(346,535);p.quadraticCurveTo(302,546,270,531);p.closePath()},'#5a4a3d','#26311d',4);
 line(p=>{p.moveTo(289,506);p.lineTo(307,529);p.moveTo(328,508);p.lineTo(318,531)},'#56453a',5);
 // front leg
 shape(p=>{p.moveTo(229,337);p.lineTo(284,341);p.quadraticCurveTo(264,424,254,514);p.lineTo(207,510);p.quadraticCurveTo(211,419,229,337);p.closePath()},'#3e5f90');
 line(p=>{p.moveTo(249,353);p.quadraticCurveTo(225,432,225,496)},'#7796be',3);
 // front sandal
 shape(p=>{p.moveTo(204,503);p.quadraticCurveTo(230,500,257,510);p.lineTo(259,526);p.quadraticCurveTo(220,539,184,526);p.closePath()},'#e7cda2');
 shape(p=>{p.moveTo(189,516);p.quadraticCurveTo(222,528,261,517);p.lineTo(260,534);p.quadraticCurveTo(216,546,182,530);p.closePath()},'#5a4a3d','#26311d',4);
 line(p=>{p.moveTo(201,505);p.lineTo(218,529);p.moveTo(242,506);p.lineTo(230,530)},'#56453a',5);
 // torso
 shape(p=>{p.moveTo(218,203);p.quadraticCurveTo(260,190,292,212);p.bezierCurveTo(310,255,320,307,314,359);p.quadraticCurveTo(267,375,217,355);p.bezierCurveTo(224,301,220,250,218,203);p.closePath()},'#3d5941');
 // shirt seams and floral motif
 line(p=>{p.moveTo(274,207);p.bezierCurveTo(282,258,278,320,281,359)},'#26311d',3);
 for(let a=0;a<6;a++){ctx.save();ctx.translate(261,263);ctx.rotate(a*Math.PI/3);oval(0,-18,8,19,null,0,'#273823',3);ctx.restore()}oval(261,263,9,9,'#273823');
 // lowered right arm
 shape(p=>{p.moveTo(292,216);p.bezierCurveTo(322,252,329,313,322,381);p.lineTo(299,379);p.bezierCurveTo(302,314,297,265,276,232);p.closePath()},'#425f46');
 shape(p=>{p.moveTo(301,374);p.lineTo(322,374);p.lineTo(326,402);p.quadraticCurveTo(316,417,304,405);p.lineTo(296,414);p.lineTo(291,405);p.closePath()},'#e9d3a7');
 // neck
 shape(p=>{p.moveTo(241,170);p.lineTo(239,218);p.quadraticCurveTo(256,232,274,213);p.lineTo(275,162);p.closePath()},'#ead4a8');
 // raised left arm and hand
 shape(p=>{p.moveTo(225,215);p.bezierCurveTo(205,237,186,261,163,270);p.bezierCurveTo(147,277,133,263,137,250);p.bezierCurveTo(162,253,183,223,203,200);p.closePath()},'#405e45');
 shape(p=>{p.moveTo(140,252);p.bezierCurveTo(126,248,118,236,121,222);p.bezierCurveTo(125,209,131,223,134,232);p.bezierCurveTo(130,209,137,200,142,224);p.bezierCurveTo(141,204,149,199,152,225);p.bezierCurveTo(160,211,170,215,161,234);p.bezierCurveTo(155,247,150,253,140,252);p.closePath()},'#ead4a8');
 // cone-shaped burning roll held between fingers
 ctx.save();ctx.translate(128,243);ctx.rotate(-.48);
 shape(p=>{p.moveTo(-43,-9);p.lineTo(19,-5);p.lineTo(19,5);p.lineTo(-43,9);p.closePath()},'#8ca45d','#3f512c',3);
 shape(p=>{p.moveTo(19,-5);p.lineTo(39,-4);p.lineTo(39,4);p.lineTo(19,5);p.closePath()},'#aa8e56','#665334',2);
 shape(p=>{p.moveTo(-43,-9);p.quadraticCurveTo(-51,0,-43,9);p.quadraticCurveTo(-37,4,-39,0);p.quadraticCurveTo(-37,-4,-43,-9);p.closePath()},'#ef5a1d','#5b5542',2);
 oval(-44,0,5,7,'#55584f',0,null);oval(-46,2,2.5,3.5,'#ff8225',0,null);
 line(p=>{p.moveTo(-26,-5);p.lineTo(-11,4);p.moveTo(-18,5);p.lineTo(1,-3);p.moveTo(5,-3);p.lineTo(13,2)},'#61743d',1.5);ctx.restore();
 // head and long chin
 shape(p=>{p.moveTo(190,78);p.bezierCurveTo(205,39,269,36,298,67);p.bezierCurveTo(320,91,304,139,287,169);p.bezierCurveTo(274,191,263,204,249,198);p.bezierCurveTo(229,188,221,160,205,149);p.bezierCurveTo(181,133,171,106,190,78);p.closePath()},'#ead4a8');
 // nose and chin contours
 shape(p=>{p.moveTo(202,101);p.bezierCurveTo(186,115,178,128,194,134);p.bezierCurveTo(211,139,222,130,211,124)},'#ead4a8','#26311d',3);
 line(p=>{p.moveTo(216,159);p.quadraticCurveTo(248,169,276,154);p.moveTo(228,173);p.quadraticCurveTo(249,177,264,168)},'#a58965',2);
 // hair mass and locks
 shape(p=>{p.moveTo(182,91);p.bezierCurveTo(162,53,188,24,223,30);p.bezierCurveTo(235,4,267,9,278,24);p.bezierCurveTo(314,12,330,41,320,61);p.bezierCurveTo(349,75,337,107,326,116);p.bezierCurveTo(344,142,322,170,296,164);p.lineTo(285,191);p.lineTo(271,184);p.bezierCurveTo(280,145,281,105,265,71);p.bezierCurveTo(240,49,215,53,196,73);p.closePath()},'#633d27','#26311d',5);
 for(const off of [0,18,37,55]) line(p=>{p.moveTo(220+off,28);p.bezierCurveTo(205+off,50,238+off,67,218+off,91);p.bezierCurveTo(205+off,112,235+off,132,219+off,164)},'#3b3724',3);
 line(p=>{p.moveTo(186,65);p.bezierCurveTo(171,96,199,118,180,148);p.bezierCurveTo(168,168,182,180,193,161)},'#633d27',14);
 // heavy brows and exaggerated sleepy, bloodshot blue eyes
 line(p=>{p.moveTo(197,70);p.quadraticCurveTo(216,57,233,69);p.moveTo(241,68);p.quadraticCurveTo(260,57,278,72)},'#15192a',8);
 ctx.save();ctx.translate(0,92);ctx.scale(1,blink);ctx.translate(0,-92);
 oval(216,93,18,20,'#f05f69',-.12,'#26311d',3);oval(255,94,18,20,'#f05f69',.12,'#26311d',3);
 oval(218,94,11,14,'#21a9dc');oval(253,95,11,14,'#21a9dc');oval(218,91,6,8,'#102436',0,null);oval(253,92,6,8,'#102436',0,null);
 oval(214,90,3,5,'#fff',-.4,null);oval(249,91,3,5,'#fff',-.4,null);
 line(p=>{p.moveTo(199,91);p.lineTo(207,95);p.moveTo(200,101);p.lineTo(208,99);p.moveTo(271,93);p.lineTo(264,97);p.moveTo(270,105);p.lineTo(262,101)},'#d9253d',1.5);
 // half-lidded upper eyelids
 shape(p=>{p.moveTo(198,87);p.quadraticCurveTo(215,72,233,87);p.lineTo(232,92);p.quadraticCurveTo(215,85,199,93);p.closePath()},'#ead4a8','#26311d',2);
 shape(p=>{p.moveTo(238,88);p.quadraticCurveTo(255,73,273,89);p.lineTo(273,94);p.quadraticCurveTo(255,86,239,94);p.closePath()},'#ead4a8','#26311d',2);
 ctx.restore();
 // glasses remain over the altered eyes
 oval(216,93,20,22,'rgba(80,96,89,.12)',-.12,'#26311d',4);oval(255,94,20,22,'rgba(80,96,89,.12)',.12,'#26311d',4);
 line(p=>{p.moveTo(232,89);p.lineTo(239,90);p.moveTo(272,86);p.lineTo(290,82)},'#26311d',4);
 // goatee
 shape(p=>{p.moveTo(242,169);p.lineTo(257,171);p.lineTo(252,193);p.closePath()},'#5e3826','#26311d',3);line(p=>{p.moveTo(249,174);p.lineTo(249,188)},'#a56d3e',2);
 // collar cord
 line(p=>{p.moveTo(238,207);p.quadraticCurveTo(256,221,275,207)},'#26311d',3);oval(257,217,5,5,'#78805c');
 drawGestureFace(t,blink);
 ctx.restore();
}

function drawGestureFace(t,baseBlink){
 const e=t-gestureAt,open=baseBlink,gazeX=0,gazeY=3,brow=gesture==='shocked'?-9:0;
 // clean facial area then redraw high-expression features
 oval(235,94,48,29,'#ead4a8',0,null);
 line(p=>{p.moveTo(195,70+brow);p.quadraticCurveTo(215,57+brow,234,69+brow);p.moveTo(239,68+brow);p.quadraticCurveTo(260,56+brow,280,72+brow)},'#15192a',8);
 ctx.save();ctx.translate(0,94);ctx.scale(1,open);ctx.translate(0,-94);
 for(const [x,dir] of [[216,-1],[255,1]]){oval(x,95,19,21,'#f05f69',dir*.1,'#26311d',3);oval(x+gazeX,96+gazeY,12,15,'#20a9dd');oval(x+gazeX,93+gazeY,6,8,'#102436');oval(x-4+gazeX,90+gazeY,3,5,'#fff',0,null);line(p=>{p.moveTo(x+dir*17,94);p.lineTo(x+dir*10,99);p.moveTo(x+dir*16,105);p.lineTo(x+dir*9,102)},'#d9253d',1.3)}ctx.restore();
 oval(216,95,21,23,'#ffffff0a',-.1,'#26311d',4);oval(255,96,21,23,'#ffffff0a',.1,'#26311d',4);line(p=>{p.moveTo(236,92);p.lineTo(239,92);p.moveTo(275,89);p.lineTo(289,84)},'#26311d',4);
 if(gesture==='silent'){
  shape(p=>{p.moveTo(221,163);p.bezierCurveTo(232,158,240,160,246,162);p.bezierCurveTo(253,159,263,159,271,162);p.bezierCurveTo(259,169,233,170,221,163);p.closePath()},'#a85b58','#713533',2);
  line(p=>{p.moveTo(224,164);p.bezierCurveTo(238,166,256,166,269,163)},'#65302f',1.3);
  line(p=>{p.moveTo(232,169);p.quadraticCurveTo(246,173,260,168)},'rgba(111,66,57,.38)',1.3);
 } else if(gesture==='smile'){
  shape(p=>{p.moveTo(216,158);p.bezierCurveTo(232,161,257,160,276,157);p.bezierCurveTo(268,178,226,180,216,158);p.closePath()},'#5d2930','#713533',2.5);
  shape(p=>{p.moveTo(220,160);p.bezierCurveTo(237,163,258,162,272,159);p.bezierCurveTo(264,169,230,171,220,160);p.closePath()},'#f8f1df',null);
  shape(p=>{p.moveTo(229,173);p.quadraticCurveTo(246,166,264,172);p.quadraticCurveTo(248,181,229,173);p.closePath()},'#cf7377',null);
 } else if(gesture==='shocked'){
  shape(p=>{p.ellipse(246,165,13,19,0,0,Math.PI*2)},'#57242a','#713533',3);
  oval(242,159,5,7,'rgba(255,255,255,.11)',-.3,null);
 } else if(gesture==='talking'){
  const h=8+Math.abs(Math.sin(e*.012))*10;
  shape(p=>{p.moveTo(228,164);p.quadraticCurveTo(246,155-h*.18,264,163);p.quadraticCurveTo(260,164+h,246,166+h);p.quadraticCurveTo(233,165+h,228,164);p.closePath()},'#57242a','#713533',2.5);
  if(h>12){shape(p=>{p.moveTo(232,162);p.quadraticCurveTo(246,158,260,162);p.lineTo(258,166);p.quadraticCurveTo(246,163,234,166);p.closePath()},'#f8f1df',null);oval(247,169+h*.45,9,3.5,'#cf7377',0,null)}
 } else if(gesture==='laughing'){
  shape(p=>{p.moveTo(214,154);p.bezierCurveTo(231,147,260,147,278,155);p.bezierCurveTo(273,181,260,192,246,193);p.bezierCurveTo(228,191,217,177,214,154);p.closePath()},'#4f2027','#713533',3);
  shape(p=>{p.moveTo(219,155);p.bezierCurveTo(236,151,259,151,273,157);p.lineTo(269,166);p.bezierCurveTo(255,161,234,161,222,166);p.closePath()},'#f8f1df',null);
  shape(p=>{p.moveTo(231,184);p.quadraticCurveTo(246,171,263,183);p.quadraticCurveTo(248,192,231,184);p.closePath()},'#d67579',null);
 }
}
function frame(t){draw(t);requestAnimationFrame(frame)}requestAnimationFrame(frame);
})();
