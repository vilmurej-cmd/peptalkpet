"use client";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowUp, Heart } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, Suspense } from "react";
import { getDailyCount, getMessages, getPet, incrementDaily, saveMessage, setSelectedPet, type PetMessage } from "@/lib/store";

function ChatContent(){
  const params=useSearchParams();
  const petId=params.get("pet")||"dog";
  const pet=getPet(petId);
  const[messages,setMessages]=useState<PetMessage[]>([]);
  const[input,setInput]=useState("");
  const[loading,setLoading]=useState(false);
  const scrollRef=useRef<HTMLDivElement>(null);
  useEffect(()=>{if(pet){setSelectedPet(petId);const m=getMessages(petId);if(m.length===0){const greeting:PetMessage={id:`g-${Date.now()}`,role:"pet",content:`Hey! I'm ${pet.name}. *${petId==="dog"?"tail wag":petId==="cat"?"slow blink":petId==="owl"?"gentle hoot":"happy sound"}* I'm really glad you're here. What's going on?`,timestamp:new Date().toISOString()};saveMessage(petId,greeting);setMessages([greeting])}else{setMessages(m)}}},[petId,pet]);
  useEffect(()=>{scrollRef.current?.scrollTo({top:scrollRef.current.scrollHeight,behavior:"smooth"})},[messages]);
  const send=async()=>{
    if(!input.trim()||loading)return;
    if(getDailyCount()>=5)return;
    const userMsg:PetMessage={id:`u-${Date.now()}`,role:"user",content:input.trim(),timestamp:new Date().toISOString()};
    saveMessage(petId,userMsg);setMessages(prev=>[...prev,userMsg]);setInput("");setLoading(true);incrementDaily();
    try{
      const res=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({pet:petId,message:userMsg.content,conversation_history:messages.slice(-6)})});
      const data=await res.json();
      const petMsg:PetMessage={id:`p-${Date.now()}`,role:"pet",content:`${data.pet_action||""} ${data.response}`.trim(),timestamp:new Date().toISOString()};
      saveMessage(petId,petMsg);setMessages(prev=>[...prev,petMsg]);
    }catch{}finally{setLoading(false)}
  };
  if(!pet)return null;
  return(
    <>
      <div className="px-4 py-3 border-b flex items-center gap-3" style={{borderColor:`${pet.color}20`}}>
        <span className="text-2xl">{pet.emoji}</span><div><p className="font-bold text-sm">{pet.name}</p><p className="text-[10px] text-gray-500">{pet.species}</p></div>
      </div>
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
        {messages.map(m=>(<motion.div key={m.id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} className={`flex ${m.role==="user"?"justify-end":"justify-start"}`}>
          <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.role==="user"?`rounded-br-md text-white`:`rounded-bl-md`}`} style={m.role==="user"?{backgroundColor:pet.color}:{backgroundColor:`${pet.color}15`,border:`1px solid ${pet.color}20`}}>
            {m.content}
          </div>
        </motion.div>))}
        {loading&&<motion.div initial={{opacity:0}} animate={{opacity:1}} className="flex justify-start"><div className="rounded-2xl rounded-bl-md px-4 py-3 flex gap-1" style={{backgroundColor:`${pet.color}15`}}>{[0,1,2].map(i=>(<motion.div key={i} className="w-2 h-2 rounded-full" style={{backgroundColor:pet.color}} animate={{opacity:[0.3,1,0.3]}} transition={{duration:0.8,repeat:Infinity,delay:i*0.15}}/>))}</div></motion.div>}
      </div>
      <div className="px-4 py-3 border-t flex gap-2" style={{borderColor:`${pet.color}20`}}>
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder={`Talk to ${pet.name}...`} className="flex-1 px-4 py-2.5 rounded-xl bg-[#211C15] border text-sm focus:outline-none transition-colors" style={{borderColor:`${pet.color}20`}}/>
        <button onClick={send} disabled={!input.trim()||loading} className="w-10 h-10 rounded-xl flex items-center justify-center text-white disabled:opacity-30" style={{backgroundColor:pet.color}}><ArrowUp size={18}/></button>
      </div>
    </>
  );
}
export default function ChatPage(){return(
  <div className="min-h-screen bg-[#1A1510] flex flex-col">
    <div className="flex items-center px-4 py-2"><Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm"><ArrowLeft size={16}/>Back</Link></div>
    <Suspense fallback={<div className="flex-1 flex items-center justify-center"><p className="text-gray-500">Loading...</p></div>}><ChatContent/></Suspense>
  </div>
);}
