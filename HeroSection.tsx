import { motion } from 'motion/react';
import { ChevronDown, Flame, Shield, Scale } from 'lucide-react';

export default function HeroSection() {
  const handleScroll = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative pt-20">
      {/* Animated Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#8B0000] rounded-full blur-3xl opacity-20"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#FFD700] rounded-full blur-3xl opacity-10"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -30, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-4 z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-block mb-6"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <Flame className="w-16 h-16 text-[#FFD700] mx-auto mb-4" />
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 bg-gradient-to-r from-[#FFD700] via-[#FF0000] to-[#8B0000] bg-clip-text text-transparent leading-tight">
              TÜRKİYE İÇİN
              <br />
              YENİ İNKILAP ZAMANI
            </h1>
          </motion.div>

          {/* Subtitle */}
          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Hukuk. Liyakat. Üretim. Güçlü Devlet.
          </motion.p>

          {/* Key Values */}
          <motion.div
            className="flex flex-wrap justify-center gap-6 mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <div className="flex items-center gap-2 bg-black/50 backdrop-blur px-6 py-3 rounded-full border border-[#8B0000]/30">
              <Scale className="w-5 h-5 text-[#FFD700]" />
              <span className="text-sm font-semibold">Tarafsız Yargı</span>
            </div>
            <div className="flex items-center gap-2 bg-black/50 backdrop-blur px-6 py-3 rounded-full border border-[#8B0000]/30">
              <Shield className="w-5 h-5 text-[#FFD700]" />
              <span className="text-sm font-semibold">Güçlü Ekonomi</span>
            </div>
            <div className="flex items-center gap-2 bg-black/50 backdrop-blur px-6 py-3 rounded-full border border-[#8B0000]/30">
              <Flame className="w-5 h-5 text-[#FFD700]" />
              <span className="text-sm font-semibold">Dijital Türkiye</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <motion.button
              onClick={() => handleScroll('#manifesto')}
              className="px-8 py-4 bg-gradient-to-r from-[#8B0000] to-[#FF0000] text-white font-bold rounded-full shadow-lg shadow-[#8B0000]/50 hover:shadow-xl hover:shadow-[#8B0000]/70 transition-all"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Manifestoyu Oku
            </motion.button>
            <motion.button
              onClick={() => handleScroll('#participate')}
              className="px-8 py-4 bg-transparent border-2 border-[#FFD700] text-[#FFD700] font-bold rounded-full hover:bg-[#FFD700] hover:text-black transition-all"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Partiye Katıl
            </motion.button>
            <motion.button
              onClick={() => handleScroll('#agenda')}
              className="px-8 py-4 bg-black/50 backdrop-blur border border-gray-600 text-white font-bold rounded-full hover:border-[#FFD700] transition-all"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Gündemi İncele
            </motion.button>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            className="mt-20"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="w-8 h-8 text-[#FFD700] mx-auto" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
