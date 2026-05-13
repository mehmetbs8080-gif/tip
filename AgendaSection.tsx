import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Scale, DollarSign, Users, GraduationCap, Globe, TrendingUp, Share2, X } from 'lucide-react';

const agendaItems = [
  {
    id: 1,
    icon: Scale,
    title: 'Yargı Tarafsızlığı',
    iktidarProblem: 'Siyasi müdahale, bağımsızlık yok, güven krizi',
    muhalefetkritik: 'Sadece eleştiri, somut çözüm yok',
    tipSolution: 'Yargıçlar özerk kurulla atanacak. Siyasi baskı sıfır. Anayasal güvence.',
    color: '#FFD700',
  },
  {
    id: 2,
    icon: GraduationCap,
    title: 'Eğitim Krizi',
    iktidarProblem: 'PISA sıralaması 42. Kalite düşük, liyakat yok',
    muhalefetkritik: 'Şikayet var, plan yok',
    tipSolution: '5 yılda PISA top 20. Liyakat sistemi, öğretmen kalitesi, teknoloji entegrasyonu.',
    color: '#FF6600',
  },
  {
    id: 3,
    icon: Users,
    title: 'Genç İşsizlik',
    iktidarProblem: '%25+ genç işsiz. Beyin göçü devam ediyor',
    muhalefetkritik: 'Söylem var, proje yok',
    tipSolution: '500K genç için yazılım/teknoloji eğitimi + iş garantisi. Startup fonu kurulacak.',
    color: '#FF4444',
  },
  {
    id: 4,
    icon: DollarSign,
    title: 'Enflasyon',
    iktidarProblem: 'Resmi %67, gerçek daha fazla. Alım gücü çöktü',
    muhalefetkritik: 'Eleştiri var, ekonomi planı muğlak',
    tipSolution: 'Merkez Bankası tam bağımsız. Üretim odaklı ekonomi. 3 yılda tek haneli enflasyon.',
    color: '#FF8800',
  },
  {
    id: 5,
    icon: Globe,
    title: 'Göç Politikası',
    iktidarProblem: 'Kontrolsüz göç, sosyal gerginlik, güvenlik sorunu',
    muhalefetkritik: '"Göndereceğiz" söylemi, nasıl belirsiz',
    tipSolution: 'Kontrollü, düzenli, insani göç. Entegrasyon programı. Geri dönüş teşvikleri.',
    color: '#FFAA00',
  },
  {
    id: 6,
    icon: TrendingUp,
    title: 'Ekonomik Büyüme',
    iktidarProblem: 'İthalat bağımlılığı, dış ticaret açığı, borç yükü',
    muhalefetkritik: 'Genel eleştiri, net strateji yok',
    tipSolution: 'Yerli üretim, teknoloji ihracatı, AR-GE yatırımı. 10 yılda üretim üssü.',
    color: '#00FF88',
  },
];

export default function AgendaSection() {
  const [selectedItem, setSelectedItem] = useState<number | null>(null);

  const handleShare = async (item: typeof agendaItems[0]) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `TİP: ${item.title}`,
          text: `TİP Çözümü: ${item.tipSolution}`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      alert('Link kopyalandı!');
    }
  };

  return (
    <section id="agenda" className="py-20 bg-gradient-to-b from-[#0A0A0A] to-black relative">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-white">
            GÜNCEL <span className="text-[#FFD700]">GÜNDEM</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            İktidar ve muhalefet konuşuyor. TİP çözüm üretiyor.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {agendaItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                className="group cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                onClick={() => setSelectedItem(item.id)}
              >
                <div className="bg-gradient-to-br from-[#1A1A1A] to-black p-6 rounded-2xl border border-[#8B0000]/30 hover:border-[#FFD700]/70 transition-all h-full relative overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-5"
                    style={{ background: `radial-gradient(circle at 50% 0%, ${item.color}, transparent)` }}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className="w-14 h-14 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"
                        style={{ backgroundColor: item.color + '20', border: `2px solid ${item.color}` }}
                      >
                        <Icon className="w-7 h-7" style={{ color: item.color }} />
                      </div>
                      <span className="text-xs text-gray-500 font-mono">#{item.id}</span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>

                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-red-400 font-semibold">İktidar:</span>
                        <p className="text-gray-400 line-clamp-2">{item.iktidarProblem}</p>
                      </div>
                      <div>
                        <span className="text-orange-400 font-semibold">Muhalefet:</span>
                        <p className="text-gray-400 line-clamp-2">{item.muhalefetkritik}</p>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-700">
                      <span className="text-[#FFD700] font-bold text-sm">TİP ÇÖZÜMÜ →</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedItem !== null && (
          <motion.div
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              className="bg-gradient-to-br from-[#1A1A1A] to-black max-w-2xl w-full p-8 rounded-2xl border border-[#FFD700]/50 relative"
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const item = agendaItems.find(i => i.id === selectedItem)!;
                const Icon = item.icon;
                return (
                  <>
                    <button
                      onClick={() => setSelectedItem(null)}
                      className="absolute top-4 right-4 p-2 hover:bg-[#8B0000]/30 rounded-full transition-colors"
                    >
                      <X className="w-6 h-6 text-gray-400" />
                    </button>

                    <div className="flex items-center gap-4 mb-6">
                      <div
                        className="w-16 h-16 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: item.color + '20', border: `2px solid ${item.color}` }}
                      >
                        <Icon className="w-8 h-8" style={{ color: item.color }} />
                      </div>
                      <h3 className="text-3xl font-black text-white">{item.title}</h3>
                    </div>

                    <div className="space-y-6">
                      <div className="bg-red-900/20 border border-red-500/30 p-4 rounded-lg">
                        <h4 className="text-red-400 font-bold mb-2">❌ İKTİDAR DURUMU</h4>
                        <p className="text-gray-300">{item.iktidarProblem}</p>
                      </div>

                      <div className="bg-orange-900/20 border border-orange-500/30 p-4 rounded-lg">
                        <h4 className="text-orange-400 font-bold mb-2">⚠️ MUHALEFET ELEŞTİRİSİ</h4>
                        <p className="text-gray-300">{item.muhalefetkritik}</p>
                      </div>

                      <div className="bg-gradient-to-br from-[#8B0000]/30 to-[#FFD700]/20 border-2 border-[#FFD700]/50 p-6 rounded-lg">
                        <h4 className="text-[#FFD700] font-black text-xl mb-3">✅ TİP ÇÖZÜMÜ</h4>
                        <p className="text-white text-lg leading-relaxed">{item.tipSolution}</p>
                      </div>
                    </div>

                    <div className="mt-6 flex justify-end gap-3">
                      <motion.button
                        onClick={() => handleShare(item)}
                        className="px-6 py-3 bg-gradient-to-r from-[#8B0000] to-[#FF0000] text-white font-bold rounded-full hover:shadow-lg hover:shadow-[#8B0000]/50 transition-all flex items-center gap-2"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Share2 className="w-4 h-4" />
                        Paylaş
                      </motion.button>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
