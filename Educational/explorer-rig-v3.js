(()=>{"use strict";
const{Application,Assets,Container,Sprite}=PIXI,BASE="assets/explorer-rig-v3/";
const bounds={
 torso:[336,395,356,410],neck_connector:[467,360,90,76],upper_arm_left:[319,555,81,199],forearm_hand_left:[295,742,79,256],upper_arm_right:[624,555,83,199],forearm_hand_right:[653,742,80,255],upper_leg_left:[353,765,157,280],lower_leg_left:[336,1033,142,347],foot_left:[257,1327,202,178],upper_leg_right:[505,765,155,280],lower_leg_right:[551,1033,149,347],foot_right:[584,1330,186,178]
};
const bodyFiles=Object.keys(bounds),headFiles=["head_curious","head_happy","head_surprised","head_speech_a"],files=[...bodyFiles,...headFiles];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=v=>v*v*(3-2*v);
class ExplorerRigV3 extends Container{
 constructor(){super();this.parts={};this.expression="neutral";this.speechUntil=0;this.speechStart=0;this.gestureUntil=0;this.gestureStart=0;this.walkUntil=0;this.walkStart=0;this._build()}
 _part(name,pivot){const [x,y,w,h]=bounds[name],s=Sprite.from(BASE+name+".png?v=13");s.anchor.set((pivot[0]-x)/w,(pivot[1]-y)/h);s.position.set(...pivot);this.parts[name]=s;return s}
 _chain(upper,shoulder,lower,elbow,end,wrist){const p=this.parts,root=new Container(),joint=new Container(),tip=new Container();root.position.set(...shoulder);joint.position.set(elbow[0]-shoulder[0],elbow[1]-shoulder[1]);tip.position.set(wrist[0]-elbow[0],wrist[1]-elbow[1]);const a=this._part(upper,shoulder),b=this._part(lower,elbow),c=this._part(end,wrist);a.position.set(0);b.position.set(0);c.position.set(0);tip.addChild(c);joint.addChild(b,tip);root.addChild(a,joint);p.body.addChild(root);return{root,joint,tip}}
 _arm(upper,shoulder,forearm,elbow){const p=this.parts,root=new Container(),joint=new Container();root.position.set(...shoulder);joint.position.set(elbow[0]-shoulder[0],elbow[1]-shoulder[1]);const a=this._part(upper,shoulder),b=this._part(forearm,elbow);a.position.set(0);b.position.set(0);joint.addChild(b);root.addChild(a,joint);p.body.addChild(root);return{root,joint}}
 _build(){const p=this.parts;p.body=new Container();this.addChild(p.body);
  p.leftLeg=this._chain("upper_leg_left",[438,795],"lower_leg_left",[425,1030],"foot_left",[410,1365]);p.rightLeg=this._chain("upper_leg_right",[585,795],"lower_leg_right",[595,1030],"foot_right",[615,1365]);
  p.leftArm=this._arm("upper_arm_left",[357,585],"forearm_hand_left",[335,748]);p.rightArm=this._arm("upper_arm_right",[667,585],"forearm_hand_right",[695,748]);
  p.torso=this._part("torso",[512,430]);p.neck=this._part("neck_connector",[512,398]);p.body.addChild(p.neck);p.heads={};
  for(const name of headFiles){const h=Sprite.from(BASE+name+".png?v=13");h.anchor.set(.5,1);h.position.set(493,500);h.width=410;h.height=500;h.visible=false;p.heads[name]=h;p.body.addChild(h)}
  p.body.addChild(p.torso);p.heads.head_curious.visible=true;
 }
 setExpression(v="neutral"){this.expression=v;return this}
 speak(seconds=2.4){this.speechStart=performance.now()/1000;this.speechUntil=this.speechStart+seconds;return this}
 gesture(seconds=1.8){this.gestureStart=performance.now()/1000;this.gestureUntil=this.gestureStart+seconds;return this}
 walk(seconds=2.8){this.walkStart=performance.now()/1000;this.walkUntil=this.walkStart+seconds;return this}
 update(t){const p=this.parts,speaking=t<this.speechUntil,walking=t<this.walkUntil,gesturing=t<this.gestureUntil;
  const desired=speaking&&Math.sin((t-this.speechStart)*15)>-.1?"head_speech_a":this.expression==="happy"?"head_happy":this.expression==="surprised"?"head_surprised":"head_curious";
  for(const [name,h] of Object.entries(p.heads))h.visible=name===desired;
  const head=p.heads[desired],breath=Math.sin(t*Math.PI/1.8);p.torso.scale.set(1+breath*.002,1+breath*.004);head.y=500-breath*.45;head.rotation=this.expression==="curious"?.018:0;
  const wi=walking?smooth(clamp((t-this.walkStart)/.35)):0,wo=walking?smooth(clamp((this.walkUntil-t)/.4)):0,w=wi*wo,step=Math.sin((t-this.walkStart)*4.5)*w;
  p.leftLeg.root.rotation=step*.022;p.rightLeg.root.rotation=-step*.022;p.leftLeg.joint.rotation=Math.max(0,-step)*.035;p.rightLeg.joint.rotation=Math.max(0,step)*.035;p.leftLeg.tip.rotation=-p.leftLeg.root.rotation-p.leftLeg.joint.rotation*.45;p.rightLeg.tip.rotation=-p.rightLeg.root.rotation-p.rightLeg.joint.rotation*.45;
  p.leftArm.root.rotation=-step*.018;p.rightArm.root.rotation=step*.018;p.body.y=walking?-Math.abs(step)*.35:0;
  p.rightArm.joint.rotation=0;if(gesturing){const u=clamp((t-this.gestureStart)/(this.gestureUntil-this.gestureStart)),k=Math.sin(u*Math.PI);p.rightArm.root.rotation=-.13*k;p.rightArm.joint.rotation=-.18*k}
 }
}
window.ExplorerRigV3=ExplorerRigV3;
async function start(){const host=document.querySelector("#stage");if(!host)return;await Assets.load(files.map(n=>BASE+n+".png?v=13"));const app=new Application();await app.init({width:900,height:562,backgroundAlpha:0,antialias:true,resolution:Math.min(devicePixelRatio,2)});host.replaceChildren(app.canvas);const c=new ExplorerRigV3();c.scale.set(.345);c.position.set(273,15);app.stage.addChild(c);app.ticker.add(()=>c.update(performance.now()/1000));document.querySelectorAll("[data-expression]").forEach(b=>b.onclick=()=>c.setExpression(b.dataset.expression));document.querySelector("#speak").onclick=()=>c.speak();document.querySelector("#gesture").onclick=()=>c.gesture();document.querySelector("#walk").onclick=()=>c.walk()}start().catch(e=>document.querySelector("#stage").textContent=e.message);
})();
