"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { pets } from "@/lib/store";
export default function HomePage(){return(
  <div className="min-h-screen bg-[#1A1510]">
    <section className="relative min-h-[60vh] flex flex-col items-center justify-center px-4">
      <div className="absolute inset-0"><div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full blur-[120px]" style={{backgroundColor:"rgba(245,158,11,0.05)"}}/></div>
      <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="relative z-10 text-center max-w-lg">
        <motion.div className="text-6xl mb-6 inline-block" animate={{y:[0,-6,0]}} transition={{duration:3,repeat:Infinity}}>🐾</motion.div>
        <h1 className="text-5xl sm:text-7xl font-black tracking-tight mb-4" style={{color:"#F59E0B"}}>PEP TALK PET</h1>
        <p className="text-xl text-gray-400 mb-10">A friend who always listens. Always believes in you.</p>
      </motion.div>
    </section>
    <section className="px-4 pb-20"><div className="max-w-3xl mx-auto">
      <h2 className="text-xl font-black text-center mb-8" style={{color:"#F59E0B"}}>Choose Your Companion</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {pets.map((p,i)=>(<motion.div key={p.id} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*0.08}}>
          <Link href={`/chat?pet=${p.id}`} className="glass rounded-xl p-5 flex flex-col items-center gap-2 hover:border-[${p.color}30] transition-all text-center block">
            <span className="text-4xl">{p.emoji}</span><p className="font-bold text-sm">{p.name}</p><p className="text-[10px] text-gray-500">{p.tagline}</p>
            <div className="w-full h-0.5 rounded-full mt-1" style={{backgroundColor:`${p.color}30`}}/>
          </Link>
        </motion.div>))}
      </div>
    </div></section>
    <footer className="border-t border-[#3C2D1E40] py-8 px-4 text-center"><p className="text-xs text-gray-500">A <a href="https://vilmureventures.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#F59E0B] transition-colors">Vilmure Ventures</a> App</p></footer>
  </div>
);}
