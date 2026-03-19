"use client";
import { motion } from "framer-motion";
import { ArrowLeft, Flower2, Heart } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getSelectedPet, getPet, getMessages } from "@/lib/store";
export default function PetHomePage(){
  const[petId,setPetId]=useState<string|null>(null);
  const[msgCount,setMsgCount]=useState(0);
  useEffect(()=>{const id=getSelectedPet();setPetId(id);if(id)setMsgCount(getMessages(id).filter(m=>m.role==="pet").length)},[]);
  const pet=petId?getPet(petId):null;
  if(!pet)return(<div className="min-h-screen bg-[#1A1510] flex items-center justify-center"><div className="text-center"><p className="text-gray-400 mb-4">Choose a pet first!</p><Link href="/" className="text-[#F59E0B]">Pick a companion →</Link></div></div>);
  return(<div className="min-h-screen bg-[#1A1510]"><div className="max-w-lg mx-auto px-4 py-6">
    <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm mb-6"><ArrowLeft size={16}/>Back</Link>
    <div className="text-center mb-8"><span className="text-6xl block mb-3">{pet.emoji}</span><h1 className="text-2xl font-black">{pet.name}&apos;s Home</h1></div>
    <div className="grid grid-cols-2 gap-3 mb-6">
      <div className="glass rounded-xl p-4 text-center"><Heart size={16} className="mx-auto mb-1" style={{color:pet.color}}/><p className="text-xl font-black" style={{color:pet.color}}>{msgCount}</p><p className="text-[10px] text-gray-500 uppercase">Cheer-ups</p></div>
      <div className="glass rounded-xl p-4 text-center"><Flower2 size={16} className="mx-auto mb-1 text-pink-400"/><p className="text-xl font-black text-pink-400">{Math.floor(msgCount/3)}</p><p className="text-[10px] text-gray-500 uppercase">Mood Flowers</p></div>
    </div>
    <div className="glass rounded-xl p-5 text-center mb-4"><p className="text-xs text-gray-400 mb-2">Daily Affirmation from {pet.name}</p><p className="text-sm italic" style={{color:pet.color}}>&ldquo;You showed up today. {pet.name} is proud of you.&rdquo;</p></div>
    <Link href={`/chat?pet=${pet.id}`} className="block w-full py-3 rounded-xl text-white font-bold text-center" style={{backgroundColor:pet.color}}>💬 Talk to {pet.name}</Link>
  </div></div>);
}
