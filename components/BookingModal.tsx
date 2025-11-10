"use client";
import { X } from "lucide-react";
import { useState } from "react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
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

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Demande de réservation envoyée ! Nous vous contactons sous 24h.");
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
  };

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="bg-[#f4e7dc] max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-lg relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 hover:bg-black/5 rounded-full transition-colors"
          aria-label="Fermer"
        >
          <X className="w-6 h-6 text-[#0c0c0c]" />
        </button>

        <div className="p-8 md:p-12">
          <div className="mb-8">
            <h2 className="font-['Rethink_Sans:Regular',sans-serif] text-[#0c0c0c] mb-2">
              Réserver un rendez-vous
            </h2>
            <p className="font-['Outfit:Light',sans-serif] text-[#0c0c0c]">
              Étape {step} sur 3
            </p>
          </div>

          <div className="flex gap-2 mb-8">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-1 flex-1 rounded ${
                  s <= step ? "bg-[#e1746a]" : "bg-[#0c0c0c]/20"
                }`}
              />
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <div className="space-y-6">
                <h3 className="font-['Rethink_Sans:Regular',sans-serif] text-[#0c0c0c] mb-4">
                  Vos informations
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="font-['Outfit:Light',sans-serif] text-[#0c0c0c] block mb-2"
                    >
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
                      className="w-full px-4 py-3 border border-[#0c0c0c]/20 bg-white rounded focus:outline-none focus:border-[#e1746a]"
                      placeholder="Votre prénom"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lastName"
                      className="font-['Outfit:Light',sans-serif] text-[#0c0c0c] block mb-2"
                    >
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
                      className="w-full px-4 py-3 border border-[#0c0c0c]/20 bg-white rounded focus:outline-none focus:border-[#e1746a]"
                      placeholder="Votre nom"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="font-['Outfit:Light',sans-serif] text-[#0c0c0c] block mb-2"
                  >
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
                    className="w-full px-4 py-3 border border-[#0c0c0c]/20 bg-white rounded focus:outline-none focus:border-[#e1746a]"
                    placeholder="votre@email.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="font-['Outfit:Light',sans-serif] text-[#0c0c0c] block mb-2"
                  >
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
                    className="w-full px-4 py-3 border border-[#0c0c0c]/20 bg-white rounded focus:outline-none focus:border-[#e1746a]"
                    placeholder="+33 1 23 45 67 89"
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h3 className="font-['Rethink_Sans:Regular',sans-serif] text-[#0c0c0c] mb-4">
                  Choisir un traitement
                </h3>
                <div>
                  <label
                    htmlFor="treatment"
                    className="font-['Outfit:Light',sans-serif] text-[#0c0c0c] block mb-2"
                  >
                    Traitement désiré *
                  </label>
                  <select
                    id="treatment"
                    name="treatment"
                    required
                    value={formData.treatment}
                    onChange={(e) =>
                      setFormData({ ...formData, treatment: e.target.value })
                    }
                    className="w-full px-4 py-3 border border-[#0c0c0c]/20 bg-white rounded focus:outline-none focus:border-[#e1746a]"
                    aria-label="Sélectionnez un traitement"
                  >
                    <option value="">Sélectionnez un traitement</option>
                    <option value="epilations">Épilations</option>
                    <option value="detatouages">Détatouages</option>
                    <option value="injections">Injections</option>
                    <option value="vitaminotherapie">Vitaminothérapie</option>
                    <option value="massage">Massage</option>
                    <option value="soins">Soins</option>
                  </select>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="date"
                      className="font-['Outfit:Light',sans-serif] text-[#0c0c0c] block mb-2"
                    >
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
                      className="w-full px-4 py-3 border border-[#0c0c0c]/20 bg-white rounded focus:outline-none focus:border-[#e1746a]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="time"
                      className="font-['Outfit:Light',sans-serif] text-[#0c0c0c] block mb-2"
                    >
                      Heure préférée *
                    </label>
                    <select
                      id="time"
                      name="time"
                      required
                      value={formData.time}
                      onChange={(e) =>
                        setFormData({ ...formData, time: e.target.value })
                      }
                      className="w-full px-4 py-3 border border-[#0c0c0c]/20 bg-white rounded focus:outline-none focus:border-[#e1746a]"
                      aria-label="Sélectionnez une heure"
                    >
                      <option value="">Sélectionnez une heure</option>
                      <option value="09:00">09:00</option>
                      <option value="10:00">10:00</option>
                      <option value="11:00">11:00</option>
                      <option value="14:00">14:00</option>
                      <option value="15:00">15:00</option>
                      <option value="16:00">16:00</option>
                      <option value="17:00">17:00</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h3 className="font-['Rethink_Sans:Regular',sans-serif] text-[#0c0c0c] mb-4">
                  Message (optionnel)
                </h3>
                <div>
                  <label
                    htmlFor="message"
                    className="font-['Outfit:Light',sans-serif] text-[#0c0c0c] block mb-2"
                  >
                    Informations complémentaires
                  </label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    rows={6}
                    className="w-full px-4 py-3 border border-[#0c0c0c]/20 bg-white rounded focus:outline-none focus:border-[#e1746a] resize-none"
                    placeholder="Partagez toute information qui pourrait nous aider à mieux vous servir..."
                  />
                </div>
              </div>
            )}

            <div className="flex gap-4 mt-8">
              {step > 1 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="flex-1 px-6 py-3 border border-[#0c0c0c] text-[#0c0c0c] rounded hover:bg-[#0c0c0c]/5 transition-colors font-['Outfit:Light',sans-serif]"
                >
                  Retour
                </button>
              )}
              {step < 3 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex-1 px-6 py-3 bg-[#e1746a] text-white rounded hover:bg-[#d0665a] transition-colors font-['Outfit:Light',sans-serif]"
                >
                  Suivant
                </button>
              ) : (
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-[#e1746a] text-white rounded hover:bg-[#d0665a] transition-colors font-['Outfit:Light',sans-serif]"
                >
                  Confirmer la réservation
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
