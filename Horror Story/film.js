(() => {
"use strict";
const {Application,Container,Graphics,Text,TextStyle,BlurFilter}=PIXI;
const W=1920,H=1080,DURATION=155;
const $=s=>document.querySelector(s), stageHost=$("#stage"), caption=$("#caption"), startBtn=$("#start"), playBtn=$("#play"), seek=$("#seek"), timeEl=$("#time");
let app,playing=false,current=0,last=0,audio=null,muted=false,ended=false;
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const smooth=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
const fade=(t,a,b,c,d)=>smooth(a,b,t)*(1-smooth(c,d,t));
const G=()=>new Graphics();
const txt=(text,size,color=0xe8e8e4,weight="600")=>new Text({text,style:new TextStyle({fontFamily:'"Nirmala UI","Mangal",sans-serif',fontSize:size,fill:color,fontWeight:weight,align:"center",dropShadow:{color:0x000000,blur:8,distance:4,alpha:.9}})});

async function init(){
 app=new Application(); await app.init({width:W,height:H,background:0x030507,antialias:true,resolution:1,autoDensity:false,preference:"webgl"});
 stageHost.appendChild(app.canvas); app.stage.eventMode="none";
 build(); app.ticker.add(tick); renderAt(0);
}

const world=new Container(), exterior=new Container(), room=new Container(), hall=new Container(), porch=new Container(), overlays=new Container();
let raju,ghost,roomDoor,clockGlow,windowTrees,porchDoor,knockMark,titleCard,endCard,flash,shade,rain,fog;

function build(){
 app.stage.addChild(world,overlays); buildExterior();buildRoom();buildHall();buildPorch();
 raju=new RajuCharacter(); ghost=makeGhost(); world.addChild(raju,ghost);
 titleCard=makeCard("रात 2:13 की\nआखिरी दस्तक","एक हिंदी हॉरर कहानी");
 endCard=makeCard("क्या वह दस्तक\nअब भी सुनाई दे रही है?","समाप्त");
 rain=makeRain(); fog=makeFog(); flash=G().rect(0,0,W,H).fill(0xd9e9ed); shade=G().rect(0,0,W,H).fill(0x000000);
 overlays.addChild(rain,fog,titleCard,endCard,flash,shade);
}

function makeRain(){const c=new Container();for(let i=0;i<190;i++){const d=G().moveTo(0,0).lineTo(-7,18+(i%7)*5).stroke({color:0xb8d1dc,width:i%4===0?2:1,alpha:.16+(i%5)*.035});d.position.set((i*149)%W,(i*83)%H);d._speed=390+(i%11)*31;c.addChild(d)}return c}
function makeFog(){const c=new Container();for(let i=0;i<7;i++){const m=G().ellipse(0,0,280+(i%3)*120,55+(i%2)*30).fill({color:0x9babb2,alpha:.025});m.position.set((i*337)%W,760+(i%3)*92);m.filters=[new BlurFilter({strength:24})];c.addChild(m)}return c}

function buildExterior(){
 exterior.addChild(G().rect(0,0,W,H).fill(0x07101a));
 const moon=G().circle(1530,180,150).fill({color:0x9eb5bf,alpha:.08}).circle(1530,180,74).fill(0xb8c8ca); exterior.addChild(moon);
 for(let i=0;i<18;i++){let x=i*125-60,h=230+(i*71)%260;exterior.addChild(G().poly([x,820,x+65,820-h,x+130,820]).fill(i%2?0x071116:0x09151b));}
 const house=G().rect(470,475,980,420).fill(0x202728).stroke({color:0x090c0e,width:10});
 house.poly([410,485,745,205,1030,485]).fill(0x12181b).stroke({color:0x080a0c,width:12});
 house.poly([920,485,1215,300,1510,485]).fill(0x151b1d).stroke({color:0x080a0c,width:12});
 for(let y=510;y<880;y+=42)house.moveTo(485,y).lineTo(1435,y).stroke({color:0x0b1012,width:3,alpha:.55});
 exterior.addChild(house);
 const w1=windowShape(610,545,190,210,true),w2=windowShape(1135,545,180,210,false);exterior.addChild(w1,w2);
 porchDoor=G().rect(880,560,170,335).fill(0x101516).stroke({color:0x080a0b,width:9}).rect(900,585,130,125).stroke({color:0x252b2c,width:5}).rect(900,730,130,140).stroke({color:0x252b2c,width:5}).circle(1007,720,8).fill(0x82714c);
 exterior.addChild(porchDoor);
 const tree=G().moveTo(170,1080).bezierCurveTo(205,770,170,520,245,260).stroke({color:0x030506,width:55}).moveTo(213,600).lineTo(65,420).lineTo(5,350).stroke({color:0x030506,width:26}).moveTo(222,520).lineTo(390,340).lineTo(470,230).stroke({color:0x030506,width:24});exterior.addChild(tree);
 windowTrees=new Container();for(let i=0;i<22;i++){let blade=G().moveTo(0,0).quadraticCurveTo(5,-45,15,-75).stroke({color:0x111b18,width:5});blade.x=i*95;blade.y=1000;windowTrees.addChild(blade)}exterior.addChild(windowTrees);
 world.addChild(exterior);
}
function windowShape(x,y,w,h,lit){const c=new Container();const glow=G().rect(-25,-25,w+50,h+50).fill({color:0xd8bb72,alpha:lit?.06:0});const g=G().rect(0,0,w,h).fill(lit?0x5d5942:0x071018).stroke({color:0x0a0e10,width:14}).rect(w/2-6,0,12,h).fill(0x111719).rect(0,h/2-6,w,12).fill(0x111719);c.addChild(glow,g);c.x=x;c.y=y;return c}

function buildRoom(){
 room.addChild(G().rect(0,0,W,760).fill(0x111a21).rect(0,760,W,320).fill(0x0b0f12));
 const win=G().rect(150,120,470,500).fill(0x102536).stroke({color:0x111719,width:28}).circle(295,245,49).fill(0xb9cbcc).rect(370,120,24,500).fill(0x111719).rect(150,355,470,24).fill(0x111719);room.addChild(win);
 const bed=G().rect(700,650,750,250).fill(0x161c21).stroke({color:0x090b0d,width:12}).roundRect(735,615,270,70,35).fill(0x3a444a).moveTo(980,645).bezierCurveTo(1120,590,1280,690,1450,635).lineTo(1450,880).lineTo(930,880).closePath().fill(0x26343d);room.addChild(bed);
 roomDoor=G().rect(1570,140,270,620).fill(0x111619).stroke({color:0x080a0c,width:18}).rect(1600,185,210,240).stroke({color:0x272d30,width:6}).rect(1600,460,210,250).stroke({color:0x272d30,width:6}).circle(1775,448,10).fill(0x86734b);room.addChild(roomDoor);
 const table=G().rect(480,675,190,210).fill(0x17191a).rect(460,650,230,35).fill(0x252728).rect(500,700,150,55).stroke({color:0x2d3031,width:4});room.addChild(table);
 clockGlow=txt("2:13",42,0xe44435,"700");clockGlow.x=510;clockGlow.y=605;room.addChild(clockGlow);
 world.addChild(room);
}

function buildHall(){
 hall.addChild(G().rect(0,0,W,H).fill(0x0c1216));
 const perspective=G().poly([0,0,1920,0,1500,1080,400,1080]).fill(0x11191e).moveTo(0,0).lineTo(400,1080).stroke({color:0x05080a,width:10}).moveTo(1920,0).lineTo(1500,1080).stroke({color:0x05080a,width:10});hall.addChild(perspective);
 for(let i=0;i<4;i++){let x=110+i*510;hall.addChild(G().rect(x,170,220,530).fill(0x0a0f12).stroke({color:0x1c2428,width:12}).circle(x+178,440,8).fill(0x675a42));}
 const lamp=G().poly([900,120,1020,120,1060,260,860,260]).fill(0x34352e).circle(960,210,110).fill({color:0xbaa870,alpha:.08});hall.addChild(lamp);
 world.addChild(hall);
}

function buildPorch(){
 porch.addChild(G().rect(0,0,W,H).fill(0x071018));
 const door=G().rect(490,70,940,1010).fill(0x161b1c).stroke({color:0x050708,width:30}).rect(570,160,780,370).stroke({color:0x293031,width:12}).rect(570,600,780,380).stroke({color:0x293031,width:12}).circle(1270,565,22).fill(0x84734e);porch.addChild(door);
 knockMark=G().circle(950,420,24).stroke({color:0x76312b,width:8,alpha:.65}).circle(950,420,55).stroke({color:0x76312b,width:4,alpha:.3});porch.addChild(knockMark);
 world.addChild(porch);
}

function makeRaju(){
 const c=new Container();
 const legs=G().roundRect(-82,180,65,240,25).fill(0x202328).roundRect(18,180,65,240,25).fill(0x202328).ellipse(-50,425,65,25).fill(0x151516).ellipse(52,425,65,25).fill(0x151516);
 const body=G().roundRect(-130,-75,260,285,70).fill(0x171a1e).stroke({color:0x090a0c,width:8}).roundRect(-85,95,170,95,35).stroke({color:0x292d33,width:4}).moveTo(-40,-55).lineTo(-45,60).stroke({color:0x6b6e73,width:4}).moveTo(40,-55).lineTo(45,60).stroke({color:0x6b6e73,width:4});
 const head=G().ellipse(0,-190,95,125).fill(0xa86a45).stroke({color:0x141011,width:8});
 const eyes=G().ellipse(-38,-205,22,30).fill(0xe8e2d4).ellipse(38,-205,22,30).fill(0xe8e2d4).circle(-35,-202,9).fill(0x151313).circle(35,-202,9).fill(0x151313).moveTo(-62,-244).quadraticCurveTo(-38,-264,-14,-244).stroke({color:0x171110,width:8}).moveTo(14,-244).quadraticCurveTo(38,-264,62,-244).stroke({color:0x171110,width:8}).moveTo(-25,-144).quadraticCurveTo(0,-158,25,-144).stroke({color:0x4d2924,width:6});
 const hair=G().poly([-92,-255,-73,-310,-46,-286,-31,-330,-6,-294,20,-325,31,-291,70,-305,63,-269,96,-267,73,-227,45,-255,20,-236,-5,-264,-33,-235,-58,-262,-78,-228]).fill(0x101114).stroke({color:0x08090a,width:7});
 c.addChild(legs,body,head,eyes,hair);c.pivot.set(0,50);return c;
}
function makeGhost(){const c=new Container();const shroud=G().moveTo(-90,60).bezierCurveTo(-150,200,-120,390,-175,520).quadraticCurveTo(-80,490,0,535).quadraticCurveTo(100,485,175,520).bezierCurveTo(110,370,155,200,88,60).closePath().fill({color:0xd5d9d4,alpha:.62});const face=G().ellipse(0,-35,86,120).fill(0xb9bfba).ellipse(-32,-55,16,34).fill(0x080a0b).ellipse(32,-55,16,34).fill(0x080a0b).ellipse(0,25,21,40).fill(0x111214);const hair=G().poly([-90,-70,-80,-155,-45,-125,-20,-170,5,-132,35,-168,44,-120,82,-145,92,-60,70,20,54,-55,30,10,3,-65,-28,5,-52,-58,-74,22]).fill(0x101113);c.addChild(shroud,face,hair);c.filters=[new BlurFilter({strength:.5})];return c}
function makeCard(main,sub){const c=new Container();const a=txt(main,92,0xe2e0d9,"800");a.anchor.set(.5);a.x=960;a.y=490;const b=txt(sub,30,0x8f9ba0,"500");b.anchor.set(.5);b.x=960;b.y=680;c.addChild(a,b);return c}

const CAPTIONS=[
 [10,15,"उस रात गाँव में हवा तक चलना भूल गई थी।"],[16,21,"लेकिन पुराने मकान की एक खिड़की अब भी जाग रही थी।"],
 [27,32,"राजू अकेला था... या कम-से-कम उसे यही लगता था।"],[35,39,"घड़ी में ठीक 2 बजकर 13 मिनट हुए।"],
 [42,46,"ठक... ठक... ठक..."],[48,53,"राजू: इतनी रात को... कौन हो सकता है?"],[56,61,"फिर वही दस्तक हुई—इस बार कमरे के दरवाज़े पर।"],
 [64,68,"ठक... ठक... ठक..."],[70,75,"राजू: कौन है?"],[76,82,"बाहर से आवाज़ आई— \"बेटा... दरवाज़ा खोल।\""],
 [84,90,"वह आवाज़ उसकी माँ की थी... जिनकी मौत तीन साल पहले हो चुकी थी।"],[94,99,"राजू पीछे हटना चाहता था, मगर उसके पैर खुद आगे बढ़े।"],
 [101,106,"गलियारे के अंत में मुख्य दरवाज़ा खुला था।"],[108,114,"और बाहर... कोई नहीं था।"],
 [116,121,"तभी उसके पीछे तीसरी और आखिरी दस्तक हुई।"],[122,125,"ठक... ठक... ठक..."],
 [127,132,"इस बार आवाज़ दरवाज़े से नहीं... आईने के अंदर से आई थी।"],[134,138,"आवाज़: राजू... अब तुम बाहर हो।"],
 [141,146,"और जो अंदर था... उसने राजू का चेहरा पहन लिया।"],[148,153,"सुबह मकान फिर खाली मिला। घड़ी अब भी 2:13 पर रुकी थी।"]
];

function renderAt(t){
 current=clamp(t,0,DURATION);seek.value=current;
 exterior.visible=t>=8&&t<25;room.visible=(t>=25&&t<60)||(t>=145&&t<155);hall.visible=t>=60&&t<108;porch.visible=t>=108&&t<145;
 raju.visible=t>=25&&t<145;ghost.visible=t>=127&&t<145;
 titleCard.visible=t<9;titleCard.alpha=fade(t,0,1,7,9);endCard.visible=t>=151;endCard.alpha=smooth(151,154,t);
 flash.alpha=0;shade.alpha=0;
 rain.visible=(t>=8&&t<25)||(t>=108&&t<145);fog.visible=rain.visible;
 rain.children.forEach((drop,i)=>{drop.y=(i*83+t*drop._speed)%H;drop.x=((i*149)%W)-(t*22)%90});
 fog.children.forEach((mist,i)=>{mist.x=((i*337+t*(10+i*2))%(W+700))-350});
 if(exterior.visible){let z=1+smooth(8,25,t)*.08;exterior.scale.set(z);exterior.pivot.set(960,540);exterior.position.set(960,540);windowTrees.rotation=Math.sin(t*1.1)*.008;}
 if(room.visible){room.position.x=-smooth(25,40,t)*65;clockGlow.alpha=.8+Math.sin(t*3)*.15;roomDoor.x=Math.sin(t*2.2)*.5;}
 if(t>=25&&t<60){raju.position.set(1080,700);raju.scale.set(.72);if(t<35){raju.lookDown();raju.rotation=-1.15+smooth(25,34,t)*1.15}else if(t>41){raju.scared();raju.rotation=0}else{raju.idle();raju.rotation=0}}
 if(t>=60&&t<108){raju.position.set(650+smooth(60,103,t)*560,765);raju.scale.set(.72+smooth(60,103,t)*.08);if(t<99)raju.walk();else raju.lookAtDoor();raju.rotation=Math.sin(t*5)*.006;hall.position.x=Math.sin(t*.7)*8;}
 if(t>=108&&t<145){raju.position.set(580,790);raju.scale.set(.82);if(t<121)raju.freeze();else if(t<136)raju.lookBehind();else raju.shocked();porch.scale.set(1+smooth(108,140,t)*.12);porch.pivot.set(960,540);porch.position.set(960,540);knockMark.alpha=(t>116&&t<126)?Math.max(0,Math.sin((t-116)*7))*.8:0;}
 if(ghost.visible){ghost.position.set(1050,590);ghost.scale.set(.25+smooth(127,140,t)*1.15);ghost.alpha=smooth(127,132,t)*(.72+Math.sin(t*7)*.08);flash.alpha=(t>139&&t<140)?1-smooth(139,140,t):0;}
 if(t>=145){room.position.x=0;raju.position.set(1080,700);raju.scale.set(.72);raju.freeze();raju.visible=t<150;raju.alpha=1-smooth(148,150,t);shade.alpha=smooth(149,155,t)*.72;}
 raju.update(t);
 caption.textContent=(CAPTIONS.find(c=>t>=c[0]&&t<c[1])||[])[2]||"";
 timeEl.textContent=`${fmt(current)} / 2:35`;playBtn.textContent=playing?"❚❚":"▶";
}

function fmt(s){s=Math.floor(s);return `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}
function tick(ticker){if(!playing)return;let now=performance.now();if(!last)last=now;current+=(now-last)/1000;last=now;if(current>=DURATION){current=DURATION;playing=false;ended=true;audio?.stop();}renderAt(current);audio?.update(current);}

class HorrorAudio{
 constructor(){this.ctx=null;this.master=null;this.startedAt=0;this.events=new Set();this.nodes=[];this.prev=0;}
 start(at=0){if(!this.ctx){this.ctx=new AudioContext();this.master=this.ctx.createGain();this.master.gain.value=muted?0:.42;this.master.connect(this.ctx.destination);this.ambience();}this.ctx.resume();this.startedAt=this.ctx.currentTime-at;this.events.clear();this.prev=at;}
 ambience(){const len=this.ctx.sampleRate*2,b=this.ctx.createBuffer(1,len,this.ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*.18;const n=this.ctx.createBufferSource(),f=this.ctx.createBiquadFilter(),g=this.ctx.createGain();n.buffer=b;n.loop=true;f.type="lowpass";f.frequency.value=190;g.gain.value=.16;n.connect(f).connect(g).connect(this.master);n.start();this.nodes.push(n);const o=this.ctx.createOscillator(),og=this.ctx.createGain();o.frequency.value=43;og.gain.value=.025;o.connect(og).connect(this.master);o.start();this.nodes.push(o);}
 hit(strength=1){const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type="sine";o.frequency.setValueAtTime(82,this.ctx.currentTime);o.frequency.exponentialRampToValueAtTime(38,this.ctx.currentTime+.22);g.gain.setValueAtTime(.5*strength,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+.45);o.connect(g).connect(this.master);o.start();o.stop(this.ctx.currentTime+.5);}
 sting(){const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type="sawtooth";o.frequency.setValueAtTime(780,this.ctx.currentTime);o.frequency.exponentialRampToValueAtTime(52,this.ctx.currentTime+1.2);g.gain.setValueAtTime(.16,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+1.3);o.connect(g).connect(this.master);o.start();o.stop(this.ctx.currentTime+1.4);}
 narrate(text){if(muted||!("speechSynthesis" in window))return;const u=new SpeechSynthesisUtterance(text.replace(/राजू:|आवाज़:/g,""));u.lang="hi-IN";u.rate=.84;u.pitch=.72;u.volume=.78;const voices=speechSynthesis.getVoices();u.voice=voices.find(v=>v.lang.toLowerCase().startsWith("hi"))||null;speechSynthesis.speak(u);}
 update(t){[[42,"k1"],[42.7,"k2"],[43.5,"k3"],[64,"k4"],[64.7,"k5"],[65.5,"k6"],[121.5,"k7"],[122.2,"k8"],[123,"k9"]].forEach(([at,id])=>{if(this.prev<at&&t>=at&&!this.events.has(id)){this.events.add(id);this.hit(at>120?1.35:1)}});if(this.prev<139&&t>=139&&!this.events.has("sting")){this.events.add("sting");this.sting();}CAPTIONS.forEach(([at,,words],i)=>{const id=`voice${i}`;if(this.prev<at&&t>=at&&!this.events.has(id)){this.events.add(id);this.narrate(words)}});this.prev=t;}
 seek(t){this.startedAt=this.ctx.currentTime-t;this.events.clear();this.prev=t;if("speechSynthesis" in window)speechSynthesis.cancel();}
 stop(){this.ctx?.suspend();if("speechSynthesis" in window)speechSynthesis.cancel();}
}

function toggle(){if(!audio)audio=new HorrorAudio();if(ended){current=0;ended=false}playing=!playing;last=performance.now();if(playing)audio.start(current);else audio.stop();renderAt(current)}
startBtn.addEventListener("click",()=>{startBtn.classList.add("hidden");toggle()});playBtn.addEventListener("click",toggle);
seek.addEventListener("input",()=>{current=+seek.value;ended=false;renderAt(current);audio?.seek(current)});
$("#sound").addEventListener("click",e=>{muted=!muted;if(audio?.master)audio.master.gain.value=muted?0:.42;e.currentTarget.textContent=muted?"🔇":"🔊"});
$("#full").addEventListener("click",()=>document.fullscreenElement?document.exitFullscreen():$("#film").requestFullscreen());
addEventListener("keydown",e=>{if(e.code==="Space"){e.preventDefault();toggle()}if(e.code==="ArrowRight"){current=Math.min(DURATION,current+5);renderAt(current)}if(e.code==="ArrowLeft"){current=Math.max(0,current-5);renderAt(current)}});
init().catch(err=>{stageHost.innerHTML=`<p style="padding:2rem;color:#ddd">PixiJS could not start: ${err.message}</p>`});
})();
