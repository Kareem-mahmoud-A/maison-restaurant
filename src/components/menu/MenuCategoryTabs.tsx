"use client";

import { useState, useRef, KeyboardEvent } from "react";
import { MenuItem } from "@/types";
import { MenuCard } from "./MenuCard";

interface MenuCategoryTabsProps {
  items: MenuItem[];
}

const CATEGORY_TABS = [
  { id: "all", label: "الكل" },
  { id: "المقبلات", label: "المقبلات" },
  { id: "السلطات", label: "السلطات" },
  { id: "الأطباق الرئيسية", label: "الأطباق الرئيسية" },
  { id: "المشاوي", label: "المشاوي" },
  { id: "البيتزا", label: "البيتزا" },
  { id: "البرجر", label: "البرجر" },
  { id: "الحلويات", label: "الحلويات" },
  { id: "المشروبات", label: "المشروبات" },
] as const;

export function MenuCategoryTabs({ items }: MenuCategoryTabsProps) {
  const [activeTab, setActiveTab] = useState<string>("all");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Filter items based on active tab
  const filteredItems =
    activeTab === "all"
      ? items
      : items.filter((item) => item.category === activeTab);

  // WAI-ARIA Keyboard Navigation for Tabs (Arrow keys, Home, End)
  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    let targetIndex = currentIndex;

    if (e.key === "ArrowLeft") {
      // In RTL, ArrowLeft moves to next tab
      targetIndex = (currentIndex + 1) % CATEGORY_TABS.length;
    } else if (e.key === "ArrowRight") {
      // In RTL, ArrowRight moves to previous tab
      targetIndex = (currentIndex - 1 + CATEGORY_TABS.length) % CATEGORY_TABS.length;
    } else if (e.key === "Home") {
      targetIndex = 0;
    } else if (e.key === "End") {
      targetIndex = CATEGORY_TABS.length - 1;
    } else {
      return;
    }

    e.preventDefault();
    const nextTab = CATEGORY_TABS[targetIndex];
    if (nextTab) {
      setActiveTab(nextTab.id);
      tabRefs.current[targetIndex]?.focus();
    }
  };

  return (
    <div className="space-y-10">
      
      {/* Category Tabs Scrollable Bar */}
      <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-2 scrollbar-none no-scrollbar">
        <div
          role="tablist"
          aria-label="فئات قائمة الطعام"
          className="inline-flex items-center p-1.5 rounded-2xl bg-surface/90 border border-border/80 shadow-inner space-x-1.5 space-x-reverse min-w-max"
        >
          {CATEGORY_TABS.map((tab, idx) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                role="tab"
                type="button"
                id={`tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`tabpanel-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  isActive
                    ? "bg-primary text-background shadow-md shadow-primary/20 scale-[1.02]"
                    : "text-muted hover:text-foreground hover:bg-background/50"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Item Counter Info */}
      <div className="flex items-center justify-between px-2 text-xs sm:text-sm text-muted border-b border-border/40 pb-4">
        <span>
          عرض <strong className="text-primary font-bold">{filteredItems.length}</strong> طبقاً
        </span>
        <span className="hidden sm:inline">
          {activeTab === "all" ? "جميع الأطباق" : `فئة: ${activeTab}`}
        </span>
      </div>

      {/* Filtered Dishes Grid Panel */}
      <div
        role="tabpanel"
        id={`tabpanel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        className="min-h-[400px]"
      >
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 animate-in fade-in duration-300">
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-surface/40 rounded-3xl border border-border/50 space-y-3">
            <h3 className="text-xl font-bold text-foreground">لا تتوفر أطباق حالياً في هذه الفئة</h3>
            <p className="text-sm text-muted">يرجى اختيار فئة أخرى من شريط التبويبات أعلاه.</p>
          </div>
        )}
      </div>

    </div>
  );
}
