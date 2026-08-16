"use client";

import { useState } from "react";
import { faqs } from "@/data/restaurant";
import { AccordionItem } from "@/components/ui";

export function FAQSection() {
  // Single-expanded accordion behavior (open first item by default)
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="py-16 sm:py-24 bg-surface/30 relative z-10 border-t border-border/40">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16 space-y-2">
          <span className="text-xs sm:text-sm font-semibold text-primary tracking-widest uppercase">
            إجابات وحقائق
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-foreground tracking-tight">
            الأسئلة الشائعة
          </h2>
          <p className="text-sm sm:text-base text-muted font-normal leading-relaxed max-w-xl mx-auto">
            كل ما تود معرفته حول الحجز، خدمة الفاليه، الأجواء، ومواعيد استقبال ضيوفنا الكرام.
          </p>
        </div>

        {/* Accordion Items List */}
        <div className="space-y-4">
          {faqs.map((item) => (
            <AccordionItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => handleToggle(item.id)}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
