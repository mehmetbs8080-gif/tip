import { motion } from 'motion/react';
import { Code, Rocket, Cpu, Shield, Zap, TrendingUp } from 'lucide-react';

const youthPrograms = [
  {
    icon: Code,
    title: 'Yazılım Akademisi',
    description: '500K genç için ücretsiz yazılım eğitimi. İş garantili program.',
    benefit: '6 ay eğitim + İş yerleştirme',
    color: '#FFD700',
  },
  {
    icon: Cpu,
    title: 'AI ve Teknoloji Merkezi',
    description: 'Yapay zeka, makine öğrenimi, veri bilimi. Dünya standartlarında eğitim.',
    benefit: 'Sertifika + Proje deneyimi',
    color: '#FF6600',
  },
  {
    icon: Rocket,
    title: 'Startup Fonu',
    description: '1 milyar TL startup fonu. Genç girişimcilere hibe ve mentörlük.',
    benefit: 'Hibe + Mentörlük + Ofis',
    color: '#FF4444',
  },
  {
    icon: Shield,
    title: 'Savunma Sanayi Okulu',
    description: 'Siber güvenlik, drone teknolojisi, askeri yazılım. Milli teknoloji.',
    benefit: 'Eğitim + İstihdam garantisi',
    color: '#FF8800',
  },
  {
    icon: Zap,
    title: 'Enerji Teknolojileri',
    description: 'Yenilenebilir enerji, elektrikli araç, batarya teknolojisi.',
    benefit: 'Sertifika + Sektör bağlantısı',
    color: '#00FF88',
  },
  {
    icon: TrendingUp,
    title: 'Girişimcilik Bootcamp',
    description: '3 ay yoğun program. İş geliştirme, pazarlama, yatırım alma.',
    benefit: 'Sertifika + Yatırımcı ağı',
    color: '#FFAA00',
  },
];

export default function YouthSection() {
  const handleApply = (program: string) => {
    alert(`${program} başvurusu alındı! (Demo: Gerçek uygulamada form açılacak)`);
  };

  return (
    <section id="youth" className="py-20 bg-gradient-to-b from-black to-[#0A0A0A] relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-[#FFD700] rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-[#FF0000] rounded-full blur-3xl"
          animate={{
            x: [0, -50, 0],
            y: [0, -100, 0],
          }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-block mb-4"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            <Rocket className="w-16 h-16 text-[#FFD700] mx-auto" />
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-[#FFD700] to-[#FF0000] bg-clip-text text-transparent">
            GENÇLİK İÇİN DEVRIM
          </h2>
          <p className="text-2xl text-white mb-4">
            Sadece oy veren değil, <span className="text-[#FFD700] font-bold">yöneten gençlik</span>
          </p>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Türkiye'nin geleceği, bugünün gençlerinin elinde. TİP, gençlere sadece vaat değil,
            somut projeler ve fırsatlar sunuyor.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {youthPrograms.map((program, index) => {
            const Icon = program.icon;
            return (
              <motion.div
                key={program.title}
                className="group"
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
              >
                <div className="bg-gradient-to-br from-[#1A1A1A] to-black p-8 rounded-2xl border-2 border-[#8B0000]/30 hover:border-[#FFD700]/70 transition-all h-full relative overflow-hidden">
                  {/* Glow Effect */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity"
                    style={{ background: `radial-gradient(circle at 50% 0%, ${program.color}, transparent)` }}
                  />

                  <div className="relative z-10">
                    {/* Icon */}
                    <motion.div
                      className="w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: program.color + '20', border: `2px solid ${program.color}` }}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon className="w-8 h-8" style={{ color: program.color }} />
                    </motion.div>

                    {/* Title */}
                    <h3 className="text-xl font-black text-white mb-3 text-center">{program.title}</h3>

                    {/* Description */}
                    <p className="text-gray-400 text-sm text-center mb-4 leading-relaxed">
                      {program.description}
                    </p>

                    {/* Benefit Badge */}
                    <div className="bg-black/50 border border-gray-700 p-3 rounded-lg mb-6">
                      <p className="text-xs text-gray-300 text-center">
                        <span className="font-bold" style={{ color: program.color }}>✓</span> {program.benefit}
                      </p>
                    </div>

                    {/* Apply Button */}
                    <motion.button
                      onClick={() => handleApply(program.title)}
                      className="w-full py-3 bg-gradient-to-r from-[#8B0000] to-[#FF0000] text-white font-bold rounded-full hover:shadow-lg hover:shadow-[#8B0000]/50 transition-all"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Başvuru Yap
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="mt-16 max-w-4xl mx-auto bg-gradient-to-r from-[#8B0000]/30 to-[#FFD700]/20 p-8 rounded-2xl border-2 border-[#FFD700]/50 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-black text-white mb-4">
            🎯 HEDEF: 1 MİLYON GENÇ, 5 YIL İÇİNDE TEKNOLOJİ SEKTÖRÜNDE
          </h3>
          <p className="text-gray-300 leading-relaxed">
            TİP sadece siyasi bir parti değil, bir hareket. Gençlerin sesini yükselten,
            haklarını savunan, geleceğini inşa eden bir devrim. Katıl, sahiplen, yönet!
          </p>
        </motion.div>
      </div>
    </section>
  );
}
