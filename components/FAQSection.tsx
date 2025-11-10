"use client";

import { motion, AnimatePresence } from "framer-motion";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FAQ {
  question: string;
  reponse: string;
}

interface FAQSectionProps {
  faqData: FAQ[];
}

export function FAQSection({ faqData }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-linear-to-b from-[#f4e7dc] to-[#fdfcfb] w-full overflow-hidden relative py-24 md:py-32 lg:py-40">
      <div className="px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e1746a]/10 backdrop-blur-sm border border-[#e1746a]/20 mb-6">
            <div className="w-2 h-2 bg-[#e1746a] rounded-full animate-pulse" />
            <span className="font-['Outfit',sans-serif] text-[#e1746a] text-sm">
              Questions fréquentes
            </span>
          </div>
          <h2 className="font-['Rethink_Sans',sans-serif] leading-[1.05] text-[40px] md:text-[56px] lg:text-[68px] xl:text-[80px] text-[#0c0c0c] max-w-4xl">
            Vous avez des{" "}
            <span className="bg-linear-to-r from-[#e1746a] to-[#ff9d78] bg-clip-text text-transparent">
              questions ?
            </span>
          </h2>
          <p className="font-['Outfit',sans-serif] text-[16px] md:text-[17px] text-[#0c0c0c]/60 mt-6 max-w-2xl">
            Retrouvez les réponses aux questions les plus fréquentes sur nos
            traitements et notre approche médicale.
          </p>
        </motion.div>

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column - Stats/Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:sticky lg:top-24 lg:self-start"
          >
            <div className="bg-linear-to-br from-[#e1746a] to-[#ff9d78] p-8 md:p-10 text-white relative overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />

              <div className="relative z-10">
                <h3 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] mb-6 leading-tight">
                  Encore des questions ?
                </h3>
                <p className="font-['Outfit',sans-serif] text-white/90 text-[16px] leading-relaxed mb-8">
                  Notre équipe est à votre disposition pour répondre à toutes
                  vos interrogations et vous accompagner dans votre parcours
                  beauté.
                </p>

                {/* Contact Info */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <span className="font-['Outfit',sans-serif] text-[15px]">
                      +33 1 23 45 67 89
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <span className="font-['Outfit',sans-serif] text-[15px]">
                      contact@eternalbeauty.fr
                    </span>
                  </div>
                </div>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-white text-[#e1746a] px-8 py-4 font-['Outfit',sans-serif] hover:bg-white/90 transition-all shadow-lg"
                >
                  Prendre rendez-vous
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Right Column - FAQ Items */}
          <div className="space-y-4">
            {faqData.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="bg-white/60 backdrop-blur-sm border border-white/40 overflow-hidden"
              >
                {/* Question */}
                <button
                  onClick={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                  className="w-full flex items-center justify-between gap-4 p-6 md:p-7 text-left hover:bg-white/40 transition-colors group"
                >
                  <span className="font-['Rethink_Sans',sans-serif] text-[17px] md:text-[19px] text-[#0c0c0c] leading-tight flex-1">
                    {faq.question}
                  </span>

                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      openIndex === index
                        ? "bg-[#e1746a] text-white"
                        : "bg-[#e1746a]/10 text-[#e1746a] group-hover:bg-[#e1746a]/20"
                    }`}
                  >
                    {openIndex === index ? (
                      <Minus className="w-5 h-5" />
                    ) : (
                      <Plus className="w-5 h-5" />
                    )}
                  </motion.div>
                </button>

                {/* Answer */}
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 md:px-7 pb-6 md:pb-7 pt-0">
                        <div className="h-px bg-linear-to-r from-[#e1746a]/20 to-transparent mb-5" />
                        <p className="font-['Outfit',sans-serif] text-[15px] md:text-[16px] text-[#0c0c0c]/80 leading-relaxed">
                          {faq.reponse}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
