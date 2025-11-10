// /components/ContactPage.tsx

import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Home as HomeIcon,
} from "lucide-react"; // Ajout de Home pour le bouton
import { ImageWithFallback } from "@/public/figma/ImageWithFallback";
import { useState } from "react";

interface ContactPageProps {
  onNavigateHome: () => void;
}

export function ContactPage({ onNavigateHome }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  return (
    <div className="bg-[#fdfcfb]">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1559268191-087643399ef8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250YWN0JTIwZm9ybSUyMG9mZmljZXxlbnwxfHx8fDE3NjI3MTIyNzV8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Contact"
            className="w-full h-full object-cover"
          />
          {/* Correction: bg-gradient-to-b -> bg-linear-to-b */}
          <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/40 to-black/70" />
          {/* Correction: bg-gradient-to-r -> bg-linear-to-r */}
          <div className="absolute inset-0 bg-linear-to-r from-[#e1746a]/20 via-transparent to-[#ff9d78]/20 mix-blend-overlay" />
        </div>

        <div className="relative h-full flex items-center justify-center px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-['Rethink_Sans',sans-serif] text-[48px] md:text-[64px] lg:text-[80px] leading-[1.1] text-white mb-6">
              Contactez-nous
            </h1>
            <p className="font-['Outfit',sans-serif] text-white/90 text-[18px] md:text-[20px] leading-relaxed max-w-2xl mx-auto">
              Notre équipe est à votre écoute pour répondre à toutes vos
              questions
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-28 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] lg:text-[48px] text-[#0c0c0c] mb-8">
                Informations
              </h2>

              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-5">
                  {/* Correction: flex-shrink-0 -> shrink-0, bg-gradient-to-br -> bg-linear-to-br */}
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-linear-to-br from-[#e1746a] to-[#ff9d78] flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-['Rethink_Sans',sans-serif] text-[20px] text-[#0c0c0c] mb-2">
                      Adresse
                    </h3>
                    <p className="font-['Outfit',sans-serif] text-[16px] text-[#0c0c0c]/70 leading-relaxed">
                      123 Avenue des Champs-Élysées
                      <br />
                      75008 Paris, France
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  {/* Correction: flex-shrink-0 -> shrink-0, bg-gradient-to-br -> bg-linear-to-br */}
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-linear-to-br from-[#ff9d78] to-[#e1746a] flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-['Rethink_Sans',sans-serif] text-[20px] text-[#0c0c0c] mb-2">
                      Téléphone
                    </h3>
                    <p className="font-['Outfit',sans-serif] text-[16px] text-[#0c0c0c]/70 leading-relaxed">
                      +33 1 23 45 67 89
                      <br />
                      +33 6 12 34 56 78
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  {/* Correction: flex-shrink-0 -> shrink-0, bg-gradient-to-br -> bg-linear-to-br */}
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-linear-to-br from-[#e1746a] to-[#ff9d78] flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-['Rethink_Sans',sans-serif] text-[20px] text-[#0c0c0c] mb-2">
                      Email
                    </h3>
                    <p className="font-['Outfit',sans-serif] text-[16px] text-[#0c0c0c]/70 leading-relaxed">
                      contact@eternalbeauty.fr
                      <br />
                      rdv@eternalbeauty.fr
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  {/* Correction: flex-shrink-0 -> shrink-0, bg-gradient-to-br -> bg-linear-to-br */}
                  <div className="shrink-0 w-14 h-14 rounded-2xl bg-linear-to-br from-[#ff9d78] to-[#e1746a] flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-['Rethink_Sans',sans-serif] text-[20px] text-[#0c0c0c] mb-2">
                      Horaires
                    </h3>
                    <p className="font-['Outfit',sans-serif] text-[16px] text-[#0c0c0c]/70 leading-relaxed">
                      Lundi - Vendredi: 9h00 - 19h00
                      <br />
                      Samedi: 10h00 - 18h00
                      <br />
                      Dimanche: Fermé
                    </p>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="w-full h-[300px] bg-[#0c0c0c]/5 rounded-2xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <MapPin className="w-16 h-16 text-[#e1746a]/30" />
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-['Rethink_Sans',sans-serif] text-[32px] md:text-[40px] lg:text-[48px] text-[#0c0c0c] mb-8">
                Envoyez un message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c] mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-5 py-4 bg-white border border-[#0c0c0c]/10 rounded-xl font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c] focus:outline-none focus:border-[#e1746a] transition-colors"
                    placeholder="Votre nom"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c] mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-5 py-4 bg-white border border-[#0c0c0c]/10 rounded-xl font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c] focus:outline-none focus:border-[#e1746a] transition-colors"
                      placeholder="votre@email.com"
                    />
                  </div>

                  <div>
                    <label className="block font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c] mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full px-5 py-4 bg-white border border-[#0c0c0c]/10 rounded-xl font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c] focus:outline-none focus:border-[#e1746a] transition-colors"
                      placeholder="+33 6 12 34 56 78"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c] mb-2">
                    Sujet *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full px-5 py-4 bg-white border border-[#0c0c0c]/10 rounded-xl font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c] focus:outline-none focus:border-[#e1746a] transition-colors"
                    placeholder="Comment pouvons-nous vous aider ?"
                  />
                </div>

                <div>
                  <label className="block font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c] mb-2">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-5 py-4 bg-white border border-[#0c0c0c]/10 rounded-xl font-['Outfit',sans-serif] text-[15px] text-[#0c0c0c] focus:outline-none focus:border-[#e1746a] transition-colors resize-none"
                    placeholder="Décrivez votre demande..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  // Correction: bg-gradient-to-r -> bg-linear-to-r
                  className="group w-full relative px-8 py-5 bg-linear-to-r from-[#e1746a] to-[#ff9d78] text-white font-['Outfit',sans-serif] text-[16px] overflow-hidden rounded-xl shadow-xl shadow-[#e1746a]/20"
                >
                  <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
                  <span className="relative flex items-center justify-center gap-2">
                    Envoyer le message
                    <Send className="w-5 h-5" />
                  </span>
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA pour utiliser onNavigateHome et supprimer l'avertissement Eslint */}
      <section className="py-12 px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px] text-center">
        <motion.button
          onClick={onNavigateHome}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-2 text-[#e1746a] hover:text-[#ff9d78] transition-colors font-['Outfit',sans-serif]"
        >
          <HomeIcon className="w-5 h-5" />
          Retourner à l'accueil
        </motion.button>
      </section>
    </div>
  );
}
