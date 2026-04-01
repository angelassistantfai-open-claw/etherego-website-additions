'use client';

import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface SectionHeadingProps {
  children: React.ReactNode;
  icon?: LucideIcon;
}

export function SectionHeading({ children, icon: Icon }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex items-center gap-3 mb-6"
    >
      {Icon && (
        <div className="p-2 rounded-lg bg-[#9b8b5c]/10 text-[#9b8b5c]">
          <Icon className="w-5 h-5" />
        </div>
      )}
      <h2 className="text-2xl font-light text-white tracking-tight">
        {children}
      </h2>
    </motion.div>
  );
}
