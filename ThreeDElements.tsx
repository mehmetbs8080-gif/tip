import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';

export default function ThreeDElements() {
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!logoRef.current) return;

      const rect = logoRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const rotateX = -(y / rect.height) * 30;
      const rotateY = (x / rect.width) * 30;

      logoRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };

    const container = logoRef.current?.parentElement;
    container?.addEventListener('mousemove', handleMouseMove);

    return () => {
      container?.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-[#0A0A0A] to-black relative overflow-hidden">
      {/* 3D Animated Background Particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-[#FFD700] rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.2, 1, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-white">
            3D <span className="text-[#FFD700]">İNTERAKTİF DENEYIM</span>
          </h2>
          <p className="text-xl text-gray-300">Fareyi hareket ettirin ve etkileşimi hissedin</p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* 3D Logo */}
          <motion.div
            className="flex items-center justify-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative w-full max-w-md aspect-square">
              <div
                ref={logoRef}
                className="w-full h-full transition-transform duration-200 ease-out"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div
                  className="absolute inset-0 bg-gradient-to-br from-[#8B0000] via-[#FF0000] to-[#FFD700] rounded-3xl shadow-2xl shadow-[#FFD700]/30"
                  style={{ transform: 'translateZ(50px)' }}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <h3 className="text-6xl font-black text-white mb-2">TİP</h3>
                      <p className="text-xl text-white/80">Türkiye İnkılap Partisi</p>
                    </div>
                  </div>
                </div>

                {/* Shadow */}
                <div
                  className="absolute inset-0 bg-black/50 blur-2xl rounded-3xl"
                  style={{ transform: 'translateZ(-50px) scale(0.9)' }}
                />
              </div>
            </div>
          </motion.div>

          {/* 3D Turkey Map */}
          <motion.div
            className="flex items-center justify-center"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative w-full max-w-md aspect-square">
              <motion.div
                className="w-full h-full bg-gradient-to-br from-[#1A1A1A] to-black rounded-3xl border-2 border-[#FFD700]/30 shadow-2xl overflow-hidden"
                animate={{
                  rotateY: [0, 360],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg
                    viewBox="0 0 800 400"
                    className="w-full h-full opacity-50"
                    style={{ transform: 'translateZ(30px)' }}
                  >
                    <path
                      fill="#FFD700"
                      fillOpacity="0.3"
                      stroke="#FFD700"
                      strokeWidth="3"
                      d="M100,200 Q150,150 250,180 T400,160 Q500,140 600,180 L650,220 Q630,280 550,300 Q450,320 350,300 Q250,280 180,260 L100,200 Z"
                    />
                    <circle cx="400" cy="200" r="10" fill="#FF0000" />
                    <text x="400" y="190" textAnchor="middle" fill="#FFD700" fontSize="20" fontWeight="bold">
                      ANKARA
                    </text>
                  </svg>
                </div>

                <div className="absolute inset-0 bg-gradient-to-br from-[#8B0000]/20 to-transparent" />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Parallax Cards */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: 'Güçlü Devlet', emoji: '🏛️', color: '#FFD700' },
            { title: 'Modern Gençlik', emoji: '🚀', color: '#FF0000' },
            { title: 'Dijital Türkiye', emoji: '💻', color: '#00FF88' },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              className="group perspective"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              style={{ perspective: '1000px' }}
            >
              <motion.div
                className="bg-gradient-to-br from-[#1A1A1A] to-black p-8 rounded-2xl border-2 border-[#8B0000]/30 hover:border-[#FFD700]/70 transition-all relative overflow-hidden"
                whileHover={{ rotateY: 10, rotateX: 5 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${item.color}, transparent)`,
                  }}
                />

                <div className="relative" style={{ transform: 'translateZ(20px)' }}>
                  <span className="text-6xl mb-4 block">{item.emoji}</span>
                  <h3 className="text-2xl font-black text-white">{item.title}</h3>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
