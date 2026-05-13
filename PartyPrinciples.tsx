import { motion } from 'motion/react';
import { Scale, GraduationCap, Factory, Cpu, Shield, Award } from 'lucide-react';

const principles = [
  {
    icon: Scale,
    title: 'Tarafsız Hukuk',
    description: 'Siyasetten tamamen bağımsız yargı. Herkes eşit, adalet için.',
    stats: 'Hedef: Yargı güven endeksi %80+',
  },
  {
    icon: GraduationCap,
    title: 'Güçlü Eğitim',
    description: 'Liyakat esaslı sistem. Öğretmen kalitesi. Teknoloji entegrasyonu.',
    stats: 'Hedef: PISA Top 20',
  },
  {
    icon: Factory,
    title: 'Üretim Ekonomisi',
    description: 'İthalat değil, yerli üretim. Teknoloji ihracatı. AR-GE yatırımı.',
    stats: 'Hedef: Üretim artışı %40',
  },
  {
    icon: Cpu,
    title: 'Dijital Türkiye',
    description: 'Yapay zeka merkezi. Yazılım akademisi. Siber güvenlik üssü.',
    stats: 'Hedef: 1M yazılımcı',
  },
  {
    icon: Shield,
    title: 'Güvenli Sokaklar',
    description: 'Disiplin, düzen, huzur. Toplumsal güven. Önleyici güvenlik.',
    stats: 'Hedef: Suç oranı -%50',
  },
  {
    icon: Award,
    title: 'Liyakat Sistemi',
    description: 'Torpil değil, yetenek. Çalışkanlık değerlendirilecek. Başarı ödüllendirilecek.',
    stats: 'Hedef: Tam meritokrasi',
  },
];

export default function PartyPrinciples() {
  return (
    <section id="principles" className="py-20 bg-gradient-to-b from-[#0A0A0A] to-black">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-white">
            PARTİ <span className="text-[#FFD700]">İLKELERİ</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            6 temel ilke. Somut hedefler. Ölçülebilir sonuçlar.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <motion.div
                key={principle.title}
                className="group relative"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="bg-gradient-to-br from-[#1A1A1A] to-black p-8 rounded-2xl border-2 border-[#8B0000]/30 hover:border-[#FFD700]/70 transition-all h-full relative overflow-hidden">
                  {/* Animated Background */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-[#8B0000]/10 via-transparent to-[#FFD700]/5"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />

                  <div className="relative z-10">
                    {/* Icon */}
                    <motion.div
                      className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#8B0000] to-[#FF0000] rounded-full flex items-center justify-center"
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Icon className="w-10 h-10 text-white" />
                    </motion.div>

                    {/* Title */}
                    <h3 className="text-2xl font-black text-white mb-4 text-center">{principle.title}</h3>

                    {/* Description */}
                    <p className="text-gray-400 text-center mb-6 leading-relaxed">
                      {principle.description}
                    </p>

                    {/* Stats */}
                    <div className="bg-gradient-to-r from-[#FFD700]/10 to-[#FF0000]/10 border border-[#FFD700]/30 p-4 rounded-lg">
                      <p className="text-[#FFD700] font-bold text-sm text-center">{principle.stats}</p>
                    </div>
                  </div>

                  {/* Corner Decoration */}
                  <div className="absolute top-3 right-3 w-3 h-3 bg-[#FFD700] rounded-full opacity-50" />
                  <div className="absolute bottom-3 left-3 w-3 h-3 bg-[#FF0000] rounded-full opacity-50" />
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-block bg-gradient-to-r from-[#8B0000] to-[#FF0000] p-8 rounded-2xl">
            <p className="text-2xl font-black text-white mb-2">BU İLKELER PAZARLIK KONUSU DEĞİLDİR</p>
            <p className="text-gray-200">Türkiye için değişmez taahhütlerimiz. 🇹🇷</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
