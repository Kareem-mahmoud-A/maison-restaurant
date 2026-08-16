"use client";

import { useState, useId, FormEvent, ChangeEvent, FocusEvent } from "react";
import { createWhatsAppUrl } from "@/lib/whatsapp";

interface FormData {
  name: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  notes: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  guests?: string;
  date?: string;
  time?: string;
}

export function ReservationForm() {
  const nameId = useId();
  const phoneId = useId();
  const guestsId = useId();
  const dateId = useId();
  const timeId = useId();
  const notesId = useId();

  // Get today's date formatted as YYYY-MM-DD for min attribute
  const todayDateStr = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    guests: 2,
    date: todayDateStr,
    time: "20:00",
    notes: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [submitSummary, setSubmitSummary] = useState<FormData | null>(null);

  // Field validator helper
  const validateField = (name: keyof FormData, value: string | number): string | undefined => {
    if (name === "name") {
      const strVal = String(value).trim();
      if (!strVal) return "يرجى إدخال الاسم بالكامل.";
      if (strVal.length < 2) return "يجب أن يتكون الاسم من حرفين على الأقل.";
    }

    if (name === "phone") {
      const cleanPhone = String(value).replace(/[\s\-\(\)]/g, "");
      if (!cleanPhone) return "يرجى إدخال رقم الهاتف.";
      // Flexible Egyptian phone number pattern (010, 011, 012, 015 with/without +20)
      const phoneRegex = /^(\+?20|0)?1[0125]\d{8}$/;
      if (!phoneRegex.test(cleanPhone)) {
        return "يرجى إدخال رقم هاتف محمول صحيح (مثال: 01012345678).";
      }
    }

    if (name === "guests") {
      const numVal = Number(value);
      if (!numVal || isNaN(numVal) || numVal < 1) {
        return "يرجى تحديد عدد أشخاص لا يقل عن 1.";
      }
      if (numVal > 20) {
        return "للحجوزات التي تتجاوز 20 شخصاً، يرجى التواصل معنا عبر الواتساب مباشرة.";
      }
    }

    if (name === "date") {
      if (!value) return "يرجى تحديد تاريخ الحجز.";
      if (String(value) < todayDateStr) {
        return "لا يمكن اختيار تاريخ في الماضي.";
      }
    }

    if (name === "time") {
      if (!value) return "يرجى تحديد وقت الحجز.";
    }

    return undefined;
  };

  // Handle onChange
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const parsedVal = type === "number" ? (value === "" ? "" : Number(value)) : value;

    setFormData((prev) => ({ ...prev, [name]: parsedVal }));

    // Clear error on change if field becomes valid
    if (errors[name as keyof FormErrors]) {
      const err = validateField(name as keyof FormData, parsedVal);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  };

  // Handle onBlur for instant field validation feedback
  const handleBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const err = validateField(name as keyof FormData, value);
    setErrors((prev) => ({ ...prev, [name]: err }));
  };

  // Form Submission Handler (simulates API call)
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate all fields
    const newErrors: FormErrors = {
      name: validateField("name", formData.name),
      phone: validateField("phone", formData.phone),
      guests: validateField("guests", formData.guests),
      date: validateField("date", formData.date),
      time: validateField("time", formData.time),
    };

    // Filter undefined errors
    const activeErrors = Object.fromEntries(
      Object.entries(newErrors).filter(([, v]) => v !== undefined)
    );

    if (Object.keys(activeErrors).length > 0) {
      setErrors(activeErrors);
      return;
    }

    setIsSubmitting(true);

    // Simulate backend submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSummary({ ...formData });
      setIsSubmitted(true);
    }, 1200);
  };

  // Generate dynamic WhatsApp message from form data
  const buildWhatsAppMessage = () => {
    let msg = "مرحباً، أريد حجز طاولة في مطعم ميزون";
    if (formData.name) msg += ` باسم [${formData.name}]`;
    if (formData.guests) msg += ` لـ [${formData.guests}] أشخاص`;
    if (formData.date) msg += ` بتاريخ [${formData.date}]`;
    if (formData.time) msg += ` الساعة [${formData.time}]`;
    return msg;
  };

  const dynamicWhatsAppUrl = createWhatsAppUrl(buildWhatsAppMessage());

  return (
    <div className="max-w-3xl mx-auto space-y-10">
      
      {/* Form Container Card */}
      <div className="bg-surface/80 border border-border/80 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-md relative overflow-hidden">
        
        {/* Success State Notification */}
        {isSubmitted && submitSummary ? (
          <div
            role="status"
            aria-live="polite"
            className="space-y-6 animate-in fade-in zoom-in-95 duration-500 text-center py-6"
          >
            {/* Success Icon */}
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 flex items-center justify-center mx-auto">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>

            {/* Exact Required Success Message */}
            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-foreground">
                تم استلام طلب الحجز وسنتواصل معك لتأكيد الموعد.
              </h2>
              <p className="text-sm text-muted">
                شكراً لاختياركم ميزون. قام فريق الضيافة لدينا باستلام بياناتكم وسيتم التواصل هاتفياً أو عبر الواتساب لتأكيد الحجز نهائياً.
              </p>
            </div>

            {/* Submitted Summary Details Box */}
            <div className="bg-background/60 border border-border/60 rounded-2xl p-5 text-right space-y-3 text-sm">
              <span className="text-xs font-bold text-primary uppercase tracking-wider block border-b border-border/40 pb-2">
                ملخص بيانات طلب الحجز
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-muted">
                <p><strong className="text-foreground">الاسم:</strong> {submitSummary.name}</p>
                <p><strong className="text-foreground">الهاتف:</strong> {submitSummary.phone}</p>
                <p><strong className="text-foreground">عدد الأشخاص:</strong> {submitSummary.guests} أشخاص</p>
                <p><strong className="text-foreground">التاريخ والوقت:</strong> {submitSummary.date} الساعة {submitSummary.time}</p>
              </div>
              {submitSummary.notes && (
                <p className="text-xs text-muted/80 pt-2 border-t border-border/30">
                  <strong className="text-foreground">الملاحظات:</strong> {submitSummary.notes}
                </p>
              )}
            </div>

            {/* Reset / Book Another Table */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  setSubmitSummary(null);
                  setFormData({
                    name: "",
                    phone: "",
                    guests: 2,
                    date: todayDateStr,
                    time: "20:00",
                    notes: "",
                  });
                }}
                className="px-6 py-2.5 rounded-xl text-sm font-bold bg-surface border border-border hover:border-primary/50 text-foreground transition-all"
              >
                إرسال طلب حجز جديد
              </button>
            </div>
          </div>
        ) : (
          /* Form Controls */
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            
            {/* Row 1: Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Name Field */}
              <div className="space-y-2">
                <label htmlFor={nameId} className="block text-sm font-bold text-foreground">
                  الاسم بالكامل <span className="text-primary">*</span>
                </label>
                <input
                  id={nameId}
                  name="name"
                  type="text"
                  required
                  aria-required="true"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? `err-${nameId}` : undefined}
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="مثال: أحمد منصور"
                  className={`w-full px-4 py-3 rounded-xl bg-background border text-foreground placeholder:text-muted text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    errors.name ? "border-rose-500/80 bg-rose-500/5" : "border-border/80 hover:border-border"
                  }`}
                />
                {errors.name && (
                  <p id={`err-${nameId}`} className="text-xs font-semibold text-rose-500 flex items-center space-x-1 space-x-reverse mt-1">
                    <span>⚠️</span>
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              {/* Phone Field */}
              <div className="space-y-2">
                <label htmlFor={phoneId} className="block text-sm font-bold text-foreground">
                  رقم الهاتف <span className="text-primary">*</span>
                </label>
                <input
                  id={phoneId}
                  name="phone"
                  type="tel"
                  required
                  aria-required="true"
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? `err-${phoneId}` : undefined}
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="01012345678"
                  className={`w-full px-4 py-3 rounded-xl bg-background border text-foreground placeholder:text-muted text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    errors.phone ? "border-rose-500/80 bg-rose-500/5" : "border-border/80 hover:border-border"
                  }`}
                />
                {errors.phone && (
                  <p id={`err-${phoneId}`} className="text-xs font-semibold text-rose-500 flex items-center space-x-1 space-x-reverse mt-1">
                    <span>⚠️</span>
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

            </div>

            {/* Row 2: Guests, Date & Time */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              
              {/* Guests Count Field */}
              <div className="space-y-2">
                <label htmlFor={guestsId} className="block text-sm font-bold text-foreground">
                  عدد الأشخاص <span className="text-primary">*</span>
                </label>
                <input
                  id={guestsId}
                  name="guests"
                  type="number"
                  min={1}
                  max={20}
                  required
                  aria-required="true"
                  aria-invalid={!!errors.guests}
                  aria-describedby={errors.guests ? `err-${guestsId}` : undefined}
                  value={formData.guests}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-4 py-3 rounded-xl bg-background border text-foreground text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    errors.guests ? "border-rose-500/80 bg-rose-500/5" : "border-border/80 hover:border-border"
                  }`}
                />
                {errors.guests && (
                  <p id={`err-${guestsId}`} className="text-xs font-semibold text-rose-500 flex items-center space-x-1 space-x-reverse mt-1">
                    <span>⚠️</span>
                    <span>{errors.guests}</span>
                  </p>
                )}
              </div>

              {/* Date Field */}
              <div className="space-y-2">
                <label htmlFor={dateId} className="block text-sm font-bold text-foreground">
                  التاريخ <span className="text-primary">*</span>
                </label>
                <input
                  id={dateId}
                  name="date"
                  type="date"
                  min={todayDateStr}
                  required
                  aria-required="true"
                  aria-invalid={!!errors.date}
                  aria-describedby={errors.date ? `err-${dateId}` : undefined}
                  value={formData.date}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-4 py-3 rounded-xl bg-background border text-foreground text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    errors.date ? "border-rose-500/80 bg-rose-500/5" : "border-border/80 hover:border-border"
                  }`}
                />
                {errors.date && (
                  <p id={`err-${dateId}`} className="text-xs font-semibold text-rose-500 flex items-center space-x-1 space-x-reverse mt-1">
                    <span>⚠️</span>
                    <span>{errors.date}</span>
                  </p>
                )}
              </div>

              {/* Time Field */}
              <div className="space-y-2">
                <label htmlFor={timeId} className="block text-sm font-bold text-foreground">
                  الوقت <span className="text-primary">*</span>
                </label>
                <input
                  id={timeId}
                  name="time"
                  type="time"
                  required
                  aria-required="true"
                  aria-invalid={!!errors.time}
                  aria-describedby={errors.time ? `err-${timeId}` : undefined}
                  value={formData.time}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`w-full px-4 py-3 rounded-xl bg-background border text-foreground text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    errors.time ? "border-rose-500/80 bg-rose-500/5" : "border-border/80 hover:border-border"
                  }`}
                />
                {errors.time && (
                  <p id={`err-${timeId}`} className="text-xs font-semibold text-rose-500 flex items-center space-x-1 space-x-reverse mt-1">
                    <span>⚠️</span>
                    <span>{errors.time}</span>
                  </p>
                )}
              </div>

            </div>

            {/* Row 3: Notes Field */}
            <div className="space-y-2">
              <label htmlFor={notesId} className="block text-sm font-bold text-foreground">
                ملاحظات خاصة <span className="text-xs font-normal text-muted">(اختياري)</span>
              </label>
              <textarea
                id={notesId}
                name="notes"
                rows={3}
                value={formData.notes}
                onChange={handleChange}
                placeholder="أذكر أي تفاصيل إضافية كالمناسبات الخاصة أو التفضيلات الغذائية..."
                className="w-full px-4 py-3 rounded-xl bg-background border border-border/80 hover:border-border text-foreground placeholder:text-muted text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-8 rounded-xl text-base font-bold bg-primary text-background hover:bg-primary/95 hover:shadow-xl hover:shadow-primary/25 transition-all duration-300 active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 space-x-reverse"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin" />
                    <span>جارٍ إرسال الطلب...</span>
                  </>
                ) : (
                  <span>إرسال طلب الحجز</span>
                )}
              </button>
            </div>

          </form>
        )}

      </div>

      {/* Alternative WhatsApp Direct Option */}
      <div className="bg-surface/50 border border-border/60 rounded-2xl p-6 text-center space-y-3">
        <span className="text-xs font-bold text-primary uppercase tracking-wider block">
          أو احجز مباشرة وبسهولة
        </span>
        <h3 className="text-lg font-bold text-foreground">
          فضل التواصل المباشر؟ احجز طاولتك عبر الواتساب
        </h3>
        <p className="text-xs text-muted max-w-lg mx-auto">
          يمكنك إرسال طلب الحجز مباشرة لفريق الاستقبال بالواتساب مع البيانات المكتوبة أعلاه.
        </p>
        <div className="pt-2">
          <a
            href={dynamicWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-bold bg-surface hover:bg-surface/80 text-foreground border border-border/80 hover:border-primary/50 transition-all shadow-md active:scale-[0.98]"
          >
            احجز الآن عبر الواتساب
          </a>
        </div>
      </div>

    </div>
  );
}
