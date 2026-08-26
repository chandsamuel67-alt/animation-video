(() => {
"use strict";
const {Application,Assets,Container,Graphics,Sprite,BlurFilter,ColorMatrixFilter}=PIXI;
const W=1920,H=1080,DURATION=155;
const $=s=>document.querySelector(s),host=$("#stage"),caption=$("#caption"),start=$("#start"),play=$("#play"),seek=$("#seek"),time=$("#time");
document.title="रात 2:13 की आख़िरी दस्तक";
start.querySelector("span").textContent="रात 2:13 की आख़िरी दस्तक";
start.querySelector("small").textContent="एक हिंदी हॉरर कहानी · देखने के लिए क्लिक करें";
play.textContent="▶";$("#sound").textContent="🔊";$("#full").textContent="⛶";
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const smooth=(a,b,v)=>{v=clamp((v-a)/(b-a));return v*v*(3-2*v)};
let app,playing=false,current=0,last=0,muted=false,audio;

const ART={
 exterior:"assets/backgrounds/exterior_house.png",
 bedroom:"assets/backgrounds/bedroom_night.png",
 hallway:"assets/backgrounds/hallway.png",
 raju:{idle:"assets/characters/raju_idle.png",scared:"assets/characters/raju_scared.png",shocked:"assets/characters/raju_shocked.png",phone:"assets/characters/raju_phone.png"},
 rajuParts:{
  head:"assets/characters/raju_head.png",
  torso:"assets/characters/raju_torso.png?v=2",
  leftArm:"assets/characters/raju_left_arm.png",
  rightArm:"assets/characters/raju_right_arm.png?v=2",
  leftLeg:"assets/characters/raju_left_leg.png",
  rightLeg:"assets/characters/raju_right_leg.png"
 },
 phone:"assets/props/phone.png",
 rain:"assets/effects/rain.png"
};

const captions=[
 [10,16,"उस रात गाँव में हवा तक चलना भूल गई थी।"],
 [17,23,"लेकिन पुराने मकान की एक खिड़की अब भी जाग रही थी।"],
 [27,34,"राजू अकेला था... या कम-से-कम उसे यही लगता था।"],
 [35,40,"घड़ी में ठीक 2 बजकर 13 मिनट हुए।"],
 [42,46,"ठक... ठक... ठक..."],
 [48,54,"इतनी रात को... कौन हो सकता है?"],
 [56,62,"फिर वही दस्तक हुई—इस बार कमरे के दरवाज़े पर।"],
 [64,68,"ठक... ठक... ठक..."],
 [70,75,"कौन है?"],
 [76,83,"बाहर से आवाज़ आई— बेटा... दरवाज़ा खोल।"],
 [84,91,"वह आवाज़ उसकी माँ की थी... जिनकी मौत तीन साल पहले हो चुकी थी।"],
 [94,100,"राजू पीछे हटना चाहता था, मगर उसके पैर खुद आगे बढ़े।"],
 [101,107,"गलियारे के अंत में मुख्य दरवाज़ा बंद था।"],
 [108,115,"दरवाज़े के नीचे... कोई पैर नहीं थे।"],
 [116,123,"तभी उसके पीछे तीसरी और आख़िरी दस्तक हुई।"],
 [127,133,"इस बार आवाज़ दरवाज़े से नहीं... कमरे के भीतर से आई थी।"],
 [134,140,"राजू... अब तुम बाहर हो।"],
 [141,147,"और जो अंदर था... उसने राजू का चेहरा पहन लिया।"],
 [148,154,"सुबह मकान फिर खाली मिला। घड़ी अब भी 2:13 पर रुकी थी।"]
];

async function init(){
 app=new Application();await app.init({width:W,height:H,background:0x020407,antialias:true,resolution:1,preference:"webgl"});
 host.replaceChildren(app.canvas);await Assets.load([ART.exterior,ART.bedroom,ART.hallway,...Object.values(ART.rajuParts),ART.phone,ART.rain]);build();const previewTime=new URLSearchParams(location.search).get("t");if(previewTime!==null){start.style.display="none";render(+previewTime)}else render(0);app.ticker.add(tick);
}

let world,layers,exterior,bedroom,bedroomWindow,bedroomFurniture,hallway,raju,shadow,foregroundShade,lightning,vignette,rainBack,rainMid,rainFront,windowRain,windowRainMask,fog,entity;
function artSprite(path){const s=Sprite.from(path);s.width=W;s.height=H;s.anchor.set(.5);s.position.set(W/2,H/2);return s}
function build(){
 world=new Container();app.stage.addChild(world);
 layers={background:new Container(),wall:new Container(),window:new Container(),furniture:new Container(),character:new Container(),foreground:new Container(),effects:new Container()};
 world.addChild(layers.background,layers.wall,layers.window,layers.furniture,layers.character,layers.foreground,layers.effects);
 exterior=scene(ART.exterior);bedroom=scene(ART.bedroom);hallway=scene(ART.hallway);layers.background.addChild(exterior,bedroom,hallway);
 bedroomWindow=depthSlice(ART.bedroom,[230,80,390,555],1);
 bedroomFurniture=depthSlice(ART.bedroom,[[470,420,1010,470],[1450,55,455,890]],.91);
 layers.window.addChild(bedroomWindow);layers.furniture.addChild(bedroomFurniture);
 shadow=new Graphics().ellipse(0,0,145,28).fill({color:0x000000,alpha:.55});
 raju=makeRaju();layers.character.addChild(shadow,raju);
 entity=new Graphics().moveTo(0,-370).bezierCurveTo(-90,-270,-125,-80,-92,120).bezierCurveTo(-65,250,-115,350,-160,430).quadraticCurveTo(0,390,160,430).bezierCurveTo(105,260,60,115,90,-70).bezierCurveTo(112,-210,72,-325,0,-370).fill({color:0x000000,alpha:.74});entity.filters=[new BlurFilter({strength:18})];layers.character.addChild(entity);
 foregroundShade=new Graphics().rect(0,790,W,290).fill({color:0x010204,alpha:.2}).rect(0,0,165,H).fill({color:0x010204,alpha:.16}).rect(W-165,0,165,H).fill({color:0x010204,alpha:.16});layers.foreground.addChild(foregroundShade);
 rainBack=rainTextureLayer(.16,34,1.05,3.5);rainMid=rainTextureLayer(.22,68,1.1,1.5);rainFront=rainTextureLayer(.29,125,1.18,0);fog=fogLayer();layers.effects.addChild(rainBack,fog,rainMid,rainFront);
 windowRain=rainTextureLayer(.16,13,1.02,.5);windowRainMask=new Graphics().rect(230,80,390,555).fill(0xffffff);layers.window.addChild(windowRain,windowRainMask);windowRain.mask=windowRainMask;
 lightning=new Graphics().rect(0,0,670,H).fill({color:0xaed8f1,alpha:1});lightning.blendMode="screen";layers.effects.addChild(lightning);
 vignette=new Graphics().rect(0,0,W,H).fill({color:0x000000,alpha:.12});vignette.filters=[new BlurFilter({strength:2})];app.stage.addChild(vignette);
}
function depthSlice(path,areas,brightness){
 const c=new Container(),s=artSprite(path),mask=new Graphics();
 (Array.isArray(areas[0])?areas:[areas]).forEach(a=>mask.rect(a[0],a[1],a[2],a[3]).fill(0xffffff));
 c.addChild(s,mask);s.mask=mask;
 if(brightness!==1){const grade=new ColorMatrixFilter();grade.brightness(brightness,false);grade.saturate(-.08,false);s.filters=[grade]}
 return c;
}
function scene(path){
 const c=new Container();c.addChild(artSprite(path));
 const grade=new ColorMatrixFilter();
 grade.saturate(path===ART.bedroom?-.32:-.18,false);
 grade.contrast(path===ART.bedroom?.11:.08,false);
 if(path===ART.bedroom){
   grade.brightness(.88,false);
   const night=new Graphics().rect(0,0,W,H).fill({color:0x142333,alpha:.17});night.blendMode="multiply";
   const moon=new Graphics().ellipse(330,415,315,430).fill({color:0x7397b2,alpha:.075});moon.blendMode="screen";moon.filters=[new BlurFilter({strength:42})];
   const lamp=new Graphics().ellipse(1370,555,185,245).fill({color:0xd08a3b,alpha:.085});lamp.blendMode="screen";lamp.filters=[new BlurFilter({strength:38})];
   const clockMute=new Graphics().roundRect(1286,516,72,42,4).fill({color:0x3a2519,alpha:.38});clockMute.blendMode="multiply";
   c.addChild(night,moon,lamp,clockMute);
 }
 c.filters=[grade];return c;
}
function makeRaju(){
 const c=new Container(),ARM_Y=-750;
 const part=(path,height,anchor,x,y)=>{const s=Sprite.from(path);const scale=height/s.texture.height;s.anchor.set(...anchor);s.position.set(x,y);s.scale.set(scale);s._baseScale=scale;return s};
 c.leftLeg=part(ART.rajuParts.leftLeg,510,[.5,0],-67,-510);
 c.rightLeg=part(ART.rajuParts.rightLeg,510,[.5,0],67,-510);
 c.leftArm=part(ART.rajuParts.leftArm,410,[.5,.055],-126,ARM_Y);
 c.rightArm=part(ART.rajuParts.rightArm,410,[.5,.055],126,ARM_Y);
 c.torso=part(ART.rajuParts.torso,390,[.5,1],0,-445);
 c.head=part(ART.rajuParts.head,225,[.5,1],0,-732);
 c.addChild(c.leftLeg,c.rightLeg,c.leftArm,c.rightArm,c.torso,c.head);
 c.phone=Sprite.from(ART.phone);c.phone.anchor.set(.5);c.phone.scale.set(.065);c.phone.visible=false;c.addChild(c.phone);
 c.activeName="IDLE";c.previousName="IDLE";c.walking=false;c.changedAt=0;
 c.blinkVeil=new Graphics();c.addChild(c.blinkVeil);
 c.show=(name,t=0,walking=false)=>{if(c.activeName!==name){c.previousName=c.activeName;c.activeName=name;c.changedAt=t}c.walking=walking;return c};
 c.animate=t=>{
   const profiles={
    IDLE:{rate:1.65,amp:1,head:0,tense:0,micro:1},CURIOUS:{rate:1.72,amp:1.05,head:.028,tense:.22,micro:.75},
    LISTENING:{rate:1.8,amp:.9,head:.052,tense:.48,micro:.35},CONFUSED:{rate:1.9,amp:1.08,head:.038,tense:.58,micro:.55},
    FRIGHTENED:{rate:2.15,amp:1.18,head:.065,tense:.82,micro:.4},LOOKING_UNDER_DOOR:{rate:2.05,amp:1.1,head:.11,tense:.72,micro:.3},
    SHOCKED:{rate:2.35,amp:.8,head:-.032,tense:1,micro:.18},RETREATING:{rate:2.2,amp:1.12,head:.06,tense:.82,micro:.3},
    PHONE_RING:{rate:2.1,amp:.82,head:-.052,tense:.84,micro:.28},ANSWERING_PHONE:{rate:2.2,amp:1.08,head:-.03,tense:.88,micro:.32},
    TENSE:{rate:2.25,amp:.92,head:.04,tense:.98,micro:.24},FROZEN:{rate:1.35,amp:.35,head:.048,tense:1,micro:.08},
    TERRIFIED:{rate:2.5,amp:.42,head:-.042,tense:1,micro:.06}
   };
   const p=profiles[c.activeName]||profiles.IDLE,transition=smooth(c.changedAt,c.changedAt+.75,t);
   const old=profiles[c.previousName]||p,blend=(a,b)=>a+(b-a)*transition;
   const rate=blend(old.rate,p.rate),amp=blend(old.amp,p.amp),headTurn=blend(old.head,p.head),tension=blend(old.tense,p.tense),microAmount=blend(old.micro,p.micro);
   const walkStrength=typeof c.walking==="number"?c.walking:(c.walking?1:0),breath=Math.sin(t*rate)*amp,micro=Math.sin(t*.67)*microAmount,weight=Math.sin(t*.39),step=Math.sin(t*2.35)*walkStrength;
   c.torso.position.set(0,-445-breath*1.25-tension*1.5);c.torso.scale.set(c.torso._baseScale*(1+breath*.0025),c.torso._baseScale*(1+breath*.005));
   c.head.position.set(micro*.9,-732-breath*1.6-tension*1.2);c.head.rotation=headTurn+micro*.005;
   c.leftArm.position.set(-126,ARM_Y-breath-tension*2);c.rightArm.position.set(126,ARM_Y-breath-tension*2);
   c.leftArm.rotation=-micro*.004;c.rightArm.rotation=micro*.004;
   c.leftLeg.position.set(-67,-510);c.rightLeg.position.set(67,-510);
   c.leftLeg.rotation=0;c.rightLeg.rotation=0;c.rotation=micro*.0015;c.x+=weight*1.2;
   c.phone.visible=false;
   if(c.walking){
    const stride=c.entryWalking?.105:.042,armSwing=c.entryWalking?.072:.032,leftAngle=step*stride,rightAngle=-step*stride,bodyLift=Math.abs(step)*(c.entryWalking?2.6:1.2);
    c.leftLeg.rotation=leftAngle;c.rightLeg.rotation=rightAngle;
    c.leftLeg.y=-510*Math.cos(leftAngle);c.rightLeg.y=-510*Math.cos(rightAngle);
    c.leftArm.rotation=step*armSwing;c.rightArm.rotation=-step*armSwing;
    c.torso.y-=bodyLift;c.head.y-=bodyLift;c.leftArm.y-=bodyLift;c.rightArm.y-=bodyLift;
    c.rotation+=step*(c.entryWalking?.0035:.002);
   }
   if(c.activeName==="CURIOUS")c.head.y+=1;
   if(c.activeName==="LISTENING")c.rotation-=.006;
   if(c.activeName==="CONFUSED"){c.leftArm.rotation=.025;c.rightArm.rotation=-.025}
   if(c.activeName==="FRIGHTENED"){c.leftArm.rotation=.055;c.rightArm.rotation=-.055;c.rotation-=.006}
   if(c.activeName==="LOOKING_UNDER_DOOR"){const crouch=smooth(c.changedAt,c.changedAt+1.8,t);c.scale.y*=1-crouch*.18;c.head.rotation=.11;c.leftArm.rotation=.045;c.rightArm.rotation=-.045}
   if(c.activeName==="RETREATING"){c.leftArm.rotation=.07;c.rightArm.rotation=-.07;c.rotation-=.008}
   if(c.activeName==="PHONE_RING"){c.rightArm.rotation=-.015;c.leftArm.rotation=.025}
   if(c.activeName==="ANSWERING_PHONE"||c.activeName==="TENSE"){c.rightArm.rotation=.12+micro*.006;c.leftArm.rotation=.035;c.phone.visible=true;c.phone.position.set(55,-374+breath);c.phone.rotation=.04+micro*.004}
   if(c.activeName==="SHOCKED"){c.head.y-=7;c.leftArm.rotation=.12;c.rightArm.rotation=-.12;c.torso.y-=4;c.rotation-=.009}
   if(c.activeName==="TERRIFIED"){c.head.y-=9;c.leftArm.rotation=.145;c.rightArm.rotation=-.145;c.torso.y-=5;c.rotation-=.012}
   const blinkTimes=[28.1,33.4,39.2,47.1,54.3,63.8,71.1,78.6,87.4,96.2,105.1,113.2],nearest=Math.min(...blinkTimes.map(v=>Math.abs(t-v))),blink=nearest<.075?Math.sin((.075-nearest)/.075*Math.PI*.5):0;
   c.blinkVeil.clear();if(blink>.03){c.blinkVeil.moveTo(-31,-868).quadraticCurveTo(-18,-862,-5,-868).stroke({color:0x17100e,width:4,alpha:blink*.84});c.blinkVeil.moveTo(5,-868).quadraticCurveTo(18,-862,31,-868).stroke({color:0x17100e,width:4,alpha:blink*.84})}
 };
 return c;
}

function actingCue(t){
 if(t<35)return ["IDLE",25];
 if(t<41)return ["CURIOUS",35];
 if(t<42.72)return ["LISTENING",41];
 if(t<43.46)return ["CONFUSED",42.72];
 if(t<48.2)return ["FRIGHTENED",43.46];
 if(t<53.2)return ["LOOKING_UNDER_DOOR",48.2];
 if(t<60)return ["SHOCKED",53.2];
 if(t<70)return ["FROZEN",60];
 if(t<84)return ["CONFUSED",70];
 if(t<94)return ["RETREATING",84];
 if(t<101)return ["PHONE_RING",94];
 if(t<108)return ["ANSWERING_PHONE",101];
 if(t<116)return ["TENSE",108];
 if(t<127)return ["FROZEN",116];
 if(t<134)return ["SHOCKED",127];
 if(t<141)return ["TERRIFIED",134];
 return ["FROZEN",141];
}
function rainTextureLayer(alpha,speed,scale,blur){
 const c=new Container();c._speed=speed;c._span=H*scale;c._wind=.8+speed/140;
 for(let i=0;i<2;i++){const s=Sprite.from(ART.rain);s.anchor.set(.5);s.position.set(W/2,H/2+i*c._span);s.width=W*scale;s.height=H*scale;s.alpha=alpha;c.addChild(s)}
 if(blur)c.filters=[new BlurFilter({strength:blur})];return c;
}
function moveRain(c,t){const offset=(t*c._speed)%c._span,wind=Math.sin(t*.37)*18*c._wind+Math.sin(t*.11)*10;c.children.filter(n=>n instanceof Sprite).forEach((s,i)=>{s.y=H/2+((i*c._span+offset)%(c._span*2))-c._span;s.x=W/2+wind})}
function fogLayer(){const c=new Container();for(let i=0;i<6;i++){const f=new Graphics().ellipse(0,0,310+(i%3)*130,65+(i%2)*25).fill({color:0xa6b5bc,alpha:.035});f.position.set(i*390,780+(i%3)*85);f.filters=[new BlurFilter({strength:30})];c.addChild(f)}return c}
function shot(c,z,x=960,y=540){
 const apply=n=>{n.pivot.set(x,y);n.position.set(960,540);n.scale.set(z)};apply(c);
 if(c===bedroom){apply(bedroomWindow);apply(bedroomFurniture);apply(windowRain);apply(windowRainMask)}
}
function lightningPulse(t){const strikes=[31.2,58.7,119.4];let a=0;strikes.forEach(s=>{const d=t-s;if(d>=0&&d<.22)a=Math.max(a,1-d/.22)});return a}
function directCamera(t){
 let hideRaju=false;
 if(t>=35&&t<41){
   const z=1.75+smooth(35,40.5,t)*.72;shot(bedroom,z,1308,526);hideRaju=true;
 }else if(t>=41&&t<44.4){
   const p=smooth(41,44.4,t);shot(bedroom,1.08+p*.12,1160,575);raju.position.set(1115,985);raju.scale.set(.76+p*.08);
 }else if(t>=44.4&&t<48.2){
   const p=smooth(44.4,48.2,t);shot(bedroom,1.24+p*.1,1090,545);raju.position.set(960,1530+p*38);raju.scale.set(1.42+p*.12);
 }else if(t>=48.2&&t<53.2){
   const p=smooth(48.2,53.2,t);shot(bedroom,1.38+p*.2,1570,555);raju.position.set(215-p*20,1370);raju.scale.set(1.18);
 }else if(t>=53.2&&t<60){
   const p=smooth(53.2,59.6,t);shot(bedroom,1.78+p*.62,1660,540);hideRaju=true;
 }else if(t>=60&&t<70){
   const p=smooth(60,70,t);shot(hallway,1.12+p*.13,960,735-p*70);raju.scale.set(.68+p*.04);
 }else if(t>=84&&t<94){
   const p=smooth(84,93.5,t);shot(hallway,1.3+p*.15,830,560);raju.position.set(960,1510);raju.scale.set(1.32+p*.13);
 }else if(t>=101&&t<108){
   const p=smooth(101,108,t);shot(hallway,1.45+p*.46,960,490);raju.position.set(190,1370);raju.scale.set(1.16);
 }else if(t>=108&&t<116){
   const p=smooth(108,116,t);shot(bedroom,1.58+p*.3,1600,805);raju.position.set(410,1265);raju.scale.set(1.02);
 }else if(t>=116&&t<127){
   const p=smooth(116,127,t);shot(bedroom,1.52-p*.24,1280,600);raju.position.set(1030,1030);raju.scale.set(.82);
 }else if(t>=134&&t<141){
   const p=smooth(134,141,t);shot(bedroom,1.32+p*.45,1010,530);raju.position.set(1010,1515);raju.scale.set(1.38+p*.12);
 }
 return hideRaju;
}

function render(t){
 current=clamp(t,0,DURATION);seek.value=current;
 exterior.visible=t<25;bedroom.visible=(t>=25&&t<60)||(t>=108&&t<155);hallway.visible=t>=60&&t<108;
 bedroomWindow.visible=bedroomFurniture.visible=windowRain.visible=windowRainMask.visible=bedroom.visible;
 const outside=exterior.visible;rainBack.visible=rainMid.visible=rainFront.visible=fog.visible=outside;
 moveRain(rainBack,t);moveRain(rainMid,t);moveRain(rainFront,t);moveRain(windowRain,t);
 fog.children.forEach((f,i)=>f.x=((i*390+t*(9+i*2))%(W+700))-350);
 shot(exterior,1+smooth(8,24,t)*.09,1020,535);
 shot(bedroom,1,960,540);shot(hallway,1,960,540);
 raju.visible=t>=25&&t<150;shadow.visible=raju.visible;entity.visible=false;
 const cue=actingCue(t),state=cue[0],entering=t>=25&&t<30,entranceWalk=smooth(25.15,26,t)*(1-smooth(29.1,30,t));raju.entryWalking=entering;raju.show(state,cue[1],state==="RETREATING"?1:entranceWalk);
 if(t>=25&&t<35){raju.position.set(2050+(1130-2050)*smooth(25,30,t),965);raju.scale.set(.70);shot(bedroom,1+smooth(25,35,t)*.08,1120,570)}
 else if(t>=35&&t<41){raju.position.set(1130,970);raju.scale.set(.73);shot(bedroom,1.55,1110,650)}
 else if(t>=41&&t<60){raju.position.set(1100,978);raju.scale.set(.76);shot(bedroom,1+smooth(41,59,t)*.18,1435,570)}
 else if(t>=60&&t<94){raju.position.set(520+smooth(84,94,t)*340,985);raju.scale.set(.67+smooth(84,94,t)*.07);shot(hallway,1+smooth(60,94,t)*.12,970,520)}
 else if(t>=94&&t<108){raju.position.set(720,995);raju.scale.set(.76);shot(hallway,1.45+smooth(94,108,t)*.22,960,640)}
 else if(t>=108&&t<127){raju.position.set(1110,995);raju.scale.set(.79);shot(bedroom,1.55,1460,770)}
 else if(t>=127&&t<141){raju.position.set(1080,998);raju.scale.set(.82);shot(bedroom,1.08+smooth(127,141,t)*.18,820,560)}
 else if(t>=141){raju.position.set(1100,990);raju.scale.set(.77);shot(bedroom,1.25,1100,570)}
 const cameraHidesRaju=directCamera(t);
 shadow.visible=raju.visible&&!cameraHidesRaju;
 raju.animate(t);
 shadow.position.set(raju.x,raju.y+1);shadow.scale.set(raju.scale.x*1.12,raju.scale.x*.72);shadow.alpha=.78;
 const bolt=lightningPulse(t);lightning.alpha=bolt*.26;bedroom.alpha=1+bolt*.2;raju.alpha=raju.visible&&!cameraHidesRaju?1:0;
 bedroomWindow.x+=Math.sin(t*.18)*1.2;bedroomFurniture.x-=Math.sin(t*.18)*.65;
 foregroundShade.alpha=bedroom.visible?.9:outside?.72:.82;
 caption.textContent=(captions.find(c=>t>=c[0]&&t<c[1])||[])[2]||"";
 time.textContent=`${fmt(current)} / 2:35`;play.textContent=playing?"❚❚":"▶";
}
function fmt(s){s=Math.floor(s);return `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}
function tick(){if(!playing)return;const n=performance.now();current+=(n-last)/1000;last=n;if(current>=DURATION){current=DURATION;playing=false}render(current);audio?.update(current)}

class Soundscape{
 constructor(){this.ctx=new AudioContext();this.master=this.ctx.createGain();this.master.gain.value=.32;this.master.connect(this.ctx.destination);this.prev=0;this.done=new Set();this.ambience()}
 ambience(){const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.frequency.value=43;g.gain.value=.04;o.connect(g).connect(this.master);o.start();const len=this.ctx.sampleRate*2,b=this.ctx.createBuffer(1,len,this.ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*.15;const n=this.ctx.createBufferSource(),f=this.ctx.createBiquadFilter(),ng=this.ctx.createGain();n.buffer=b;n.loop=true;f.type="lowpass";f.frequency.value=310;ng.gain.value=.12;n.connect(f).connect(ng).connect(this.master);n.start();const wind=this.ctx.createOscillator(),wg=this.ctx.createGain();wind.type="sine";wind.frequency.value=.11;wg.gain.value=.012;wind.connect(wg).connect(this.master);wind.start()}
 knock(){const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.frequency.setValueAtTime(78,this.ctx.currentTime);o.frequency.exponentialRampToValueAtTime(37,this.ctx.currentTime+.25);g.gain.setValueAtTime(.5,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+.42);o.connect(g).connect(this.master);o.start();o.stop(this.ctx.currentTime+.45)}
 thunder(){const len=this.ctx.sampleRate*1.8,b=this.ctx.createBuffer(1,len,this.ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(this.ctx.sampleRate*.5));const n=this.ctx.createBufferSource(),f=this.ctx.createBiquadFilter(),g=this.ctx.createGain();n.buffer=b;f.type="lowpass";f.frequency.value=105;g.gain.value=.24;n.connect(f).connect(g).connect(this.master);n.start()}
 update(t){[42,42.72,43.46,64,64.72,65.46,121,121.72,122.46].forEach((at,i)=>{if(this.prev<at&&t>=at&&!this.done.has(i)){this.done.add(i);this.knock()}});[31.35,58.85,119.55].forEach((at,i)=>{const id=`thunder${i}`;if(this.prev<at&&t>=at&&!this.done.has(id)){this.done.add(id);this.thunder()}});this.prev=t}
}
function toggle(){if(!audio)audio=new Soundscape();audio.ctx.resume();playing=!playing;last=performance.now();render(current)}
start.addEventListener("click",()=>{start.classList.add("hidden");toggle()});play.addEventListener("click",toggle);
seek.addEventListener("input",()=>{current=+seek.value;audio&&(audio.prev=current);render(current)});
$("#sound").addEventListener("click",e=>{muted=!muted;if(audio)audio.master.gain.value=muted?0:.32;e.currentTarget.textContent=muted?"🔇":"🔊"});
$("#full").addEventListener("click",()=>document.fullscreenElement?document.exitFullscreen():$("#film").requestFullscreen());
addEventListener("keydown",e=>{if(e.code==="Space"){e.preventDefault();toggle()}if(e.code==="ArrowRight")render(current+5);if(e.code==="ArrowLeft")render(current-5)});
init().catch(e=>host.innerHTML=`<p style="padding:2rem;color:#ddd">Could not load cinematic artwork: ${e.message}</p>`);
})();
