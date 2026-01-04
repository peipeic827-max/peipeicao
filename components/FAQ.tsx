
import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "Why is the purifier shaped like a jet engine?",
    answer: "The turbofan design isn't just aesthetic. It allows for a more focused air column, similar to the thrust produced by an aircraft engine. This creates superior air circulation in large rooms where traditional purifiers fail to move air effectively. It forces air through the filters at higher pressure, increasing particulate capture rates."
  },
  {
    question: "How often do I need to replace the filters?",
    answer: "With average daily use of 8 hours, the filters should be replaced every 6 to 12 months. The AeroPur app will notify you when filter efficiency drops below 10% based on your specific environment's air quality. Replacing them is as easy as 'popping the hood'—a 30-second process."
  },
  {
    question: "Is it loud like a real engine?",
    answer: "Not at all. While it looks powerful, we use brushless DC motors and acoustic dampening materials inspired by aircraft cabin soundproofing. In 'Night Mode', it operates at just 21dB, which is practically silent. Even at 'Takeoff' (Maximum Power), it stays under 54dB, quieter than a normal conversation."
  },
  {
    question: "Can I connect it to my smart home system?",
    answer: "Yes, AeroPur is fully compatible with Apple HomeKit, Amazon Alexa, and Google Assistant. You can control power, speed, and night mode via voice commands. Our native app also provides deep analytics on VOC levels and particulate density over time."
  },
  {
    question: "What happens in very large rooms?",
    answer: "AeroPur is rated for up to 150 square meters. For massive open-plan offices or industrial lofts, we recommend our 'Wingman' sync feature, allowing multiple units to work in tandem to optimize the vortex across the entire space. They communicate via Bluetooth to ensure synchronized flow."
  },
  {
    question: "What is the 'JetStream' warranty?",
    answer: "Every AeroPur comes with a 5-year 'Airframe' warranty covering the structural integrity of the unit and a 2-year warranty on all electrical components and sensors. We also offer an optional 'Global Pilot' support plan for expedited filter delivery and onsite maintenance."
  },
  {
    question: "How does the AI advisor work?",
    answer: "AeroAI uses advanced LLM technology (Gemini 1.5) to analyze your specific sensor data and provide personalized advice. It can tell you why your air quality dipped yesterday or suggest the best placement for the unit based on your room's layout."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-32 bg-slate-900/30">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="max-w-lg">
            <div className="flex items-center gap-3 text-blue-500 font-bold tracking-widest uppercase text-xs mb-4">
              <HelpCircle size={16} /> SUPPORT CENTER
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-4">Mission <span className="text-gradient">Debrief</span></h2>
            <p className="text-slate-400 text-lg">Detailed answers for the discerning technologist. If your question isn't here, our AI advisor is ready to assist.</p>
          </div>
          <div className="text-right">
            <span className="text-6xl font-black text-white/5 tracking-tighter">SCREEN 22</span>
          </div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className={`glass rounded-3xl overflow-hidden border transition-all duration-300 ${openIndex === i ? 'border-blue-500/30 bg-blue-500/5' : 'border-white/5'}`}>
              <button 
                className="w-full px-8 py-7 text-left flex items-center justify-between hover:bg-white/5 transition-colors group"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className={`font-bold text-xl md:text-2xl transition-colors ${openIndex === i ? 'text-blue-400' : 'text-slate-200 group-hover:text-white'}`}>
                  {faq.question}
                </span>
                <div className={`p-2 rounded-full transition-all ${openIndex === i ? 'bg-blue-600 text-white rotate-180' : 'bg-white/5 text-slate-500'}`}>
                  {openIndex === i ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </button>
              <div 
                className={`px-8 overflow-hidden transition-all duration-500 ease-in-out ${openIndex === i ? 'max-h-[500px] pb-8 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                  <p className="text-slate-400 leading-relaxed text-lg">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
