import { motion } from 'motion/react';
import { Check, X, Sparkles } from 'lucide-react';

const policies = [
  {
    category: 'Yargı Bağımsızlığı',
    tip: { status: 'Tam tarafsız yargı, siyasi müdahale yok', action: 'Uygulanıyor' },
    iktidar: { status: 'Vaat ediliyor', action: 'Yapılmıyor' },
    muhalefet: { status: 'Söyleniyor', action: 'Planlanıyor' },
  },
  {
    category: 'Genç İstihdam',
    tip: { status: '500K genç için teknoloji eğitimi + iş garantisi', action: 'Proje hazır' },
    iktidar: { status: 'Gelecek vaat', action: 'Belirsiz' },
    muhalefet: { status: 'Eleştiri', action: 'Söylem' },
  },
  {
    category: 'Enflasyon',
    tip: { status: 'Üretim odaklı ekonomi, merkez bankası bağımsız', action: 'Yapacağız' },
    iktidar: { status: '%5 hedef', action: 'Gerçek %67' },
    muhalefet: { status: 'Şikayet', action: 'Çözüm yok' },
  },
  {
    category: 'Eğitim Kalitesi',
    tip: { status: 'Liyakat sistemi, müfredat reform', action: 'Hazırız' },
    iktidar: { status: 'Söylem', action: 'Değişmedi' },
    muhalefet: { status: 'Eleştiri', action: 'Belirsiz' },
  },
  {
    category: 'Göç Politikası',
    tip: { status: 'Kontrollü, düzenli, güvenli', action: 'Plan hazır' },
    iktidar: { status: 'Karışık', action: 'Sorun var' },
    muhalefet: { status: 'Ret söylemi', action: 'Belirsiz' },
  },
];

export default function ComparisonTable() {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0A0A0A] to-black">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 text-white">
            ONLAR KONUŞUYOR, <span className="text-[#FFD700]">BIZ YAPIYORUZ</span>
          </h2>
          <p className="text-gray-400 text-lg">TİP vs İktidar vs Muhalefet - Gerçek Karşılaştırma</p>
        </motion.div>

        <div className="overflow-x-auto">
          <motion.table
            className="w-full min-w-[800px] border-collapse"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <thead>
              <tr className="bg-gradient-to-r from-[#8B0000] to-[#FF0000]">
                <th className="p-4 text-left text-white font-bold">POLİTİKA ALANI</th>
                <th className="p-4 text-center text-[#FFD700] font-bold">
                  <div className="flex items-center justify-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    TİP
                  </div>
                </th>
                <th className="p-4 text-center text-white font-bold">İKTİDAR</th>
                <th className="p-4 text-center text-white font-bold">MUHALEFET</th>
              </tr>
            </thead>
            <tbody>
              {policies.map((policy, index) => (
                <motion.tr
                  key={policy.category}
                  className="border-b border-gray-800 hover:bg-[#1A1A1A] transition-colors"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <td className="p-4 font-bold text-white">{policy.category}</td>
                  <td className="p-4 bg-gradient-to-br from-[#1A1A1A] to-black">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-2 mb-2 text-[#FFD700]">
                        <Check className="w-5 h-5" />
                        <span className="font-semibold">{policy.tip.action}</span>
                      </div>
                      <p className="text-sm text-gray-300">{policy.tip.status}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-2 mb-2 text-gray-500">
                        <X className="w-5 h-5" />
                        <span className="font-semibold">{policy.iktidar.action}</span>
                      </div>
                      <p className="text-sm text-gray-400">{policy.iktidar.status}</p>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-2 mb-2 text-gray-500">
                        <X className="w-5 h-5" />
                        <span className="font-semibold">{policy.muhalefet.action}</span>
                      </div>
                      <p className="text-sm text-gray-400">{policy.muhalefet.status}</p>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </motion.table>
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="inline-block bg-gradient-to-r from-[#8B0000] to-[#FF0000] p-6 rounded-2xl">
            <p className="text-xl font-bold text-white mb-2">TİP FARKI</p>
            <p className="text-sm text-gray-200">Söz değil, eylem. Vaat değil, proje. Hayal değil, gerçek.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
