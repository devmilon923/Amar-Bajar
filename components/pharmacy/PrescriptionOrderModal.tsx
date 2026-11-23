"use client";

import * as React from "react";
import {
  X,
  UploadCloud,
  FileCheck,
  CheckCircle2,
  Clock,
  Phone,
  User,
  Mail,
  ShieldCheck,
  ArrowRight,
  MessageSquare,
  FileText,
  Percent,
  Check,
  AlertCircle,
  ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export interface PrescriptionOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (fileName: string) => void;
}

export function PrescriptionOrderModal({
  isOpen,
  onClose,
  onSuccess,
}: PrescriptionOrderModalProps) {
  const [activeTab, setActiveTab] = React.useState<"whatsapp" | "form">("form");
  const [name, setName] = React.useState("তাহমিদ হাসান");
  const [phone, setPhone] = React.useState("01712-345678");
  const [email, setEmail] = React.useState("");
  const [deliveryType, setDeliveryType] = React.useState<"standard" | "express">("express");
  const [notes, setNotes] = React.useState("১ মাসের জন্য সব ওষুধ প্রয়োজন");
  const [fileName, setFileName] = React.useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [quoteId, setQuoteId] = React.useState("");
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Close on Escape
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
  };

  const handleSampleUpload = () => {
    setFileName("doctor_prescription_sample.jpg");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = `RX-${Math.floor(10000 + Math.random() * 90000)}`;
    setQuoteId(generatedId);
    setIsSubmitted(true);
    onSuccess?.(fileName || "প্রেসক্রিপশন ফাইল");
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  const whatsappUrl = `https://wa.me/8801912345678?text=${encodeURIComponent(
    "আসসালামু আলাইকুম, আমি AmarBajar থেকে প্রেসক্রিপশনের ছবি পাঠিয়ে ওষুধ অর্ডার করতে চাই ও ১০% ছাড়সহ কাস্টম কোট জানতে চাই।"
  )}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-150 animate-in fade-in"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto bg-white rounded-sm shadow-2xl border border-slate-200 z-50 animate-in fade-in zoom-in-95 duration-150 scrollbar-thin">
        
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs px-4 sm:px-6 py-3.5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">💊</span>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                Order via Prescription (কাস্টম কোট ও ওষুধ অর্ডার)
              </h3>
              <span className="text-[10px] text-sky-700 font-semibold">
                রেজিস্টার্ড ফার্মাসিস্ট ভেরিফাইড • ফ্ল্যাট ১০% ডিসকাউন্ট
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="size-8 flex items-center justify-center rounded-sm text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="size-4.5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6">
          {!isSubmitted ? (
            <>
              {/* Dual Track Switcher: Web Form vs WhatsApp Direct (Outline 3.খ.1) */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-sm border border-slate-200 mb-5">
                <button
                  type="button"
                  onClick={() => setActiveTab("form")}
                  className={`py-2 px-3 text-xs font-bold rounded-sm transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    activeTab === "form"
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <FileText className="size-3.5 text-sky-600" />
                  <span>ওয়েব ফর্ম আপলোড</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("whatsapp")}
                  className={`py-2 px-3 text-xs font-bold rounded-sm transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    activeTab === "whatsapp"
                      ? "bg-white text-emerald-800 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <MessageSquare className="size-3.5 text-emerald-600" />
                  <span>হোয়াটসঅ্যাপে সরাসরি চ্যাট</span>
                </button>
              </div>

              {/* METHOD 1: WEB FORM */}
              {activeTab === "form" && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Info Notice */}
                  <div className="p-3 rounded-sm bg-sky-50/70 border border-sky-200 text-xs text-slate-700 flex items-start gap-2.5">
                    <Percent className="size-4 text-sky-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-sky-950 font-bold">১০% ফ্ল্যাট প্রেসক্রিপশন ছাড়: </strong>
                      প্রেসক্রিপশনের ছবি আপলোড করলে ফার্মাসিস্ট স্টক ও মোট বিল হিসাব করে কাস্টম কোট প্রস্তুত করবে।
                    </div>
                  </div>

                  {/* File Upload Dropzone */}
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1">
                      প্রেসক্রিপশনের ছবি বা পিডিএফ যুক্ত করুন *
                    </label>
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                      accept="image/*,.pdf"
                      className="hidden"
                    />

                    {fileName ? (
                      <div className="p-3 rounded-sm border border-emerald-300 bg-emerald-50/70 flex items-center justify-between text-xs text-emerald-800">
                        <span className="truncate max-w-[260px] font-semibold flex items-center gap-1.5">
                          <CheckCircle2 className="size-4 text-emerald-600" />
                          {fileName}
                        </span>
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="text-[11px] text-emerald-700 underline font-bold hover:text-emerald-900 cursor-pointer"
                        >
                          ফাইল পরিবর্তন
                        </button>
                      </div>
                    ) : (
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="p-5 border-2 border-dashed border-sky-300 hover:border-sky-500 rounded-sm bg-sky-50/40 text-center cursor-pointer transition-colors"
                      >
                        <UploadCloud className="size-8 text-sky-600 mx-auto mb-1.5" />
                        <span className="text-xs font-bold text-slate-800 block">
                          ক্লিক করে প্রেসক্রিপশনের ছবি নির্বাচন করুন
                        </span>
                        <span className="text-[11px] text-slate-500 block mt-0.5">
                          জেপিজি, পিএনজি বা পিডিএফ (সর্বোচ্চ ১০ এমবি)
                        </span>
                      </div>
                    )}

                    {!fileName && (
                      <div className="mt-1.5 text-right">
                        <button
                          type="button"
                          onClick={handleSampleUpload}
                          className="text-[10px] text-sky-700 font-semibold hover:underline cursor-pointer"
                        >
                          + ডেমো স্যাম্পল প্রেসক্রিপশন দিয়ে টেস্ট করুন
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Customer Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center gap-1">
                        <User className="size-3.5 text-slate-400" />
                        <span>আপনার নাম *</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="নাম লিখুন"
                        className="w-full h-9 px-3 rounded-sm border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-600"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center gap-1">
                        <Phone className="size-3.5 text-slate-400" />
                        <span>মোবাইল নম্বর *</span>
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="০১৭১২-৩৪৫৬৭৮"
                        className="w-full h-9 px-3 rounded-sm border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-600 block mb-1 flex items-center gap-1">
                      <Mail className="size-3.5 text-slate-400" />
                      <span>ইমেইল (ঐচ্ছিক)</span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="কোট ও ইনভয়েসের জন্য (ঐচ্ছিক)"
                      className="w-full h-9 px-3 rounded-sm border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-600"
                    />
                  </div>

                  {/* Delivery Preference (Standard vs Express) */}
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5 flex items-center gap-1">
                      <Clock className="size-3.5 text-sky-600" />
                      <span>পছন্দের ডেলিভারি সময় (Outline 3.খ.2) *</span>
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <div
                        onClick={() => setDeliveryType("express")}
                        className={`p-2.5 rounded-sm border cursor-pointer select-none text-xs transition-all ${
                          deliveryType === "express"
                            ? "border-sky-600 bg-sky-50 text-slate-900 font-bold shadow-2xs"
                            : "border-slate-200 bg-white text-slate-600"
                        }`}
                      >
                        <span className="block font-bold">Express Delivery</span>
                        <span className="text-[10px] text-slate-500">জরুরি (৩০-৪৫ মিনিট)</span>
                      </div>

                      <div
                        onClick={() => setDeliveryType("standard")}
                        className={`p-2.5 rounded-sm border cursor-pointer select-none text-xs transition-all ${
                          deliveryType === "standard"
                            ? "border-sky-600 bg-sky-50 text-slate-900 font-bold shadow-2xs"
                            : "border-slate-200 bg-white text-slate-600"
                        }`}
                      >
                        <span className="block font-bold">Standard Delivery</span>
                        <span className="text-[10px] text-slate-500">সাশ্রয়ী (বিকেলের ব্যাচ)</span>
                      </div>
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="text-xs font-semibold text-slate-600 block mb-1">
                      অতিরিক্ত নির্দেশনা / নোট (ঐচ্ছিক)
                    </label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="যেমন: কোনো বিশেষ ব্র্যান্ড বা পাওয়ারের তথ্য"
                      className="w-full h-9 px-3 rounded-sm border border-slate-200 bg-white text-xs text-slate-900 focus:outline-none focus:border-sky-600 focus:ring-1 focus:ring-sky-600"
                    />
                  </div>

                  {/* Submit CTA */}
                  <div className="pt-2">
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full h-11 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs sm:text-sm rounded-sm shadow-xs cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>প্রেসক্রিপশন কোটের জন্য পাঠান</span>
                      <ArrowRight className="size-4" />
                    </Button>
                  </div>
                </form>
              )}

              {/* METHOD 2: WHATSAPP DIRECT (Outline 3.খ.1) */}
              {activeTab === "whatsapp" && (
                <div className="space-y-4 text-center py-2">
                  <div className="size-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto shadow-xs">
                    <MessageSquare className="size-7" />
                  </div>

                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-slate-900">
                      হোয়াটসঅ্যাপে সরাসরি প্রেসক্রিপশন পাঠান
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 max-w-sm mx-auto leading-relaxed">
                      আমাদের অফিশিয়াল হোয়াটসঅ্যাপ নম্বরে (<strong className="font-mono text-emerald-800">01912-345678</strong>) প্রেসক্রিপশনের ছবি পাঠালে ফার্মাসিস্ট তাৎক্ষণিক ওষুধের প্রাপ্যতা ও ১০% ছাড়সহ কাস্টম কোট জানিয়ে দেবে।
                    </p>
                  </div>

                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-sm text-left text-xs space-y-2">
                    <div className="flex items-center gap-2 text-slate-800 font-semibold">
                      <ShieldCheck className="size-4 text-emerald-600 shrink-0" />
                      <span>সরকারি সনদপ্রাপ্ত এ-গ্রেড ফার্মাসিস্ট যাচাইকরণ</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-800 font-semibold">
                      <Clock className="size-4 text-emerald-600 shrink-0" />
                      <span>গড় রেসপন্স সময়: মাত্র ২ মিনিট</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-800 font-semibold">
                      <Percent className="size-4 text-emerald-600 shrink-0" />
                      <span>প্রতিটি প্রেসক্রিপশন অর্ডারে ফ্ল্যাট ১০% ডিসকাউন্ট</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-sm shadow-xs inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <MessageSquare className="size-4" />
                      <span>হোয়াটসঅ্যাপে চ্যাট শুরু করুন (01912-345678)</span>
                      <ArrowRight className="size-4" />
                    </a>
                  </div>
                </div>
              )}
            </>
          ) : (
            /* REALISTIC CONFIRMATION & REVIEW SCREEN */
            <div className="space-y-4 text-center py-2 animate-in fade-in duration-200">
              <div className="size-14 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="size-8" />
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2 py-0.5 rounded-sm">
                  প্রেসক্রিপশন সফলভাবে জমা হয়েছে
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mt-1">
                  আপনার রিকোয়েস্ট আইডি: {quoteId}
                </h3>
                <p className="text-xs text-slate-600 mt-2 max-w-sm mx-auto leading-relaxed">
                  ধন্যবাদ! আমাদের রেজিস্টার্ড ফার্মাসিস্ট টিম আপনার প্রেসক্রিপশনটি রিভিউ করছে। কিছুক্ষণের মধ্যেই আপনার নম্বরে (<strong className="font-mono text-slate-900">{phone}</strong>) কল বা মেসেজ করে ওষুধের তালিকা ও মোট বিল জানিয়ে দেওয়া হবে।
                </p>
              </div>

              {/* Order Request Summary Card */}
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-sm text-left text-xs space-y-2 text-slate-600">
                <div className="flex items-center justify-between pb-1.5 border-b border-slate-200/80">
                  <span className="font-bold text-slate-800">প্রেসক্রিপশন রিকোয়েস্ট সারসংক্ষেপ:</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-xs bg-sky-100 text-sky-800">
                    ১০% ছাড় প্রযোজ্য
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">গ্রাহকের নাম:</span>
                  <span className="font-semibold text-slate-800">{name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">মোবাইল নম্বর:</span>
                  <span className="font-semibold text-slate-800 font-mono">{phone}</span>
                </div>
                {email && (
                  <div className="flex justify-between">
                    <span className="text-slate-500">ইমেইল:</span>
                    <span className="font-semibold text-slate-800">{email}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-500">সংযুক্ত ফাইল:</span>
                  <span className="font-semibold text-sky-700 truncate max-w-[200px]">
                    {fileName || "doctor_prescription.jpg"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">পছন্দের ডেলিভারি:</span>
                  <span className="font-semibold text-slate-800">
                    {deliveryType === "express" ? "Express (৩০-৪৫ মিনিট)" : "Standard (বিকেলের ব্যাচ)"}
                  </span>
                </div>
                {notes && (
                  <div className="pt-1.5 text-[11px] text-slate-500 border-t border-slate-200/60">
                    নির্দেশনা: {notes}
                  </div>
                )}
              </div>

              <div className="pt-2">
                <Button
                  onClick={handleResetAndClose}
                  className="w-full h-10 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-sm cursor-pointer"
                >
                  ঠিক আছে, বন্ধ করুন
                </Button>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default PrescriptionOrderModal;
