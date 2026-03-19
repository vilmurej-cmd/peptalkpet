"use client";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
export default function AboutPage(){return(<div className="min-h-screen bg-[#1A1510]"><div className="max-w-lg mx-auto px-4 py-6">
  <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors text-sm mb-8"><ArrowLeft size={16}/>Back</Link>
  <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="space-y-8">
    <div className="text-center"><span className="text-5xl mb-4 block">🐾</span><h1 className="text-3xl font-black mb-2" style={{color:"#F59E0B"}}>PEP TALK PET</h1><p className="text-gray-400">Sometimes you just need someone who listens without judgment. We gave that someone paws.</p></div>
    <div className="glass rounded-2xl p-6"><p className="text-gray-400 text-sm italic">No data stored on servers. Your conversations stay between you and your pet. If you&apos;re in crisis, please contact the 988 Suicide &amp; Crisis Lifeline.</p></div>
    <div className="glass rounded-2xl p-6"><p className="text-gray-300">Built by <a href="https://vilmureventures.com" target="_blank" rel="noopener noreferrer" className="font-medium" style={{color:"#F59E0B"}}>Vilmure Ventures</a>.</p></div>
  </motion.div>
</div></div>);}
