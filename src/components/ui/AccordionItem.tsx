"use client";

import { FAQItem } from "@/types";

interface AccordionItemProps {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}

export function AccordionItem({ item, isOpen, onToggle }: AccordionItemProps) {
  return (
    <div
      className={`bg-surface/70 border border-border/80 rounded-2xl overflow-hidden shadow-md transition-all duration-300 ${
        isOpen ? "border-primary/50 bg-surface shadow-lg shadow-primary/5" : "hover:border-border"
      }`}
    >
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`faq-answer-${item.id}`}
          id={`faq-button-${item.id}`}
          className="w-full px-6 py-5 flex items-center justify-between text-right text-base sm:text-lg font-bold text-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <span className="pl-4">{item.question}</span>

          <span
            className={`w-8 h-8 rounded-full bg-surface/80 border border-border/60 flex items-center justify-center text-primary shrink-0 transition-transform duration-300 ${
              isOpen ? "rotate-180 bg-primary/10 border-primary/30" : ""
            }`}
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </span>
        </button>
      </h3>

      {isOpen && (
        <div
          id={`faq-answer-${item.id}`}
          role="region"
          aria-labelledby={`faq-button-${item.id}`}
          className="px-6 pb-6 pt-2 text-sm sm:text-base text-muted font-normal leading-relaxed border-t border-border/30 animate-in fade-in duration-300"
        >
          <p>{item.answer}</p>
        </div>
      )}
    </div>
  );
}
