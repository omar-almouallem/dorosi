"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const courses = [
  {
    id: 1,
    title: "الرياضيات",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    img: "https://picsum.photos/500/300?random=1",
  },
  {
    id: 2,
    title: "اللغة العربية",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    img: "https://picsum.photos/500/300?random=2",
  },
  {
    id: 3,
    title: "اللغة الإنجليزية",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    img: "https://picsum.photos/500/300?random=3",
  },
  {
    id: 4,
    title: "الحساب الذهني",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    img: "https://picsum.photos/500/300?random=4",
  },
  {
    id: 5,
    title: "مكعب الروبك",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    img: "https://picsum.photos/500/300?random=5",
  },
  {
    id: 6,
    title: "ألعاب الذكاء",
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    img: "https://picsum.photos/500/300?random=6",
  },
];

export default function CoursesVideoSection() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="relative py-20 bg-[#F7ECDB]">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-extrabold text-[#00494D] mb-12"
        >
          فيديوهات الكورسات 🎬
        </motion.h2>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {courses.map((course, i) => (
            <motion.div
              key={course.id}
              whileHover={{ scale: 1.05 }}
              className="relative rounded-2xl overflow-hidden shadow-lg cursor-pointer group"
              onClick={() => setSelected(course)}
            >
              <img
                src={course.img}
                alt={course.title}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-black/20 flex items-end justify-center p-4">
                <h3 className="text-lg md:text-xl font-bold text-white">
                  {course.title}
                </h3>
              </div>
              <motion.div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                <span className="bg-[#F1BE1A] text-[#00494D] px-4 py-2 rounded-lg font-semibold shadow-lg">
                  شاهد الفيديو ▶
                </span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-3xl bg-black rounded-2xl overflow-hidden shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={selected.video}
                title={selected.title}
                className="w-full h-[400px] md:h-[500px]"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 bg-white text-black rounded-full w-10 h-10 flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
