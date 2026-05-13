import { motion } from 'motion/react';
import { Scale, GraduationCap, Factory, Shield, Zap, Users, Eye, Globe, Cpu, Heart } from 'lucide-react';
import { useState } from 'react';

const principles = [
  { icon: Scale, title: 'Tarafsız Hukuk', desc: 'Siyasetten bağımsız, tam adalet' },
  { icon: GraduationCap, title: 'Güçlü Eğitim', desc: 'Liyakat, bilim, kalite' },
  { icon: Factory, title: 'Üretim Ekonomisi', desc: 'İthalat değil, yerli üretim' },
  { icon: Cpu, title: 'Dijital Türkiye', desc: 'Yapay zeka, yazılım, teknoloji' },
  { icon: Shield, title: 'Güvenli Sokaklar', desc: 'Disiplin, düzen, huzur' },
  { icon: Users, title: 'Liyakat Sistemi', desc: 'Yetenek, çalışkanlık, başarı' },
  { icon: Eye, title: 'Şeffaf Yönetim', desc: 'Hesap verebilir, açık, denetlenebilir' },
  { icon: Globe, title: 'Güçlü Dışişleri', desc: 'Bağımsız, güçlü, saygın Türkiye' },
  { icon: Zap, title: 'Enerji Bağımsızlığı', desc: 'Yenilenebilir enerji, kendi gücümüz' },
  { icon: Heart, title: 'Sosyal Adalet', desc: 'Herkes için fırsat eşitliği' },
];

export default function Manifesto() {
  const [isSharing, setIsSharing] = useState(false);

  const handleShare = async () => {
    setIsSharing(true);
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'TİP Manifestosu',
          text: 'Türk İnkılap Partisi - Yeni Türkiye İçin 10 İlke',
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      alert('Manifesto paylaşım linki kopyalandı!');
    }
    setTimeout(() => setIsSharing(false), 1000);
  };

  const handleDownloadPDF = () => {
    alert('PDF indirme başlatıldı! (Demo: Gerçek uygulamada PDF dosyası indirilecek)');
  };

  return (
    <section id="manifesto" className="py-20 bg-gradient-to-b from-black to-[#0A0A0A]">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-[#FFD700] to-[#FF0000] bg-clip-text text-transparent">
            MANİFESTO
          </h2>
          <p className="text-xl text-gray-300 mb-6 max-w-3xl mx-auto">
            Yeni Türkiye için 10 temel ilkemiz. Bu sadece söz değil, eylem planıdır.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <motion.button
              onClick={handleDownloadPDF}
              className="px-6 py-3 bg-gradient-to-r from-[#8B0000] to-[#FF0000] text-white font-bold rounded-full hover:shadow-lg hover:shadow-[#8B0000]/50 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              PDF İndir
            </motion.button>
            <motion.button
              onClick={handleShare}
              disabled={isSharing}
              className="px-6 py-3 bg-transparent border-2 border-[#FFD700] text-[#FFD700] font-bold rounded-full hover:bg-[#FFD700] hover:text-black transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isSharing ? 'Paylaşılıyor...' : 'Paylaş'}
            </motion.button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <motion.div
                key={principle.title}
                className="group relative"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -10 }}
              >
                <div className="bg-gradient-to-br from-[#1A1A1A] to-black p-6 rounded-2xl border border-[#8B0000]/30 hover:border-[#FFD700]/70 transition-all h-full relative overflow-hidden">
                  {/* Glow Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#8B0000]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="relative z-10">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#8B0000] to-[#FF0000] rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 text-center">{principle.title}</h3>
                    <p className="text-sm text-gray-400 text-center">{principle.desc}</p>
                  </div>

                  {/* Number Badge */}
                  <div className="absolute top-3 right-3 w-8 h-8 bg-[#FFD700] text-black font-black rounded-full flex items-center justify-center text-sm">
                    {index + 1}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="mt-16 max-w-4xl mx-auto bg-gradient-to-br from-[#8B0000]/20 to-black/50 p-8 rounded-2xl border border-[#FFD700]/30"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-[#FFD700] mb-4 text-center">Taahhüdümüz</h3>
          <p className="text-gray-300 text-center leading-relaxed">
            Bu ilkeler bizim için sadece seçim vaadi değil, hayat tarzıdır.
            Her bir maddeyi, şeffaf, ölçülebilir ve denetlenebilir şekilde hayata geçireceğiz.
            Türkiye yeniden yükselecek. 🇹🇷
          </p>
        </motion.div>
      </div>
    </section>
  );
}
