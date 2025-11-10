"use client";

import { motion, AnimatePresence } from "framer-motion"; // ✅ Correction de l'import
import { X, Check, Calendar, Clock, User, Mail, Phone, MessageSquare } from "lucide-react";
import { useState } from "react";

interface ModernBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ModernBookingModal({ isOpen, onClose }: ModernBookingModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    treatment: "",
    date: "",
    time: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Success animation then close
    setTimeout(() => {
      onClose();
      setStep(1);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        treatment: "",
        date: "",
        time: "",
        message: "",
      });
    }, 1500);
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const treatments = [
    "Épilation laser",
    "Détatouage",
    "Injections",
    "Soins visage",
    "Vitaminothérapie",
    "Massage",
  ];

  const timeSlots = [
    "09:00",
    "10:00",
    "11:00",
    "12:00",
    "14:00",
    "15:00",
    "16:00",
    "17:00",
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="bg-white max-w-2xl w-full max-h-[90vh] overflow-hidden shadow-2xl pointer-events-auto relative"
              onClick={(e: React.MouseEvent) => e.stopPropagation()} // ✅ Typage ajouté
            >
              {/* Close Button */}
              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="absolute right-6 top-6 z-10 w-10 h-10 rounded-full bg-[#0c0c0c]/5 hover:bg-[#0c0c0c]/10 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-[#0c0c0c]" />
              </motion.button>

              {/* Header */}
              <div className="bg-linear-to-br from-[#e1746a] to-[#ff9d78] p-8 md:p-10 text-white relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />

                <div className="relative z-10">
                  <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] mb-3 leading-tight">
                    Réserver un rendez-vous
                  </h2>
                  <p className="font-['Outfit',sans-serif] text-white/90 text-[15px]">
                    Étape {step} sur 3 - Prenez rendez-vous en quelques clics
                  </p>

                  {/* Progress Bar */}
                  <div className="flex gap-2 mt-6">
                    {[1, 2, 3].map((s) => (
                      <motion.div
                        key={s}
                        initial={{ width: 0 }}
                        animate={{ width: s <= step ? "100%" : "0%" }}
                        className="h-1.5 flex-1 bg-white/20 rounded-full overflow-hidden"
                      >
                        <motion.div
                          initial={{ x: "-100%" }}
                          animate={{ x: s <= step ? "0%" : "-100%" }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                          className="h-full bg-white rounded-full"
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Form Content */}
              <div className="p-8 md:p-10 overflow-y-auto max-h-[calc(90vh-250px)]">
                <form onSubmit={handleSubmit}>
                  <AnimatePresence mode="wait">
                    {/* Step 1 - Personal Info */}
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-6"
                      >
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-12 h-12 rounded-xl bg-linear-to-br from-[#e1746a] to-[#ff9d78] flex items-center justify-center">
                            <User className="w-6 h-6 text-white" />
                          </div>
                          <h3 className="font-['Rethink_Sans',sans-serif] text-[24px] text-[#0c0c0c]">
                            Vos informations
                          </h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <div>
                            <label htmlFor="firstName" className="font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]/70 block mb-2">
                              Prénom *
                            </label>
                            <input
                              id="firstName"
                              type="text"
                              required
                              value={formData.firstName}
                              onChange={(e) =>
                                setFormData({ ...formData, firstName: e.target.value })
                              }
                              className="w-full px-4 py-3.5 border-2 border-[#0c0c0c]/10 bg-white font-['Outfit',sans-serif] text-[15px] focus:outline-none focus:border-[#e1746a] transition-colors"
                              placeholder="Jean"
                            />
                          </div>
                          <div>
                            <label htmlFor="lastName" className="font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]/70 block mb-2">
                              Nom *
                            </label>
                            <input
                              id="lastName"
                              type="text"
                              required
                              value={formData.lastName}
                              onChange={(e) =>
                                setFormData({ ...formData, lastName: e.target.value })
                              }
                              className="w-full px-4 py-3.5 border-2 border-[#0c0c0c]/10 bg-white font-['Outfit',sans-serif] text-[15px] focus:outline-none focus:border-[#e1746a] transition-colors"
                              placeholder="Dupont"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="email" className="font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]/70 block mb-2 flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            Email *
                          </label>
                          <input
                            id="email"
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({ ...formData, email: e.target.value })
                            }
                            className="w-full px-4 py-3.5 border-2 border-[#0c0c0c]/10 bg-white font-['Outfit',sans-serif] text-[15px] focus:outline-none focus:border-[#e1746a] transition-colors"
                            placeholder="jean.dupont@email.com"
                          />
                        </div>

                        <div>
                          <label htmlFor="phone" className="font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]/70 block mb-2 flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            Téléphone *
                          </label>
                          <input
                            id="phone"
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) =>
                              setFormData({ ...formData, phone: e.target.value })
                            }
                            className="w-full px-4 py-3.5 border-2 border-[#0c0c0c]/10 bg-white font-['Outfit',sans-serif] text-[15px] focus:outline-none focus:border-[#e1746a] transition-colors"
                            placeholder="+33 1 23 45 67 89"
                          />
                        </div>
                      </motion.div>
                    )}

                    {/* Step 2 - Treatment Selection */}
                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-6"
                      >
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-12 h-12 rounded-xl bg-linear-to-br from-[#e1746a] to-[#ff9d78] flex items-center justify-center">
                            <Calendar className="w-6 h-6 text-white" />
                          </div>
                          <h3 className="font-['Rethink_Sans',sans-serif] text-[24px] text-[#0c0c0c]">
                            Détails du rendez-vous
                          </h3>
                        </div>

                        <div>
                          <label className="font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]/70 block mb-3">
                            Traitement souhaité *
                          </label>
                          <div className="grid grid-cols-2 gap-3">
                            {treatments.map((treatment) => (
                              <label
                                key={treatment}
                                className={`cursor-pointer p-4 border-2 transition-all hover:border-[#e1746a]/50 ${
                                  formData.treatment === treatment
                                    ? "border-[#e1746a] bg-[#e1746a]/5"
                                    : "border-[#0c0c0c]/10 bg-white"
                                }`}
                              >
                                <input
                                  type="radio"
                                  name="treatment"
                                  value={treatment}
                                  checked={formData.treatment === treatment}
                                  onChange={(e) =>
                                    setFormData({ ...formData, treatment: e.target.value })
                                  }
                                  className="sr-only"
                                  required
                                />
                                <div className="flex items-center justify-between">
                                  <span className="font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]">
                                    {treatment}
                                  </span>
                                  {formData.treatment === treatment && (
                                    <Check className="w-5 h-5 text-[#e1746a]" />
                                  )}
                                </div>
                              </label>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label htmlFor="date" className="font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]/70 block mb-2 flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            Date souhaitée *
                          </label>
                          <input
                            id="date"
                            type="date"
                            required
                            value={formData.date}
                            onChange={(e) =>
                              setFormData({ ...formData, date: e.target.value })
                            }
                            min={new Date().toISOString().split("T")[0]}
                            className="w-full px-4 py-3.5 border-2 border-[#0c0c0c]/10 bg-white font-['Outfit',sans-serif] text-[15px] focus:outline-none focus:border-[#e1746a] transition-colors"
                          />
                        </div>

                        <div>
                          <label className="font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]/70 block mb-3 flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            Heure préférée *
                          </label>
                          <div className="grid grid-cols-4 gap-2">
                            {timeSlots.map((time) => (
                              <label
                                key={time}
                                className={`cursor-pointer p-3 border-2 text-center transition-all hover:border-[#e1746a]/50 ${
                                  formData.time === time
                                    ? "border-[#e1746a] bg-[#e1746a]/5"
                                    : "border-[#0c0c0c]/10 bg-white"
                                }`}
                              >
                                <input
                                  type="radio"
                                  name="time"
                                  value={time}
                                  checked={formData.time === time}
                                  onChange={(e) =>
                                    setFormData({ ...formData, time: e.target.value })
                                  }
                                  className="sr-only"
                                  required
                                />
                                <span className="font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]">
                                  {time}
                                </span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {/* Step 3 - Message */}
                    {step === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-6"
                      >
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-12 h-12 rounded-xl bg-linear-to-br from-[#e1746a] to-[#ff9d78] flex items-center justify-center">
                            <MessageSquare className="w-6 h-6 text-white" />
                          </div>
                          <h3 className="font-['Rethink_Sans',sans-serif] text-[24px] text-[#0c0c0c]">
                            Message (optionnel)
                          </h3>
                        </div>

                        <div>
                          <label htmlFor="message" className="font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]/70 block mb-2">
                            Informations complémentaires
                          </label>
                          <textarea
                            id="message"
                            value={formData.message}
                            onChange={(e) =>
                              setFormData({ ...formData, message: e.target.value })
                            }
                            rows={8}
                            className="w-full px-4 py-3.5 border-2 border-[#0c0c0c]/10 bg-white font-['Outfit',sans-serif] text-[15px] focus:outline-none focus:border-[#e1746a] transition-colors resize-none"
                            placeholder="Partagez toute information qui pourrait nous aider à mieux vous servir : allergies, antécédents médicaux, questions spécifiques..."
                          />
                        </div>

                        {/* Summary */}
                        <div className="bg-[#e1746a]/5 p-6 border-l-4 border-[#e1746a]">
                          <h4 className="font-['Rethink_Sans',sans-serif] text-[18px] text-[#0c0c0c] mb-4">
                            Récapitulatif
                          </h4>
                          <div className="space-y-2 font-['Outfit',sans-serif] text-[14px]">
                            <p>
                              <span className="text-[#0c0c0c]/60">Nom : </span>
                              <span className="text-[#0c0c0c]">
                                {formData.firstName} {formData.lastName}
                              </span>
                            </p>
                            <p>
                              <span className="text-[#0c0c0c]/60">Email : </span>
                              <span className="text-[#0c0c0c]">{formData.email}</span>
                            </p>
                            <p>
                              <span className="text-[#0c0c0c]/60">Téléphone : </span>
                              <span className="text-[#0c0c0c]">{formData.phone}</span>
                            </p>
                            <p>
                              <span className="text-[#0c0c0c]/60">Traitement : </span>
                              <span className="text-[#0c0c0c]">{formData.treatment}</span>
                            </p>
                            <p>
                              <span className="text-[#0c0c0c]/60">Date & Heure : </span>
                              <span className="text-[#0c0c0c]">
                                {formData.date} à {formData.time}
                              </span>
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Navigation Buttons */}
                  <div className="flex gap-4 mt-8">
                    {step > 1 && (
                      <motion.button
                        type="button"
                        onClick={handleBack}
                        whileHover={{ scale: 1.02, x: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 px-6 py-4 border-2 border-[#0c0c0c]/20 text-[#0c0c0c] font-['Outfit',sans-serif] text-[15px] hover:bg-[#0c0c0c]/5 transition-colors"
                      >
                        Retour
                      </motion.button>
                    )}
                    {step < 3 ? (
                      <motion.button
                        type="button"
                        onClick={handleNext}
                        whileHover={{ scale: 1.02, x: 2 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 px-6 py-4 bg-linear-to-r from-[#e1746a] to-[#ff9d78] text-white font-['Outfit',sans-serif] text-[15px] hover:shadow-lg transition-all"
                      >
                        Suivant
                      </motion.button>
                    ) : (
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02, x: 2 }}
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 px-6 py-4 bg-linear-to-r from-[#e1746a] to-[#ff9d78] text-white font-['Outfit',sans-serif] text-[15px] hover:shadow-lg transition-all flex items-center justify-center gap-2"
                      >
                        <Check className="w-5 h-5" />
                        Confirmer la réservation
                      </motion.button>
                    )}
                  </div>
                </form>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}