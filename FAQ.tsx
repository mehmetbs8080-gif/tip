import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, Plus, Minus } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    category: 'Parti Hakkında',
    questions: [
      {
        q: 'TİP nedir? Partinizin ana amacı nedir?',
        a: 'Türk İnkılap Partisi (TİP), Türkiye\'de liyakat, adalet ve üretim odaklı yeni bir siyasi hareket. Amacımız, tarafsız yargı, güçlü ekonomi, kaliteli eğitim ve teknoloji odaklı bir Türkiye inşa etmek.',
      },
      {
        q: 'TİP diğer partilerden nasıl farklı?',
        a: 'İktidar vaat ediyor, muhalefet eleştiriyor. TİP somut projelerle çözüm üretiyor. Gençlere sadece oy vermekle kalmayıp yönetme hakkı tanıyoruz. Her politika ölçülebilir, şeffaf ve hesap verilebilir.',
      },
      {
        q: 'Partinizin finansmanı nasıl sağlanıyor?',
        a: 'TİP, şeffaf bağış sistemiyle finanse ediliyor. Her bağış kaydediliyor ve dijital platformda takip edilebiliyor. Devlet desteği ve üye aidatlarıyla birlikte tüm gelir-gider açık şekilde paylaşılıyor.',
      },
    ],
  },
  {
    category: 'Üyelik',
    questions: [
      {
        q: 'Nasıl üye olabilirim?',
        a: 'Web sitemizdeki "Partiye Katıl" veya "Dijital Katılım" bölümünden online başvuru yapabilirsiniz. Üyelik formu doldurduktan sonra ekibimiz sizinle iletişime geçecek.',
      },
      {
        q: 'Üyelik ücreti var mı?',
        a: 'Temel üyelik ücretsizdir. Ama aktif destek vermek isteyenler için Destekçi (50₺/ay), Aktif Üye (100₺/ay) ve Öncü (250₺/ay) paketlerimiz bulunmaktadır. Her paket farklı faydalar sunar.',
      },
      {
        q: 'Gönüllü olarak nasıl katkı sağlayabilirim?',
        a: 'Sosyal medya paylaşımları, etkinliklere katılım, lokal organizasyon ve kampanya desteği gibi birçok alanda gönüllü olabilirsiniz. "Dijital Katılım" bölümünden başvuru yapın!',
      },
    ],
  },
  {
    category: 'Politikalar',
    questions: [
      {
        q: 'Ekonomi politikanız nedir?',
        a: 'Üretim odaklı ekonomi. İthalat bağımlılığını azaltıp yerli üretimi artıracağız. Merkez Bankası tam bağımsız olacak. Teknoloji ihracatı ve AR-GE yatırımları önceliğimiz. 3 yılda tek haneli enflasyon hedefi.',
      },
      {
        q: 'Gençler için neler yapacaksınız?',
        a: '500K genç için ücretsiz yazılım/teknoloji eğitimi + iş garantisi. 1 milyar TL startup fonu. AI ve teknoloji merkezi. Savunma sanayi okulu. Hedef: 5 yılda 1 milyon genç teknoloji sektöründe.',
      },
      {
        q: 'Yargı bağımsızlığı nasıl sağlanacak?',
        a: 'Yargıçlar özerk kurulla atanacak. Siyasi müdahale sıfır. Anayasal güvence altına alınacak. Liyakat esaslı sistem. Yargı güven endeksi hedefi %80+.',
      },
    ],
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const toggleFAQ = (categoryIndex: number, questionIndex: number) => {
    const key = `${categoryIndex}-${questionIndex}`;
    setOpenIndex(openIndex === key ? null : key);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-black to-[#0A0A0A]">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <HelpCircle className="w-16 h-16 text-[#FFD700] mx-auto mb-4" />
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-white">
            SIKÇA SORULAN <span className="text-[#FFD700]">SORULAR</span>
          </h2>
          <p className="text-xl text-gray-300">Merak ettikleriniz burada!</p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-8">
          {faqs.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-2xl font-black text-[#FFD700] mb-4">{category.category}</h3>

              <div className="space-y-3">
                {category.questions.map((faq, questionIndex) => {
                  const key = `${categoryIndex}-${questionIndex}`;
                  const isOpen = openIndex === key;

                  return (
                    <motion.div
                      key={questionIndex}
                      className="bg-gradient-to-br from-[#1A1A1A] to-black rounded-2xl border border-[#8B0000]/30 hover:border-[#FFD700]/50 transition-all overflow-hidden"
                      whileHover={{ x: 5 }}
                    >
                      <button
                        onClick={() => toggleFAQ(categoryIndex, questionIndex)}
                        className="w-full p-6 flex items-start justify-between gap-4 text-left group"
                      >
                        <span className="text-lg font-bold text-white group-hover:text-[#FFD700] transition-colors flex-1">
                          {faq.q}
                        </span>
                        <motion.div
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          className="flex-shrink-0"
                        >
                          {isOpen ? (
                            <Minus className="w-6 h-6 text-[#FFD700]" />
                          ) : (
                            <Plus className="w-6 h-6 text-gray-500 group-hover:text-[#FFD700] transition-colors" />
                          )}
                        </motion.div>
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <div className="px-6 pb-6 text-gray-300 leading-relaxed border-t border-gray-800 pt-4">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-400 mb-4">Sorunuza cevap bulamadınız mı?</p>
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-[#8B0000] to-[#FF0000] text-white font-bold rounded-full hover:shadow-lg hover:shadow-[#8B0000]/50 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Bize Ulaşın
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
