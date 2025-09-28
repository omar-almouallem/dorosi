"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function HowToRegister() {
  const steps = [
    {
      title: "تواصل معنا عبر واتس آب",
      desc: "أرسل رسالة على رقمنا وسيتم الرد مباشرة.",
      icon: "💬",
    },
    {
      title: "حدد موعد الدرس",
      desc: "مننسق معك الوقت المناسب عبر تطبيق زووم.",
      icon: "📅",
    },
    {
      title: "ابدأ التعلم",
      desc: "بتدخل على الدرس المباشر وبتبلش تتعلم معنا 🎉",
      icon: "🎓",
    },
  ];

  return (
    <section className="relative w-full py-20 bg-cream">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-12">
        {/* Left side - steps */}
        <div className="flex-1 space-y-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl font-extrabold text-primary mb-8"
          >
            كيف بتسجّل معنا؟ 🤔
          </motion.h2>

          <div className="space-y-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="flex items-start gap-4 p-4 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition"
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="text-4xl"
                >
                  {step.icon}
                </motion.div>
                <div>
                  <h3 className="text-xl font-bold text-primary">
                    {step.title}
                  </h3>
                  <p className="text-gray-700">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right side - image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="flex-1 flex justify-center"
        >
          <div className="relative w-[350px] h-[350px] md:w-[450px] md:h-[450px]">
            <Image
              src="/x.webp"
              alt="طفل يتعلم أونلاين"
              fill
              className="object-contain drop-shadow-2xl rounded-3xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
