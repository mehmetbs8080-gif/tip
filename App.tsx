import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import HeroSection from './components/HeroSection';
import LiveCounters from './components/LiveCounters';
import Manifesto from './components/Manifesto';
import AgendaSection from './components/AgendaSection';
import TurkeyMap from './components/TurkeyMap';
import PartyPrinciples from './components/PartyPrinciples';
import YouthSection from './components/YouthSection';
import DigitalParticipation from './components/DigitalParticipation';
import ComparisonTable from './components/ComparisonTable';
import VideoGallery from './components/VideoGallery';
import EventsCalendar from './components/EventsCalendar';
import MediaCoverage from './components/MediaCoverage';
import SuccessStories from './components/SuccessStories';
import InteractiveQuiz from './components/InteractiveQuiz';
import DonationSystem from './components/DonationSystem';
import SocialMediaWall from './components/SocialMediaWall';
import Newsletter from './components/Newsletter';
import FAQ from './components/FAQ';
import ThreeDElements from './components/ThreeDElements';
import Gamification from './components/Gamification';
import AIChatbot from './components/AIChatbot';
import Header from './components/Header';
import Footer from './components/Footer';

export default function App() {
  const [showChatbot, setShowChatbot] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      {/* Animated Background */}
      <motion.div
        className="fixed inset-0 pointer-events-none z-0"
        style={{ opacity }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#8B0000] via-black to-black opacity-50" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgxMzksMCwwLDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20" />
      </motion.div>

      {/* Main Content */}
      <div className="relative z-10">
        <Header />

        <main>
          <HeroSection />
          <LiveCounters />
          <ComparisonTable />
          <Manifesto />
          <AgendaSection />
          <TurkeyMap />
          <PartyPrinciples />
          <YouthSection />
          <VideoGallery />
          <EventsCalendar />
          <MediaCoverage />
          <SuccessStories />
          <InteractiveQuiz />
          <DonationSystem />
          <DigitalParticipation />
          <SocialMediaWall />
          <Newsletter />
          <ThreeDElements />
          <Gamification />
          <FAQ />
        </main>

        <Footer />
      </div>

      {/* AI Chatbot - Fixed Position */}
      <AIChatbot isOpen={showChatbot} onToggle={() => setShowChatbot(!showChatbot)} />

      {/* Scroll to Top Button */}
      <motion.button
        className="fixed bottom-24 right-6 bg-gradient-to-r from-[#8B0000] to-[#FF0000] p-4 rounded-full shadow-lg z-40 hover:scale-110 transition-transform"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        initial={{ opacity: 0 }}
        animate={{ opacity: scrollYProgress.get() > 0.2 ? 1 : 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </motion.button>
    </div>
  );
}
