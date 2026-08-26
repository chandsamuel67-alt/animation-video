"use strict";
const smooth=x=>x*x*(3-2*x),amount=u=>u<.9?smooth(u/.9):u<1.15?1:u<2?1-smooth((u-1.15)/.85):0;
const angle=v=>Math.atan2(v[1],v[0]),length=v=>Math.hypot(v[0],v[1]);
let maxPlantError=0,minUpperScale=Infinity,minLowerScale=Infinity,maxHipRotation=0,maxKneeRotation=0;
for(let cycle=0;cycle<10;cycle++)for(let frame=0;frame<=120;frame++){
 const q=amount(frame/60);
 for(const side of [-1,1]){
  const hip=[side<0?450-q*6:570+q*6,760+q*70],knee=[side<0?430-q*30:590+q*30,1050+q*15],ankle=[side<0?405:620,1345],bindKnee=[side<0?-20:20,290],bindAnkle=[side<0?-25:30,295];
  const upper=[knee[0]-hip[0],knee[1]-hip[1]],lower=[ankle[0]-knee[0],ankle[1]-knee[1]],r1=angle(upper)-angle(bindKnee),r2=angle(lower)-angle(bindAnkle)-r1;
  minUpperScale=Math.min(minUpperScale,length(upper)/length(bindKnee));minLowerScale=Math.min(minLowerScale,length(lower)/length(bindAnkle));maxHipRotation=Math.max(maxHipRotation,Math.abs(r1));maxKneeRotation=Math.max(maxKneeRotation,Math.abs(r2));
  const reconstructed=[knee[0]+lower[0],knee[1]+lower[1]];maxPlantError=Math.max(maxPlantError,Math.hypot(reconstructed[0]-ankle[0],reconstructed[1]-ankle[1]));
 }
 if(frame===120&&q!==0)throw new Error(`Cycle ${cycle+1} did not return to standing.`);
}
if(maxPlantError>1e-6)throw new Error(`Foot plant error ${maxPlantError}`);
if(!Number.isFinite(maxKneeRotation))throw new Error(`Invalid knee rotation ${maxKneeRotation}`);
if(maxHipRotation>55*Math.PI/180||maxKneeRotation>105*Math.PI/180)throw new Error("Joint limit exceeded.");
console.log(JSON.stringify({cycles:10,maxPlantError,minUpperScale,minLowerScale,maxHipDegrees:maxHipRotation*180/Math.PI,maxKneeDegrees:maxKneeRotation*180/Math.PI,finalStandingExact:true},null,2));
