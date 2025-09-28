"use client";

import { motion } from "framer-motion";

export default function CoursesSection() {
  const PRIMARY = "rgb(0,73,77)"; // #00494D
  const ACCENT = "rgb(241,190,26)"; // yellow
  const CREAM = "rgb(247,236,219)"; // light

  const grades = [
    { label: "KG1", stage: "kg" },
    { label: "KG2", stage: "kg" },
    { label: "KG3", stage: "kg" },
    { label: "1", stage: "prim" },
    { label: "2", stage: "prim" },
    { label: "3", stage: "prim" },
    { label: "4", stage: "prim" },
    { label: "5", stage: "prim" },
    { label: "6", stage: "prim" },
  ];

  const courses = [
    {
      title: "الرياضيات",
      emoji: "➗",
      desc: "أساسيات الحساب والتفكير المنطقي",
    },
    { title: "اللغة العربية", emoji: "📖", desc: "قراءة وكتابة وقواعد مبسطة" },
    {
      title: "اللغة الإنجليزية",
      emoji: "🗣️",
      desc: "مفردات ونطق وتمارين تفاعلية",
    },
    { title: "الحساب الذهني", emoji: "🧮", desc: "سرعة وذكاء في العمليات" },
    { title: "مكعب روبك", emoji: "🧊", desc: "خطوات الحل وتنمية التركيز" },
    { title: "ألعاب الذكاء", emoji: "🧠", desc: "ألغاز ممتعة لتنمية المهارات" },
  ];

  return (
    <section
      id="courses"
      className="relative py-20"
      style={{ backgroundColor: CREAM }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-extrabold"
            style={{ color: PRIMARY }}
          >
            حتى الصف السادس
            <span
              className="px-2 rounded-xl"
              style={{ backgroundColor: ACCENT, color: PRIMARY }}
            >
              KG1
            </span>{" "}
            دوراتنا للأطفال من{" "}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-4 text-lg md:text-xl opacity-90"
            style={{ color: PRIMARY }}
          >
            تعليم تفاعلي عن بعد داخل وخارج سوريا مع مدرسين خبراء ومناهج حديثة.
          </motion.p>

          {/* Stage badges */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <span
              className="px-3 py-1 rounded-full text-sm font-semibold"
              style={{ backgroundColor: PRIMARY, color: CREAM }}
            >
              رياض الأطفال (KG1–KG3)
            </span>
            <span
              className="px-3 py-1 rounded-full text-sm font-semibold border"
              style={{ borderColor: PRIMARY, color: PRIMARY }}
            >
              المرحلة الابتدائية (1–6)
            </span>
          </div>
        </div>

        {/* Timeline / Grades strip */}
        <div className="mt-12 relative">
          <div
            className="relative rounded-2xl p-4"
            style={{ backgroundColor: "white" }}
          >
            <div
              className="relative h-2 rounded-full overflow-hidden"
              style={{ backgroundColor: PRIMARY }}
            >
              {/* traveling glow */}
              <motion.span
                className="absolute top-0 bottom-0 w-40"
                style={{
                  background: `linear-gradient(90deg, transparent, ${ACCENT}, transparent)`,
                  filter: "blur(4px)",
                }}
                initial={{ x: "-20%" }}
                whileInView={{ x: "110%" }}
                viewport={{ once: false, amount: 0.4 }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
              />
            </div>
            <div className="mt-5 grid grid-cols-9 gap-2">
              {grades.map((g, idx) => (
                <motion.div
                  key={g.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="text-center"
                >
                  <div
                    className="mx-auto w-12 h-12 grid place-items-center rounded-full text-sm font-bold shadow"
                    style={{
                      backgroundColor: g.stage === "kg" ? ACCENT : PRIMARY,
                      color: g.stage === "kg" ? PRIMARY : CREAM,
                    }}
                  >
                    {g.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Courses grid */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ scale: 1.04 }}
              className="relative rounded-3xl p-[2px] shadow-xl"
              style={{
                background: `linear-gradient(135deg, ${PRIMARY}, ${ACCENT})`,
              }}
            >
              <div
                className="rounded-3xl h-full p-7 flex flex-col items-center text-center"
                style={{ backgroundColor: PRIMARY, color: CREAM }}
              >
                <motion.div
                  className="text-5xl"
                  initial={{ rotate: -6 }}
                  whileHover={{ rotate: 6 }}
                  transition={{ type: "spring", stiffness: 120, damping: 8 }}
                >
                  {c.emoji}
                </motion.div>
                <h3 className="mt-4 text-2xl font-extrabold">{c.title}</h3>
                <p className="mt-2 opacity-90">{c.desc}</p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
                  <span
                    className="px-2 py-1 rounded-full"
                    style={{ backgroundColor: CREAM, color: PRIMARY }}
                  >
                    مباشر + مسجل
                  </span>
                  <span
                    className="px-2 py-1 rounded-full border"
                    style={{ borderColor: CREAM }}
                  >
                    شهادات
                  </span>
                  <span
                    className="px-2 py-1 rounded-full border"
                    style={{ borderColor: CREAM }}
                  >
                    أنشطة تفاعلية
                  </span>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-6 px-5 py-2 rounded-xl font-bold"
                  style={{ backgroundColor: ACCENT, color: PRIMARY }}
                >
                  سجّل الآن
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA bottom */}
        <div className="mt-16 text-center">
          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="inline-block rounded-2xl px-8 py-3 font-extrabold shadow-xl"
            style={{ backgroundColor: ACCENT, color: PRIMARY }}
          >
            سجل طفلك الآن 🚀
          </motion.a>
        </div>
      </div>
    </section>
  );
}
