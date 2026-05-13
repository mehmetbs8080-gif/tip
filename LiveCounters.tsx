import { motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Users, GraduationCap, DollarSign, Home } from 'lucide-react';

interface CounterData {
  title: string;
  value: number;
  suffix: string;
  trend: 'up' | 'down';
  icon: any;
  color: string;
}

export default function LiveCounters() {
  const [counters, setCounters] = useState<CounterData[]>([
    { title: 'İşsizlik Oranı', value: 0, suffix: '%', trend: 'up', icon: Users, color: '#FF4444' },
    { title: 'Enflasyon', value: 0, suffix: '%', trend: 'up', icon: TrendingUp, color: '#FF8800' },
    { title: 'Göç Eden Genç', value: 0, suffix: 'K', trend: 'up', icon: Home, color: '#FFAA00' },
    { title: 'Eğitim Sırası (PISA)', value: 0, suffix: '.', trend: 'down', icon: GraduationCap, color: '#FF6600' },
  ]);

  useEffect(() => {
    // Simulate live counter updates
    const targets = [13.2, 67.5, 450, 42];
    const intervals = counters.map((_, index) => {
      return setInterval(() => {
        setCounters(prev => {
          const newCounters = [...prev];
          if (newCounters[index].value < targets[index]) {
            newCounters[index].value = Math.min(
              newCounters[index].value + targets[index] / 100,
              targets[index]
            );
          }
          return newCounters;
        });
      }, 20);
    });

    return () => intervals.forEach(clearInterval);
  }, []);

  return (
    <section className="py-20 bg-gradient-to-b from-black to-[#0A0A0A]">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-[#FFD700] to-[#FF0000] bg-clip-text text-transparent">
            TÜRKİYE'NİN GERÇEK TABLOSU
          </h2>
          <p className="text-gray-400 text-lg">Rakamlar konuşuyor. Artık değişim zamanı.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {counters.map((counter, index) => {
            const Icon = counter.icon;
            return (
              <motion.div
                key={counter.title}
                className="relative group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="bg-gradient-to-br from-black to-[#1A1A1A] p-8 rounded-2xl border border-[#8B0000]/30 hover:border-[#FFD700]/50 transition-all shadow-lg shadow-black/50 relative overflow-hidden">
                  {/* Background Glow */}
                  <div
                    className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity"
                    style={{ background: `radial-gradient(circle at 50% 50%, ${counter.color}, transparent)` }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <Icon className="w-8 h-8" style={{ color: counter.color }} />
                      {counter.trend === 'up' ? (
                        <TrendingUp className="w-6 h-6 text-red-500" />
                      ) : (
                        <TrendingDown className="w-6 h-6 text-red-500" />
                      )}
                    </div>

                    <div className="mb-2">
                      <span className="text-5xl font-black" style={{ color: counter.color }}>
                        {counter.value.toFixed(counter.suffix === 'K' ? 0 : 1)}
                      </span>
                      <span className="text-2xl font-bold text-gray-400">{counter.suffix}</span>
                    </div>

                    <h3 className="text-sm text-gray-400 uppercase tracking-wider">{counter.title}</h3>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-xl text-gray-300 mb-4">
            <span className="text-[#FFD700] font-bold">İktidar</span> vaat ediyor,{' '}
            <span className="text-[#FF0000] font-bold">muhalefet</span> şikayet ediyor.
          </p>
          <p className="text-2xl font-bold text-white">
            <span className="text-[#FFD700]">TİP</span> çözüm üretiyor. 🔥
          </p>
        </motion.div>
      </div>
    </section>
  );
}
