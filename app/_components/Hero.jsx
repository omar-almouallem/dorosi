"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useMemo, useState } from "react";

export default function Hero() {
  const PRIMARY = "rgb(0,73,77)"; // #00494D
  const ACCENT = "rgb(241,190,26)"; // yellow
  const CREAM = "rgb(247,236,219)"; // light

  // Mouse parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 15 });
  const smy = useSpring(my, { stiffness: 60, damping: 15 });

  const parallax = (distance) => ({
    x: useTransform(smx, [0, 1], [-distance, distance]),
    y: useTransform(smy, [0, 1], [-distance, distance]),
  });

  const layer1 = parallax(20);
  const layer2 = parallax(40);
  const layer3 = parallax(60);

  const particles = useMemo(
    () =>
      Array.from({ length: 24 }).map((_, i) => ({
        id: i,
        left: `${(i * 37) % 100}%`,
        top: `${(i * 17 + 13) % 100}%`,
        size: 2 + ((i * 7) % 6),
        delay: (i % 10) * 0.25,
        duration: 3 + ((i * 13) % 5) * 0.3,
      })),
    []
  );

  // Confetti burst on CTA
  const [burstKey, setBurstKey] = useState(0);
  const burst = useMemo(
    () =>
      Array.from({ length: 18 }).map((_, i) => ({
        id: i,
        angle: (i / 18) * Math.PI * 2,
        distance: 140 + (i % 5) * 10,
        scale: 0.6 + ((i * 3) % 5) / 10,
      })),
    [burstKey]
  );

  return (
    <section
      onMouseMove={(e) => {
        const { innerWidth, innerHeight } = window;
        mx.set(e.clientX / innerWidth);
        my.set(e.clientY / innerHeight);
      }}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: PRIMARY }}
    >
      {/* Background gradient wash */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 40% at 50% 30%, rgba(241,190,26,0.20), transparent 60%), radial-gradient(40% 30% at 80% 70%, rgba(247,236,219,0.10), transparent 60%)",
          mixBlendMode: "screen",
        }}
      />
      {/* Slow moving orbs */}
      <motion.div
        aria-hidden
        className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(241,190,26,0.35), transparent 70%)",
        }}
        animate={{ x: [0, 20, -10, 0], y: [0, -10, 15, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -bottom-28 -right-20 w-[500px] h-[500px] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(247,236,219,0.25), transparent 70%)",
        }}
        animate={{ x: [0, -15, 5, 0], y: [0, 10, -12, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Floating sparkles */}
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full opacity-70"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: CREAM,
          }}
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: [0, 1, 0.2], y: [-10, 10, -10] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      {/* Content */}
      <div className="relative z-10 text-center max-w-[900px] px-6">
        {/* Decorative floaters around title */}
        <motion.div className="relative inline-block">
          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-6xl md:text-8xl font-extrabold drop-shadow-2xl select-none"
            style={{ color: CREAM }}
          >
            دروسي
          </motion.h1>

          {/* small floaters with more spacing */}
          <motion.div
            className="absolute -left-20 top-0 text-3xl"
            style={layer1}
            animate={{ y: [0, -10, 0], rotate: [0, -6, 6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            💡
          </motion.div>
          <motion.div
            className="absolute -right-20 top-2 text-3xl"
            style={layer1}
            animate={{ y: [0, 10, 0], rotate: [0, 8, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            🎓
          </motion.div>
          <motion.div
            className="absolute left-1/2 -translate-x-1/2 -bottom-10 text-3xl"
            style={layer2}
            animate={{ y: [0, -12, 0], rotate: [0, 4, -4, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          >
            📘
          </motion.div>
        </motion.div>

        {/* Headline & subtitle */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-6 text-3xl md:text-5xl font-extrabold tracking-tight"
          style={{ color: CREAM }}
        >
          منصة تعليمية تفاعلية ✨
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.9 }}
          className="mt-3 text-base md:text-xl opacity-90"
          style={{ color: CREAM }}
        >
          دروس مباشرة ومسجلة، اختبارات، وشهادات — انطلق بخطوتك الأولى اليوم
        </motion.p>

        {/* CTA row */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <motion.button
            onClick={() => setBurstKey((k) => k + 1)}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.98 }}
            className="relative px-8 py-3 rounded-2xl font-bold text-lg shadow-xl focus:outline-none"
            style={{ backgroundColor: ACCENT, color: PRIMARY }}
          >
            ابدأ التعلم الآن 🚀
            {/* shimmering border */}
            <span className="absolute inset-0 rounded-2xl ring-2 ring-white/0 [mask:linear-gradient(90deg,transparent,black,transparent)]">
              <motion.span
                className="absolute -inset-[2px] rounded-2xl"
                style={{
                  background: `linear-gradient(90deg, transparent, ${CREAM}, transparent)`,
                }}
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            </span>
          </motion.button>

          <motion.a
            href="#courses"
            whileHover={{ y: -2 }}
            className="px-6 py-3 rounded-2xl border text-base md:text-lg"
            style={{ borderColor: CREAM, color: CREAM }}
          >
            استعرض الدورات →
          </motion.a>
        </div>

        {/* Confetti burst */}
        <div className="relative">
          {burst.map((b) => (
            <motion.span
              key={`${burstKey}-${b.id}`}
              className="absolute inline-block rounded-full"
              style={{
                width: 8 * b.scale,
                height: 8 * b.scale,
                backgroundColor: b.id % 2 ? ACCENT : CREAM,
                left: "50%",
                top: "-10px",
              }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 0.8 }}
              animate={{
                x: Math.cos(b.angle) * b.distance,
                y: Math.sin(b.angle) * b.distance,
                opacity: 0,
                scale: 0.4,
              }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            />
          ))}
        </div>
      </div>
      {/* Scroll indicator */}
      <motion.div
        aria-hidden
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.9 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <div className="text-sm" style={{ color: CREAM }}>
          اسحب للأسفل
        </div>
        <motion.div
          className="mt-2 w-1 h-6 rounded-full mx-auto"
          style={{ backgroundColor: CREAM }}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
      {/* Curve separator */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
        <svg
          className="relative block w-full h-[100px]"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          preserveAspectRatio="none"
        >
          <path
            fill="rgb(247,236,219)"
            d="M0,224L48,197.3C96,171,192,117,288,112C384,107,480,149,576,160C672,171,768,149,864,128C960,107,1056,85,1152,90.7C1248,96,1344,128,1392,144L1440,160L1440,320L0,320Z"
          />
        </svg>
      </div>
    </section>
  );
}
