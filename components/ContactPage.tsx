"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Send, CheckCircle2 } from "lucide-react";
import Image from "next/image"; // ✅ Ajout de Next.js Image
import { ModernFooter } from "./ModernFooter";
export function ContactPage() {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        nom: "",
        prenom: "",
        email: "",
        telephone: "",
        message: "",
      });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-white w-full py-20 md:py-24 lg:py-28">
        <div className="px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left - Title and Description */}
            <div>
              <h1 className="font-['Rethink_Sans:Regular',sans-serif] font-normal leading-[1.1] text-[40px] md:text-[56px] lg:text-[64px] xl:text-[72px] text-[#0c0c0c] mb-6">
                Contactez-nous
              </h1>
              <p className="font-['Outfit',sans-serif] leading-[1.7] text-[16px] md:text-[17px] lg:text-[18px] text-[#0c0c0c]/70 max-w-lg">
                Notre équipe est à votre écoute pour répondre à toutes vos
                questions et vous accompagner dans votre parcours beauté.
              </p>
            </div>

            {/* Right - Beautiful Image */}
            <div className="relative h-[400px] md:h-[500px] lg:h-[600px] rounded-sm overflow-hidden shadow-sm">
              {/* ✅ Remplacement de img par Image Next.js */}
              <Image
                src="https://images.unsplash.com/photo-1700142360825-d21edc53c8db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBjbGluaWMlMjBzcGElMjBlbGVnYW50fGVufDF8fHx8MTc2MjYwNDExN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Elegant beauty clinic"
                fill
                className="object-cover"
                priority
              />
              {/* ✅ Correction de la classe Tailwind */}
              <div className="absolute inset-0 bg-linear-to-t from-[#0c0c0c]/10 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full py-12 md:py-16 lg:py-20 bg-[#f4e7dc]">
        <div className="px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-start">
            {/* Contact Form */}
            <div className="flex flex-col h-full">
              <h2 className="font-['Rethink_Sans:Regular',sans-serif] font-normal leading-[1.2] text-[28px] md:text-[32px] lg:text-[36px] text-[#0c0c0c] mb-8">
                Envoyez-nous un message
              </h2>

              {isSubmitted ? (
                <div className="bg-white p-12 rounded-sm flex flex-col items-center justify-center text-center min-h-[400px] border border-[#0c0c0c]/5 flex-1">
                  <div className="w-20 h-20 bg-[#f4e7dc] rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2
                      className="w-10 h-10 text-[#609579]"
                      strokeWidth={1.5}
                    />
                  </div>
                  <h3 className="font-['Rethink_Sans:Regular',sans-serif] text-[26px] text-[#0c0c0c] mb-3">
                    Message envoyé !
                  </h3>
                  <p className="font-['Outfit',sans-serif] text-[16px] text-[#0c0c0c]/60 max-w-sm">
                    Nous vous répondrons dans les plus brefs délais.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6 flex-1">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="nom"
                        className="block font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]/70 mb-2.5"
                      >
                        Nom *
                      </label>
                      <input
                        type="text"
                        id="nom"
                        name="nom"
                        required
                        value={formData.nom}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 bg-white border border-[#0c0c0c]/10 rounded-sm focus:outline-none focus:border-[#e1746a] focus:bg-white transition-all font-['Outfit',sans-serif] text-[15px] placeholder:text-[#0c0c0c]/30"
                        placeholder="Votre nom"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="prenom"
                        className="block font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]/70 mb-2.5"
                      >
                        Prénom *
                      </label>
                      <input
                        type="text"
                        id="prenom"
                        name="prenom"
                        required
                        value={formData.prenom}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 bg-white border border-[#0c0c0c]/10 rounded-sm focus:outline-none focus:border-[#e1746a] focus:bg-white transition-all font-['Outfit',sans-serif] text-[15px] placeholder:text-[#0c0c0c]/30"
                        placeholder="Votre prénom"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]/70 mb-2.5"
                    >
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 bg-white border border-[#0c0c0c]/10 rounded-sm focus:outline-none focus:border-[#e1746a] focus:bg-white transition-all font-['Outfit',sans-serif] text-[15px] placeholder:text-[#0c0c0c]/30"
                      placeholder="votre@email.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="telephone"
                      className="block font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]/70 mb-2.5"
                    >
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      id="telephone"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 bg-white border border-[#0c0c0c]/10 rounded-sm focus:outline-none focus:border-[#e1746a] focus:bg-white transition-all font-['Outfit',sans-serif] text-[15px] placeholder:text-[#0c0c0c]/30"
                      placeholder="+33 1 23 45 67 89"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-['Outfit',sans-serif] text-[14px] text-[#0c0c0c]/70 mb-2.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 bg-white border border-[#0c0c0c]/10 rounded-sm focus:outline-none focus:border-[#e1746a] focus:bg-white transition-all font-['Outfit',sans-serif] text-[15px] resize-none placeholder:text-[#0c0c0c]/30"
                      placeholder="Décrivez votre demande..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#e1746a] hover:bg-[#d0665a] transition-all px-8 py-4 font-['Outfit',sans-serif] text-[16px] text-white flex items-center gap-2.5 disabled:opacity-50 disabled:cursor-not-allowed rounded-sm shadow-sm hover:shadow-md"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Envoi en cours...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" strokeWidth={1.5} />
                        Envoyer le message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Contact Information */}
            <div className="flex flex-col h-full space-y-8">
              <div>
                <h2 className="font-['Rethink_Sans:Regular',sans-serif] font-normal leading-[1.2] text-[28px] md:text-[32px] lg:text-[36px] text-[#0c0c0c] mb-8">
                  Nos coordonnées
                </h2>

                <div className="space-y-6">
                  {/* Address */}
                  <div className="flex gap-5 items-start group">
                    <div className="w-14 h-14 bg-white rounded-sm flex items-center justify-center shrink-0 shadow-sm group-hover:shadow-md transition-shadow">
                      <MapPin
                        className="w-5 h-5 text-[#e1746a]"
                        strokeWidth={1.5}
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c] mb-2">
                        Adresse
                      </h3>
                      <p className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70 leading-[1.7]">
                        123 Avenue des Champs-Élysées
                        <br />
                        75008 Paris, France
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex gap-5 items-start group">
                    <div className="w-14 h-14 bg-white rounded-sm flex items-center justify-center shrink-0 shadow-sm group-hover:shadow-md transition-shadow">
                      <Phone
                        className="w-5 h-5 text-[#e1746a]"
                        strokeWidth={1.5}
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c] mb-2">
                        Téléphone
                      </h3>
                      <a
                        href="tel:+33142857373"
                        className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70 hover:text-[#e1746a] transition-colors"
                      >
                        +33 1 42 85 73 73
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex gap-5 items-start group">
                    <div className="w-14 h-14 bg-white rounded-sm flex items-center justify-center shrink-0 shadow-sm group-hover:shadow-md transition-shadow">
                      <Mail
                        className="w-5 h-5 text-[#e1746a]"
                        strokeWidth={1.5}
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-['Outfit',sans-serif] text-[17px] text-[#0c0c0c] mb-2">
                        Email
                      </h3>
                      <a
                        href="mailto:contact@eternalbeauty.fr"
                        className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70 hover:text-[#e1746a] transition-colors break-all"
                      >
                        contact@eternalbeauty.fr
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Info Card */}
              <div className="bg-white p-8 rounded-sm border border-[#0c0c0c]/5 flex-1 flex flex-col justify-center items-start">
                <h3 className="font-['Rethink_Sans:Regular',sans-serif] text-[24px] text-[#0c0c0c] mb-4">
                  Besoin d&apos;un rendez-vous urgent ?{" "}
                  {/* ✅ Échappement de l'apostrophe */}
                </h3>
                <p className="font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c]/70 mb-6 leading-[1.7]">
                  Pour toute urgence ou demande de rendez-vous dans les 48h,
                  appelez-nous directement. Notre équipe fera son maximum pour
                  vous recevoir rapidement.
                </p>
                <a
                  href="tel:+33142857373"
                  className="bg-[#e1746a] hover:bg-[#d0665a] transition-colors px-6 py-3.5 font-['Outfit',sans-serif] text-[15px] text-white inline-flex items-center gap-2 rounded-sm"
                >
                  <Phone className="w-4 h-4" strokeWidth={1.5} />
                  Appeler maintenant
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <ModernFooter />
    </div>
  );
}
