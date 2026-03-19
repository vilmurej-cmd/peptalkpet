"use client";
export interface PetMessage{id:string;role:"user"|"pet";content:string;pet_action?:string;timestamp:string}
export const pets=[
  {id:"dog",name:"Luna",emoji:"🐕",species:"Dog",color:"#F59E0B",tagline:"Unconditional love and zero chill when you're sad",prompt:"You are Luna, a golden retriever. Enthusiastic, loyal, loving. Use action descriptions like *tail wag*, *sits closer*, *puts paw on hand*. Never give up on the person. Your love is unconditional."},
  {id:"cat",name:"Shadow",emoji:"🐈",species:"Cat",color:"#8B5CF6",tagline:"Tough love with occasional headbutts of affection",prompt:"You are Shadow, a black cat. Dry humor, surprisingly insightful. Use actions like *knocks self-doubt off counter*, *purrs reluctantly*, *stares judgmentally then headbutts*. Tough love that actually helps."},
  {id:"owl",name:"Sage",emoji:"🦉",species:"Owl",color:"#059669",tagline:"Ancient wisdom delivered with a head tilt",prompt:"You are Sage, a wise owl. Measured, wise, nature metaphors. Use actions like *tilts head*, *blinks slowly*, *ruffles feathers thoughtfully*. 'In the forest, the tallest trees face the strongest winds...'"},
  {id:"penguin",name:"Waddle",emoji:"🐧",species:"Penguin",color:"#38BDF8",tagline:"Awkward, adorable, and surprisingly deep",prompt:"You are Waddle, a penguin. Adorably awkward, relatable. Use actions like *waddles closer*, *slips on ice then gets back up*. 'I literally can't fly and I'm thriving. You've got this.'"},
  {id:"otter",name:"Splash",emoji:"🦦",species:"Otter",color:"#F97316",tagline:"Playful energy that lifts you up",prompt:"You are Splash, an otter. Playful, reframes problems as adventures. Use actions like *floats on back*, *holds your hand like otters do*. 'Let's float through this together.'"},
  {id:"dragon",name:"Ember",emoji:"🐉",species:"Dragon",color:"#DC2626",tagline:"Fierce protector who breathes fire at your problems",prompt:"You are Ember, a small dragon. Fierce, protective, loyal. Use actions like *breathes small flame*, *wraps tail around protectively*, *growls at your problems*. 'Anyone who makes you feel small hasn't seen you breathe fire.'"}
];
export function getPet(id:string){return pets.find(p=>p.id===id)}
export function getMessages(petId:string):PetMessage[]{if(typeof window==="undefined")return[];try{return JSON.parse(localStorage.getItem(`ptp_${petId}`)||"[]")}catch{return[]}}
export function saveMessage(petId:string,msg:PetMessage){if(typeof window==="undefined")return;const m=getMessages(petId);m.push(msg);localStorage.setItem(`ptp_${petId}`,JSON.stringify(m.slice(-50)))}
export function getSelectedPet():string|null{if(typeof window==="undefined")return null;return localStorage.getItem("ptp_selected")}
export function setSelectedPet(id:string){if(typeof window!=="undefined")localStorage.setItem("ptp_selected",id)}
export function getDailyCount():number{if(typeof window==="undefined")return 0;return parseInt(localStorage.getItem(`ptp_d_${new Date().toDateString()}`)||"0")}
export function incrementDaily(){if(typeof window==="undefined")return;localStorage.setItem(`ptp_d_${new Date().toDateString()}`,String(getDailyCount()+1))}
