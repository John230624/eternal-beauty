"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Image from "next/image";

interface Testimonial {
  name: string;
  role: string;
  text: string;
  image: string;
}

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
  backgroundImage: string;
}

export function TestimonialsSection({
  testimonials,
  backgroundImage,
}: TestimonialsSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="bg-linear-to-b from-[#fdfcfb] to-[#f4e7dc] w-full overflow-hidden relative py-0">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px] lg:min-h-[800px]">
        {/* Left Side - Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full h-[400px] md:h-[500px] lg:h-full relative order-2 lg:order-1"
        >
          <div className="absolute inset-0 pointer-events-none">
            <Image
              alt="Testimonials"
              className="absolute max-w-none object-center object-cover size-full"
              src={backgroundImage}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
            />
            <div className="absolute bg-linear-to-r from-transparent via-transparent to-[#f4e7dc]/60 lg:to-[#f4e7dc]/80 inset-0" />
          </div>
        </motion.div>

        {/* Right Side - Testimonials */}
        <div className="w-full px-6 sm:px-8 md:px-12 lg:px-16 xl:px-20 flex flex-col justify-center py-16 md:py-20 lg:py-24 order-1 lg:order-2">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 md:mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e1746a]/10 backdrop-blur-sm border border-[#e1746a]/20 mb-6">
              <div className="w-2 h-2 bg-[#e1746a] rounded-full animate-pulse" />
              <span className="font-['Outfit',sans-serif] text-[#e1746a] text-sm">
                Témoignages
              </span>
            </div>

            <div className="flex items-start gap-6">
              <h2 className="font-['Rethink_Sans',sans-serif] leading-[1.05] text-[40px] md:text-[56px] lg:text-[68px] text-[#0c0c0c] flex-1">
                Ce que disent
                <br />
                <span className="bg-linear-to-r from-[#e1746a] to-[#ff9d78] bg-clip-text text-transparent">
                  nos clients
                </span>
              </h2>

              {/* Quote Icon */}
              <div className="hidden md:block">
                <div className="w-20 h-20 rounded-2xl bg-linear-to-br from-[#e1746a] to-[#ff9d78] flex items-center justify-center">
                  <Quote className="w-10 h-10 text-white" fill="currentColor" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Testimonial Content */}
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
              >
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: i * 0.1 }}
                    >
                      <svg
                        className="w-6 h-6 text-[#e1746a]"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </motion.div>
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="font-['Outfit',sans-serif] text-[18px] md:text-[20px] lg:text-[22px] leading-[1.7] text-[#0c0c0c]/80 relative">
                  <span className="absolute -left-4 -top-2 text-[#e1746a] text-6xl opacity-20 font-serif">
                    &quot;
                  </span>
                  {testimonials[currentIndex].text}
                  <span className="absolute -right-4 -bottom-8 text-[#e1746a] text-6xl opacity-20 font-serif">
                    &quot;
                  </span>
                </p>

                {/* Client Info */}
                <div className="flex gap-4 items-center pt-4">
                  <div className="relative shrink-0">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-[#e1746a]">
                      <Image
                        alt={testimonials[currentIndex].name}
                        className="w-full h-full object-cover"
                        src={testimonials[currentIndex].image}
                        width={64}
                        height={64}
                        placeholder="blur"
                        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                      />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#e1746a] rounded-full flex items-center justify-center">
                      <svg
                        className="w-3.5 h-3.5 text-white"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>

                  <div>
                    <p className="font-['Outfit',sans-serif] text-[18px] md:text-[19px] text-[#0c0c0c]">
                      {testimonials[currentIndex].name}
                    </p>
                    <p className="font-['Outfit',sans-serif] text-[14px] md:text-[15px] text-[#0c0c0c]/60">
                      {testimonials[currentIndex].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center gap-4 mt-12">
              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className="group"
                    aria-label={`Voir le témoignage ${index + 1}`}
                  >
                    <div
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        index === currentIndex
                          ? "w-8 bg-linear-to-r from-[#e1746a] to-[#ff9d78]"
                          : "w-6 bg-[#0c0c0c]/20 group-hover:bg-[#0c0c0c]/40"
                      }`}
                    />
                  </button>
                ))}
              </div>

              {/* Arrow Buttons */}
              <div className="flex gap-2 ml-auto">
                <motion.button
                  onClick={prevTestimonial}
                  whileHover={{ scale: 1.1, x: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-full border-2 border-[#e1746a]/30 flex items-center justify-center text-[#e1746a] hover:bg-[#e1746a] hover:text-white transition-all duration-300"
                  aria-label="Témoignage précédent"
                >
                  <ChevronLeft className="w-5 h-5" />
                </motion.button>
                <motion.button
                  onClick={nextTestimonial}
                  whileHover={{ scale: 1.1, x: 2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-full border-2 border-[#e1746a]/30 flex items-center justify-center text-[#e1746a] hover:bg-[#e1746a] hover:text-white transition-all duration-300"
                  aria-label="Témoignage suivant"
                >
                  <ChevronRight className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
