"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="w-full py-20 bg-[rgb(247,236,219)] text-[rgb(0,73,77)]">
      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* العنوان */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold mb-8"
        >
          من نحن
        </motion.h2>

        {/* الوصف */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-lg md:text-xl leading-relaxed max-w-3xl mx-auto"
        >
          <span className="font-bold">منصة دروسي</span> هي منصة تعليمية مختصة
          بالتدريس <span className="text-[rgb(241,190,26)]">أونلاين</span> عن
          بعد داخل وخارج سوريا. نعمل مع فريق من المدرسين ذوي خبرة كبيرة وشهادات
          تدريس معتمدة، يعتمدون أحدث الطرق المنهجية الصحيحة سواء داخل الصفوف أو
          عبر الإنترنت. يتميز كادرنا بخبرة عالية في التعامل مع الأطفال وتقديم
          المناهج الحديثة بشكل تفاعلي وممتع.
        </motion.p>

        {/* أيقونات توضيحية */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <span className="text-5xl">🎓</span>
            <h3 className="mt-4 font-bold text-xl">مدرسون خبراء</h3>
            <p className="mt-2 text-sm">
              نخبة من الأساتذة الحاصلين على شهادات تعليمية وخبرة طويلة.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <span className="text-5xl">💻</span>
            <h3 className="mt-4 font-bold text-xl">تعليم أونلاين</h3>
            <p className="mt-2 text-sm">
              دروس تفاعلية مباشرة عبر الإنترنت داخل وخارج سوريا.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-md p-6"
          >
            <span className="text-5xl">📚</span>
            <h3 className="mt-4 font-bold text-xl">أحدث المناهج</h3>
            <p className="mt-2 text-sm">
              مناهج تعليمية حديثة مصممة لتناسب الأطفال وتطوير مهاراتهم.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
