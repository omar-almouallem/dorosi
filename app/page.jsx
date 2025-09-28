import About from "./_components/About";
import CoursesSection from "./_components/Courses";
import CoursesVideoSection from "./_components/CoursesVideoSection";
import Hero from "./_components/Hero";
import HowToRegister from "./_components/HowToRegister";
import Navbar from "./_components/Navbar";
import "./globals.css";

export const metadata = {
  title: "دروسي | Dorosi",
};
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <CoursesSection />
      <CoursesVideoSection />
      <HowToRegister />
    </main>
  );
}
