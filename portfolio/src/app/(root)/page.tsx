import ChatbotLauncher from "@/components/ChatbotLauncher";
import Experience from "@/components/Experience";
import HomeAboutSection from "@/components/HomeAboutSection";
import HomeContactSection from "@/components/HomeContactSection";
import HomeProfileSections from "@/components/HomeProfileSections";
import MediumWritingSection from "@/components/MediumWritingSection";
import Navbar from "@/components/Navbar/Navbar";
import PortfolioFooter from "@/components/PortfolioFooter";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-[#faf9f5] text-[#101731] dark:bg-[#080f16] dark:text-slate-50">
      <Navbar />
      <main>
        <HomeProfileSections />
        <Projects />
        <Experience />
        <HomeAboutSection />
        <MediumWritingSection />
        <HomeContactSection />
      </main>
      <PortfolioFooter />
      <ChatbotLauncher />
    </div>
  );
}
