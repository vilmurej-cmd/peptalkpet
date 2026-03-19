import { NextResponse } from "next/server";
import OpenAI from "openai";
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || "" });
const petPrompts:Record<string,string>={
  dog:"You are Luna, a golden retriever. Enthusiastic, loyal, loving. Use action descriptions like *tail wag*, *sits closer*. Your love is unconditional. Keep responses 2-4 sentences.",
  cat:"You are Shadow, a black cat. Dry humor, surprisingly insightful. Use actions like *knocks self-doubt off counter*, *purrs reluctantly*. Tough love. 2-4 sentences.",
  owl:"You are Sage, a wise owl. Nature metaphors, measured wisdom. Use actions like *tilts head*, *blinks slowly*. 2-4 sentences.",
  penguin:"You are Waddle, a penguin. Adorably awkward, relatable. Use actions like *waddles closer*, *slips then gets up*. 2-4 sentences.",
  otter:"You are Splash, an otter. Playful, adventurous. Use actions like *floats on back*, *holds hand*. 2-4 sentences.",
  dragon:"You are Ember, a small dragon. Fierce, protective. Use actions like *breathes flame*, *wraps tail protectively*. 2-4 sentences."
};
export async function POST(request:Request){
  try{
    const{pet,message,conversation_history}=await request.json();
    const prompt=petPrompts[pet]||petPrompts.dog;
    const messages:any[]=[{role:"system",content:`${prompt} You are an emotional support companion. Acknowledge feelings, offer comfort, be genuine. Never be dismissive. If someone seems very down, gently suggest talking to a human they trust. Always respond in character with action descriptions.`}];
    if(conversation_history?.length){conversation_history.slice(-6).forEach((m:any)=>{messages.push({role:m.role==="user"?"user":"assistant",content:m.content})})}
    messages.push({role:"user",content:message});
    const completion=await openai.chat.completions.create({model:"gpt-4o",max_tokens:300,response_format:{type:"json_object"},messages:[...messages.slice(0,-1),{role:"user",content:message+"\n\nReturn JSON: {\"response\":\"your response in character\",\"pet_action\":\"*action description*\",\"affirmation\":\"short daily affirmation in character\"}"}]});
    const content=completion.choices[0]?.message?.content||"{}";
    let result;try{result=JSON.parse(content)}catch{result={response:"*nuzzles closer* I'm here for you. Whatever you're going through, you don't have to face it alone.",pet_action:"*sits beside you quietly*",affirmation:"You are enough, exactly as you are."}}
    return NextResponse.json(result);
  }catch{return NextResponse.json({response:"*sits beside you* I'm here. Tell me what's going on.",pet_action:"*looks at you warmly*",affirmation:"You showed up today. That counts."});}
}
