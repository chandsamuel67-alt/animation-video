(()=>{"use strict";
const{Application,Assets,Container,Sprite}=PIXI,BASE="assets/explorer-rig-v2/";
const files=["hair_back","hair_lock_left","hair_lock_center","hair_lock_right","face","eyes","mouth","torso","upper_arm_left","lower_arm_left","hand_left","upper_arm_right","lower_arm_right","hand_right","upper_leg_left","lower_leg_left","foot_left","upper_leg_right","lower_leg_right","foot_right"];
class ExplorerRigV2 extends Container{
 constructor(){super();this.parts={};this.expression="neutral";this.speechUntil=0;this.speechStart=0;this.gestureUntil=0;this.gestureStart=0;this.walkUntil=0;this.walkStart=0;this.gaze={x:0,y:0};this._build()}
 _part(name,x,y){const s=Sprite.from(BASE+name+".png?v=7");s.anchor.set(x/1024,y/1536);s.position.set(x,y);this.parts[name]=s;return s}
 _build(){const p=this.parts;p.body=new Container();this.addChild(p.body);
  const chain=(upper,upperPivot,lower,lowerPivot,end,endPivot)=>{const root=new Container(),joint=new Container(),tip=new Container(),a=this._part(upper,...upperPivot),b=this._part(lower,...lowerPivot),c=this._part(end,...endPivot);root.position.set(...upperPivot);joint.position.set(lowerPivot[0]-upperPivot[0],lowerPivot[1]-upperPivot[1]);tip.position.set(endPivot[0]-lowerPivot[0],endPivot[1]-lowerPivot[1]);a.position.set(0);b.position.set(0);c.position.set(0);tip.addChild(c);joint.addChild(b,tip);root.addChild(a,joint);p.body.addChild(root);return{root,joint,tip}};
  p.body.addChild(this._part("hair_back",512,215));
  p.leftLeg=chain("upper_leg_left",[438,795],"lower_leg_left",[425,1030],"foot_left",[410,1365]);p.rightLeg=chain("upper_leg_right",[585,795],"lower_leg_right",[595,1030],"foot_right",[615,1365]);
  p.leftArm=chain("upper_arm_left",[357,585],"lower_arm_left",[335,748],"hand_left",[325,905]);p.rightArm=chain("upper_arm_right",[667,585],"lower_arm_right",[695,748],"hand_right",[700,905]);
  p.body.addChild(this._part("torso",512,430),this._part("face",512,310),this._part("hair_lock_left",405,175),this._part("hair_lock_center",505,165),this._part("hair_lock_right",605,175),this._part("eyes",512,232),this._part("mouth",512,322));
 }
 setExpression(v="neutral"){this.expression=v;return this}speak(s=2.4){this.speechStart=performance.now()/1000;this.speechUntil=this.speechStart+s;return this}gesture(s=1.8){this.gestureStart=performance.now()/1000;this.gestureUntil=this.gestureStart+s;return this}walk(s=2.8){this.walkStart=performance.now()/1000;this.walkUntil=this.walkStart+s;return this}lookAt(x=0,y=0){this.gaze.x=Math.max(-1,Math.min(1,x));this.gaze.y=Math.max(-1,Math.min(1,y));return this}
 update(t){
  const p=this.parts,speaking=t<this.speechUntil,walking=t<this.walkUntil,gesturing=t<this.gestureUntil,breath=Math.sin(t*1.7);
  const walkIn=walking?Math.min(1,(t-this.walkStart)/.35):0,walkOut=walking?Math.min(1,(this.walkUntil-t)/.4):0,walkWeight=Math.max(0,Math.min(walkIn,walkOut)),step=Math.sin((t-this.walkStart)*4.6)*walkWeight;
  const expressions={neutral:{tilt:0,eye:1,mouth:1,lift:0},happy:{tilt:-.008,eye:.975,mouth:1.035,lift:-2},curious:{tilt:.016,eye:1.015,mouth:.985,lift:-1},surprised:{tilt:-.012,eye:1.04,mouth:1.055,lift:-3}},e=expressions[this.expression]||expressions.neutral;
  p.torso.scale.set(1+breath*.0025,1+breath*.005);p.face.y=310-breath*.8+e.lift;p.eyes.y=232-breath*.8+e.lift+this.gaze.y*1.2;p.mouth.y=322-breath*.8+e.lift;p.eyes.x=512+this.gaze.x*1.7;
  [p.face,p.eyes,p.mouth,p.hair_lock_left,p.hair_lock_center,p.hair_lock_right].forEach(n=>n.rotation=e.tilt);p.eyes.scale.set(e.eye);p.mouth.scale.set(e.mouth,speaking?e.mouth*(.96+.055*Math.abs(Math.sin(t*7.4))):e.mouth);
  p.leftLeg.root.rotation=step*.026;p.rightLeg.root.rotation=-step*.026;p.leftLeg.joint.rotation=Math.max(0,-step)*.035;p.rightLeg.joint.rotation=Math.max(0,step)*.035;p.leftLeg.tip.rotation=-p.leftLeg.joint.rotation*.28;p.rightLeg.tip.rotation=-p.rightLeg.joint.rotation*.28;p.leftArm.root.rotation=-step*.02;p.rightArm.root.rotation=step*.02;p.body.y=walking?-Math.abs(step)*.55:0;
  p.rightArm.joint.rotation=0;p.rightArm.tip.rotation=0;if(gesturing){const duration=this.gestureUntil-this.gestureStart,u=Math.max(0,Math.min(1,(t-this.gestureStart)/duration)),k=Math.sin(u*Math.PI);p.rightArm.root.rotation=-.16*k;p.rightArm.joint.rotation=-.24*k;p.rightArm.tip.rotation=.06*k}
  [p.hair_lock_left,p.hair_lock_center,p.hair_lock_right].forEach((h,i)=>h.rotation=e.tilt+Math.sin(t*1.25+i*.8)*.004+(walking?step*.003:0));
 }
}
window.ExplorerRigV2=ExplorerRigV2;
async function start(){const host=document.querySelector("#stage");if(!host)return;await Assets.load(files.map(n=>BASE+n+".png?v=7"));const app=new Application();await app.init({width:900,height:562,backgroundAlpha:0,antialias:true,resolution:Math.min(devicePixelRatio,2)});host.replaceChildren(app.canvas);const c=new ExplorerRigV2();c.scale.set(.345);c.position.set(273,15);app.stage.addChild(c);app.ticker.add(()=>c.update(performance.now()/1000));document.querySelectorAll("[data-expression]").forEach(b=>b.onclick=()=>c.setExpression(b.dataset.expression));document.querySelector("#speak").onclick=()=>c.speak();document.querySelector("#gesture").onclick=()=>c.gesture();document.querySelector("#walk").onclick=()=>c.walk();addEventListener("pointermove",e=>{const r=host.getBoundingClientRect();c.lookAt((e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1)})}start().catch(e=>document.querySelector("#stage").textContent=e.message);
})();
