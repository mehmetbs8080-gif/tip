import { motion } from 'motion/react';
import { useState } from 'react';
import { MapPin, TrendingUp, GraduationCap, Users } from 'lucide-react';

const cities = [
  {
    name: 'İstanbul',
    position: { top: '35%', left: '30%' },
    unemployment: 12.5,
    education: 68,
    migration: 125000,
    tipSolution: 'Teknoloji üssü kurulacak. 100K yeni istihdam. Startup ekosistemi.',
  },
  {
    name: 'Ankara',
    position: { top: '45%', left: '38%' },
    unemployment: 10.8,
    education: 72,
    migration: 45000,
    tipSolution: 'Savunma sanayi merkezi. AR-GE yatırımları. Nitelikli iş imkanları.',
  },
  {
    name: 'İzmir',
    position: { top: '55%', left: '22%' },
    unemployment: 11.2,
    education: 70,
    migration: 38000,
    tipSolution: 'Lojistik merkez. Denizcilik okulu. Turizm master planı.',
  },
  {
    name: 'Antalya',
    position: { top: '65%', left: '32%' },
    unemployment: 13.8,
    education: 65,
    migration: 28000,
    tipSolution: 'Turizm akademisi. Yeşil enerji projesi. Tarım teknolojisi.',
  },
  {
    name: 'Gaziantep',
    position: { top: '60%', left: '55%' },
    unemployment: 14.5,
    education: 62,
    migration: 15000,
    tipSolution: 'Sınır ticareti düzenlemesi. Tekstil üssü. Mesleki eğitim merkezi.',
  },
  {
    name: 'Trabzon',
    position: { top: '28%', left: '55%' },
    unemployment: 11.9,
    education: 67,
    migration: 22000,
    tipSolution: 'Karadeniz ticaret koridoru. Balıkçılık endüstrisi. Deniz teknolojisi.',
  },
];

export default function TurkeyMap() {
  const [selectedCity, setSelectedCity] = useState<typeof cities[0] | null>(null);

  return (
    <section className="py-20 bg-gradient-to-b from-black to-[#0A0A0A] relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-[#FFD700] to-[#FF0000] bg-clip-text text-transparent">
            TÜRKİYE'NİN SORUNLARI
          </h2>
          <p className="text-xl text-gray-300">İnteraktif harita: Şehir seçin, sorunu görün, TİP çözümünü öğrenin</p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          {/* Stylized Turkey Map */}
          <div className="relative bg-gradient-to-br from-[#1A1A1A] to-black p-8 rounded-3xl border border-[#8B0000]/30">
            <motion.div
              className="relative w-full h-[500px] bg-contain bg-center bg-no-repeat"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 400'%3E%3Cpath fill='%238B0000' fill-opacity='0.1' stroke='%23FFD700' stroke-width='2' d='M100,200 Q150,150 250,180 T400,160 Q500,140 600,180 L650,220 Q630,280 550,300 Q450,320 350,300 Q250,280 180,260 L100,200 Z'/%3E%3C/svg%3E")`,
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {cities.map((city, index) => (
                <motion.button
                  key={city.name}
                  className="absolute group"
                  style={city.position}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.3 }}
                  onClick={() => setSelectedCity(city)}
                >
                  <div className="relative">
                    <motion.div
                      className="w-4 h-4 bg-[#FFD700] rounded-full shadow-lg shadow-[#FFD700]/50"
                      animate={{
                        scale: [1, 1.2, 1],
                        boxShadow: [
                          '0 0 10px rgba(255, 215, 0, 0.5)',
                          '0 0 20px rgba(255, 215, 0, 0.8)',
                          '0 0 10px rgba(255, 215, 0, 0.5)',
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <span className="absolute top-6 left-1/2 -translate-x-1/2 text-xs font-bold text-[#FFD700] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                      {city.name}
                    </span>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          </div>

          {/* City Details */}
          {selectedCity && (
            <motion.div
              className="mt-8 bg-gradient-to-br from-[#8B0000]/20 to-black/50 p-8 rounded-2xl border-2 border-[#FFD700]/50"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              key={selectedCity.name}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <MapPin className="w-8 h-8 text-[#FFD700]" />
                  <h3 className="text-3xl font-black text-white">{selectedCity.name}</h3>
                </div>
                <button
                  onClick={() => setSelectedCity(null)}
                  className="text-gray-400 hover:text-white text-sm"
                >
                  ✕ Kapat
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-black/50 p-4 rounded-lg border border-[#FF4444]/30">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-5 h-5 text-[#FF4444]" />
                    <span className="text-sm text-gray-400">İşsizlik</span>
                  </div>
                  <p className="text-3xl font-black text-[#FF4444]">%{selectedCity.unemployment}</p>
                </div>

                <div className="bg-black/50 p-4 rounded-lg border border-[#FF8800]/30">
                  <div className="flex items-center gap-2 mb-2">
                    <GraduationCap className="w-5 h-5 text-[#FF8800]" />
                    <span className="text-sm text-gray-400">Eğitim İndeksi</span>
                  </div>
                  <p className="text-3xl font-black text-[#FF8800]">{selectedCity.education}/100</p>
                </div>

                <div className="bg-black/50 p-4 rounded-lg border border-[#FFAA00]/30">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-5 h-5 text-[#FFAA00]" />
                    <span className="text-sm text-gray-400">Göç (Yıllık)</span>
                  </div>
                  <p className="text-3xl font-black text-[#FFAA00]">{(selectedCity.migration / 1000).toFixed(0)}K</p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-[#8B0000] to-[#FF0000] p-6 rounded-xl">
                <h4 className="text-[#FFD700] font-black text-xl mb-3">✅ TİP ÇÖZÜMLERİ</h4>
                <p className="text-white text-lg leading-relaxed">{selectedCity.tipSolution}</p>
              </div>
            </motion.div>
          )}

          {!selectedCity && (
            <motion.p
              className="text-center text-gray-400 mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              👆 Harita üzerindeki sarı noktalara tıklayın
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
