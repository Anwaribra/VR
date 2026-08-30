import React from 'react';
import { motion } from 'framer-motion';
import { WORK_PROCESS } from '../data/portfolioData';

export default function ProcessSection() {
  return (
    <section className="w-full py-20 sm:py-32 px-4 sm:px-8 md:px-12 bg-[#030305] border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <span className="text-[11px] sm:text-xs font-semibold tracking-[0.3em] text-neutral-400 uppercase">
            [ CREATIVE WORKFLOW ]
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight uppercase mt-2">
            HOW WE CREATE
          </h2>
        </div>

        {/* 3 Process Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
          {WORK_PROCESS.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="space-y-4 border-l border-white/15 pl-6 sm:pl-8 py-2 relative group hover:border-white transition-colors duration-300"
            >
              <span className="font-mono text-xs font-bold text-neutral-400 group-hover:text-white transition-colors tracking-widest block">
                PHASE [{step.num}]
              </span>
              <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white uppercase tracking-tight">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 font-light leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
