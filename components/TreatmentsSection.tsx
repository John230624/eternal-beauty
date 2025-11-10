import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

// Counter Animation Component
function AnimatedCounter({
  end,
  suffix = "",
  duration = 2000,
  delay = 0,
}: {
  end: number;
  suffix?: string;
  duration?: number;
  delay?: number;
}) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (hasAnimated) return;

    const timeout = setTimeout(() => {
      setHasAnimated(true);
      const startTime = Date.now();
      const endTime = startTime + duration;

      const updateCounter = () => {
        const now = Date.now();
        const progress = Math.min((now - startTime) / duration, 1);

        // Easing function for smooth deceleration
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.floor(easeOutQuart * end);

        setCount(current);

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          setCount(end);
        }
      };

      requestAnimationFrame(updateCounter);
    }, delay);

    return () => clearTimeout(timeout);
  }, [end, duration, delay, hasAnimated]);

  return (
    <>
      {count}
      {suffix}
    </>
  );
}

export function TreatmentsSection({
  onNavigateTreatment,
}: {
  onNavigateTreatment?: (page: string) => void;
}) {
  const treatments = [
    {
      title: "Épilation laser",
      image:
        "https://images.unsplash.com/photo-1700760933574-9f0f4ea9aa3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXNlciUyMGhhaXIlMjByZW1vdmFsfGVufDF8fHx8MTc2MjM5ODQ5OXww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Technologie laser de pointe pour une peau douce et lisse",
      gradient: "from-[#e1746a]/80 to-transparent",
      span: "md:col-span-3 md:row-span-2",
      page: "epilation-laser",
    },
    {
      title: "Injections",
      image:
        "https://images.unsplash.com/photo-1687869486538-37594fa3e94d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNpYWwlMjBpbmplY3Rpb24lMjBhZXN0aGV0aWN8ZW58MXx8fHwxNzYyNDIyMzUwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Résultats naturels avec acide hyaluronique et botox",
      gradient: "from-[#609579]/80 to-transparent",
      span: "md:col-span-3",
      page: "injections",
    },
    {
      title: "Détatouage",
      image:
        "https://images.unsplash.com/photo-1753260724749-25110c0ce91c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXR0b28lMjByZW1vdmFsJTIwbGFzZXJ8ZW58MXx8fHwxNzYyNDIyMzQ5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Effacement progressif et sécurisé de vos tatouages",
      gradient: "from-[#ff9d78]/80 to-transparent",
      span: "md:col-span-3",
      page: "detatouage",
    },
    {
      title: "Soins visage",
      image:
        "https://images.unsplash.com/photo-1684014286330-ddbeb4a40c92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWNpYWwlMjBza2luY2FyZSUyMHRyZWF0bWVudHxlbnwxfHx8fDE3NjIzOTIwNTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Protocoles personnalisés pour une peau éclatante",
      gradient: "from-[#e1746a]/80 to-transparent",
      span: "md:col-span-2",
      page: "soins-visage",
    },
    {
      title: "Vitaminothérapie",
      image:
        "https://images.unsplash.com/photo-1729544015876-ea9b1cf1f1a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXRhbWluJTIwdGhlcmFweSUyMHdlbGxuZXNzfGVufDF8fHx8MTc2MjQyMjM1MHww&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Boost d'énergie et de vitalité par perfusion IV",
      gradient: "from-[#ff9d78]/80 to-transparent",
      span: "md:col-span-2",
      page: "vitaminotherapie",
    },
    {
      title: "Massage",
      image:
        "https://images.unsplash.com/photo-1745327883508-b6cd32e5dde5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjBtYXNzYWdlJTIwdGhlcmFweXxlbnwxfHx8fDE3NjI0MDk3Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Détente absolue et bien-être thérapeutique",
      gradient: "from-[#609579]/80 to-transparent",
      span: "md:col-span-2",
      page: "massage",
    },
  ];

  return (
    <section className="bg-[#fdfcfb] w-full overflow-hidden relative py-24 md:py-32 lg:py-40">
      <div className="px-6 sm:px-8 md:px-10 lg:px-12 xl:px-16 2xl:px-[200px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20 md:mb-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e1746a]/10 backdrop-blur-sm border border-[#e1746a]/20 mb-6">
            <div className="w-2 h-2 bg-[#e1746a] rounded-full animate-pulse" />
            <span className="font-['Outfit',sans-serif] text-[#e1746a] text-sm">
              Nos services
            </span>
          </div>
          <h2 className="font-['Rethink_Sans',sans-serif] leading-[1.05] text-[40px] md:text-[56px] lg:text-[68px] xl:text-[80px] text-[#0c0c0c] mb-6">
            Nos traitements
          </h2>
          <p className="font-['Outfit',sans-serif] leading-[1.7] text-[#0c0c0c]/60 text-[17px] md:text-[18px] max-w-2xl">
            Des solutions personnalisées pour révéler votre beauté naturelle
            avec des technologies médicales de dernière génération
          </p>
        </motion.div>

        {/* Bento Grid - Asymmetric Layout */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5 md:gap-6 auto-rows-[280px] md:auto-rows-[320px]">
          {treatments.map((treatment, index) => (
            <motion.a
              key={index}
              href="#"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className={`${treatment.span} relative overflow-hidden group cursor-pointer rounded-2xl`}
              onClick={() =>
                onNavigateTreatment && onNavigateTreatment(treatment.page)
              }
            >
              {/* Image */}
              <div className="absolute inset-0">
                <motion.img
                  alt={treatment.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  src={treatment.image}
                />
              </div>

              {/* Gradient Overlay */}
              <div
                className={`absolute inset-0 bg-linear-to-t ${treatment.gradient} via-black/40 to-black/20`}
              />

              {/* Content */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
                {/* Top Badge */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                  className="self-start"
                >
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-xl border border-white/20 text-white text-xs font-['Outfit',sans-serif] tracking-wide">
                    TRAITEMENT PREMIUM
                  </div>
                </motion.div>

                {/* Bottom Content */}
                <div>
                  <h3 className="font-['Rethink_Sans',sans-serif] text-white text-[28px] md:text-[32px] lg:text-[36px] mb-3 leading-tight">
                    {treatment.title}
                  </h3>
                  <p className="font-['Outfit',sans-serif] text-white/90 text-[14px] md:text-[15px] mb-6 leading-relaxed">
                    {treatment.description}
                  </p>

                  {/* CTA Button */}
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white/95 backdrop-blur-sm text-[#0c0c0c] font-['Outfit',sans-serif] text-[14px] group/btn"
                  >
                    <span>Découvrir</span>
                    <ArrowUpRight className="w-4 h-4 group-hover/btn:rotate-45 transition-transform duration-300" />
                  </motion.div>
                </div>
              </div>

              {/* Shine Effect on Hover */}
              <motion.div
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent pointer-events-none"
              />

              {/* Border Glow on Hover */}
              <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/30 transition-all duration-500" />
            </motion.a>
          ))}
        </div>

        {/* Stats Section with Animated Counters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 py-16 border-t border-[#0c0c0c]/10"
        >
          {[
            { number: 10, suffix: "+", label: "Années d'expertise" },
            { number: 500, suffix: "+", label: "Clients satisfaits" },
            { number: 98, suffix: "%", label: "Taux de satisfaction" },
            { number: 15, suffix: "+", label: "Traitements proposés" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center group cursor-default"
            >
              <motion.div
                className="font-['Rethink_Sans',sans-serif] text-[40px] md:text-[52px] lg:text-[64px] bg-linear-to-r from-[#e1746a] to-[#ff9d78] bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300"
                whileInView={{ scale: [0.8, 1.1, 1] }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
              >
                <AnimatedCounter
                  end={stat.number}
                  suffix={stat.suffix}
                  duration={2000}
                  delay={index * 100}
                />
              </motion.div>
              <p className="font-['Outfit',sans-serif] text-[14px] md:text-[15px] text-[#0c0c0c]/60 group-hover:text-[#0c0c0c] transition-colors">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
