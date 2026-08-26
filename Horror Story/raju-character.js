/* Reusable procedural character rig for PixiJS 8. */
(() => {
  "use strict";
  const { Container, Graphics } = PIXI;
  const G = () => new Graphics();

  class RajuCharacter extends Container {
    constructor() {
      super();
      this.pose = "idle";
      this.walking = false;
      this.phoneHeld = false;
      this.blinkUntil = 0;
      this._build();
      this.pivot.set(0, 50);
    }

    _build() {
      this.shadow = G().ellipse(0, 425, 108, 22).fill({ color: 0x020304, alpha: .58 });
      this.rig = new Container();
      this.leftLeg = this._leg(-45); this.rightLeg = this._leg(45);
      this.torso = new Container();
      this.hood = G().ellipse(0, -80, 108, 73).fill(0x101216).stroke({ color: 0x08090b, width: 7 });
      this.neck = G().roundRect(-35, -130, 70, 82, 25).fill(0x865034);
      this.body = G().roundRect(-128, -76, 256, 292, 65).fill(0x191b20).stroke({ color: 0x08090b, width: 8 })
        .roundRect(-84, 103, 168, 88, 30).stroke({ color: 0x343840, width: 4 })
        .moveTo(-84,108).lineTo(-57,139).moveTo(84,108).lineTo(57,139).stroke({ color: 0x343840, width: 3 })
        .moveTo(-39,-52).lineTo(-43,40).moveTo(39,-52).lineTo(43,40).stroke({ color: 0x686b72, width: 4 });
      this.leftArm = this._arm(-1); this.rightArm = this._arm(1);
      this.headRig = new Container();
      this.head = G().ellipse(0,-198,91,121).fill(0xa86844).stroke({ color:0x150f0d,width:7 })
        .ellipse(-91,-196,17,29).fill(0x985a3a).ellipse(91,-196,17,29).fill(0x985a3a)
        .ellipse(-46,-166,25,12).fill({ color:0x65392c,alpha:.23 }).ellipse(46,-166,25,12).fill({ color:0x65392c,alpha:.23 });
      this.eyes = G().ellipse(-38,-210,23,18).fill(0xe6dfd2).ellipse(38,-210,23,18).fill(0xe6dfd2);
      this.pupils = G().circle(-37,-209,9).fill(0x2b1b16).circle(37,-209,9).fill(0x2b1b16)
        .circle(-34,-212,2.5).fill(0xffffff).circle(40,-212,2.5).fill(0xffffff);
      this.features = G().moveTo(-64,-246).quadraticCurveTo(-39,-263,-13,-246).stroke({color:0x17100e,width:8})
        .moveTo(13,-246).quadraticCurveTo(39,-263,64,-246).stroke({color:0x17100e,width:8})
        .moveTo(0,-203).bezierCurveTo(-5,-183,-8,-166,5,-162).quadraticCurveTo(13,-160,18,-166).stroke({color:0x77432f,width:4});
      this.mouth = G().moveTo(-25,-133).quadraticCurveTo(0,-146,25,-133).stroke({color:0x4c2823,width:5});
      this.hair = G().poly([-91,-261,-73,-308,-50,-290,-32,-324,-9,-296,14,-329,29,-295,61,-312,59,-280,91,-272,70,-231,47,-259,23,-239,-3,-267,-28,-239,-54,-265,-76,-231]).fill(0x0e1013).stroke({color:0x07080a,width:7})
        .moveTo(-62,-282).quadraticCurveTo(-20,-304,18,-289).moveTo(22,-293).quadraticCurveTo(52,-301,71,-278).stroke({color:0x292b30,width:3});
      this.phone = G().roundRect(-18,-42,36,78,7).fill(0x090b0e).stroke({color:0x626a72,width:3}).rect(-12,-34,24,53).fill(0x294257);
      this.phone.visible = false;
      this.headRig.addChild(this.head,this.eyes,this.pupils,this.features,this.mouth,this.hair);
      this.torso.addChild(this.hood,this.neck,this.body,this.leftArm,this.rightArm,this.headRig);
      this.rig.addChild(this.leftLeg,this.rightLeg,this.torso,this.phone);
      this.addChild(this.shadow,this.rig);
    }

    _leg(x) {
      const c=new Container(); c.position.set(x,180);
      c.addChild(G().roundRect(-34,0,68,235,25).fill(0x202228).stroke({color:0x0a0b0e,width:7})
        .moveTo(-26,46).quadraticCurveTo(0,56,27,45).stroke({color:0x36383e,width:3}),
      G().ellipse(0,239,52,23).fill(0x332720).stroke({color:0x090a0b,width:6}).moveTo(-39,230).quadraticCurveTo(0,207,39,230).stroke({color:0x131416,width:10}));
      return c;
    }

    _arm(side) {
      const c=new Container(); c.position.set(side*110,-15); c.rotation=side*-.08;
      c.addChild(G().roundRect(-31,0,62,225,28).fill(0x191b20).stroke({color:0x08090b,width:7}),
        G().roundRect(-25,205,50,53,18).fill(0xa86844).stroke({color:0x150f0d,width:5}));
      return c;
    }

    _pose(name){this.pose=name;return this}
    idle(){this.walking=false;return this._pose("idle")}
    blink(){this.blinkUntil=performance.now()+140;return this}
    breathe(){return this._pose("breathe")}
    walk(){this.walking=true;return this._pose("walk")}
    stop(){this.walking=false;return this._pose("idle")}
    lookAtDoor(){return this._pose("lookAtDoor")}
    lookDown(){return this._pose("lookDown")}
    kneel(){return this._pose("kneel")}
    stand(){return this._pose("stand")}
    holdPhone(){this.phoneHeld=true;return this._pose("holdPhone")}
    answerPhone(){this.phoneHeld=true;return this._pose("answerPhone")}
    lookBehind(){return this._pose("lookBehind")}
    scared(){return this._pose("scared")}
    shocked(){return this._pose("shocked")}
    freeze(){this.walking=false;return this._pose("freeze")}

    update(t=performance.now()/1000) {
      const step=this.walking?Math.sin(t*8):0, breath=Math.sin(t*2.1);
      this.rig.position.set(0,breath*2); this.rig.rotation=0; this.torso.scale.y=1+breath*.006;
      this.leftLeg.rotation=step*.19; this.rightLeg.rotation=-step*.19;
      this.leftArm.rotation=-.08-step*.14; this.rightArm.rotation=.08+step*.14;
      this.headRig.position.set(0,0); this.headRig.rotation=0; this.pupils.position.set(0,0);
      this.eyes.scale.y=this.pupils.scale.y=performance.now()<this.blinkUntil?.08:1;
      this.phone.visible=this.phoneHeld;
      if(Math.floor(t*.43)%17===0&&performance.now()>this.blinkUntil)this.blink();
      if(this.pose==="lookAtDoor"){this.headRig.rotation=.12;this.pupils.x=5}
      if(this.pose==="lookDown"){this.headRig.rotation=.1;this.headRig.y=9;this.pupils.y=5}
      if(this.pose==="lookBehind"){this.headRig.x=-16;this.headRig.rotation=-.2;this.pupils.x=-6}
      if(this.pose==="kneel"){this.rig.y+=120;this.leftLeg.rotation=-.65;this.rightLeg.rotation=.42}
      if(this.pose==="holdPhone"){this.rightArm.rotation=1.72;this.phone.position.set(68,76)}
      if(this.pose==="answerPhone"){this.rightArm.rotation=2.55;this.phone.position.set(72,-176);this.phone.rotation=-.12}
      if(this.pose==="scared"||this.pose==="shocked"){
        this.eyes.scale.y=this.pupils.scale.y=this.pose==="shocked"?1.3:1.18;
        this.leftArm.rotation=-.55;this.rightArm.rotation=.55;this.rig.x=Math.sin(t*28)*(this.pose==="scared"?2:.7);
      }
      return this;
    }
  }
  window.RajuCharacter=RajuCharacter;
})();
