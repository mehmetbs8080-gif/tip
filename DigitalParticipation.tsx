import { motion } from 'motion/react';
import { Users, MapPin, Lightbulb, BarChart3, Send, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';

export default function DigitalParticipation() {
  const [volunteerForm, setVolunteerForm] = useState({ name: '', email: '', phone: '', city: '' });
  const [representativeForm, setRepresentativeForm] = useState({ name: '', email: '', city: '', why: '' });
  const [ideaForm, setIdeaForm] = useState({ title: '', category: '', description: '' });
  const [pollAnswer, setPollAnswer] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleVolunteerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Gönüllü başvurunuz alındı! Ekibimiz en kısa sürede sizinle iletişime geçecek.');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleRepresentativeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Şehir temsilcisi başvurunuz alındı! Değerlendirme süreci başlatıldı.');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handleIdeaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Fikriniz kaydedildi! Ekibimiz değerlendirecek ve size geri dönüş yapacak.');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const handlePollVote = (option: string) => {
    setPollAnswer(option);
    alert(`"${option}" seçeneğine oy verildi! Teşekkürler.`);
  };

  return (
    <section id="participate" className="py-20 bg-gradient-to-b from-[#0A0A0A] to-black">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-white">
            DİJİTAL <span className="text-[#FFD700]">KATILIM</span>
          </h2>
          <p className="text-xl text-gray-300">Harekete katıl, sesini duyur, değişimi yarat</p>
        </motion.div>

        <Tabs.Root defaultValue="volunteer" className="max-w-5xl mx-auto">
          {/* Tabs List */}
          <Tabs.List className="flex flex-wrap justify-center gap-2 mb-8 p-2 bg-black/50 rounded-2xl border border-gray-800">
            <Tabs.Trigger
              value="volunteer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#8B0000] data-[state=active]:to-[#FF0000] data-[state=active]:text-white text-gray-400 hover:text-white"
            >
              <Users className="w-5 h-5" />
              <span className="hidden sm:inline">Gönüllü Ol</span>
            </Tabs.Trigger>
            <Tabs.Trigger
              value="representative"
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#8B0000] data-[state=active]:to-[#FF0000] data-[state=active]:text-white text-gray-400 hover:text-white"
            >
              <MapPin className="w-5 h-5" />
              <span className="hidden sm:inline">Şehir Temsilcisi</span>
            </Tabs.Trigger>
            <Tabs.Trigger
              value="idea"
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#8B0000] data-[state=active]:to-[#FF0000] data-[state=active]:text-white text-gray-400 hover:text-white"
            >
              <Lightbulb className="w-5 h-5" />
              <span className="hidden sm:inline">Fikir Gönder</span>
            </Tabs.Trigger>
            <Tabs.Trigger
              value="poll"
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#8B0000] data-[state=active]:to-[#FF0000] data-[state=active]:text-white text-gray-400 hover:text-white"
            >
              <BarChart3 className="w-5 h-5" />
              <span className="hidden sm:inline">Anket</span>
            </Tabs.Trigger>
          </Tabs.List>

          {/* Volunteer Content */}
          <Tabs.Content value="volunteer">
            <motion.div
              className="bg-gradient-to-br from-[#1A1A1A] to-black p-8 rounded-3xl border-2 border-[#FFD700]/30"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h3 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
                <Users className="w-8 h-8 text-[#FFD700]" />
                Gönüllü Başvurusu
              </h3>
              <p className="text-gray-400 mb-6">
                TİP ailesine katıl! Etkinliklere, kampanyalara ve sosyal medya çalışmalarına destek ol.
              </p>

              <form onSubmit={handleVolunteerSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Adınız Soyadınız"
                    value={volunteerForm.name}
                    onChange={(e) => setVolunteerForm({ ...volunteerForm, name: e.target.value })}
                    required
                    className="px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-[#FFD700] focus:outline-none"
                  />
                  <input
                    type="email"
                    placeholder="E-posta"
                    value={volunteerForm.email}
                    onChange={(e) => setVolunteerForm({ ...volunteerForm, email: e.target.value })}
                    required
                    className="px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-[#FFD700] focus:outline-none"
                  />
                  <input
                    type="tel"
                    placeholder="Telefon"
                    value={volunteerForm.phone}
                    onChange={(e) => setVolunteerForm({ ...volunteerForm, phone: e.target.value })}
                    required
                    className="px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-[#FFD700] focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Şehir"
                    value={volunteerForm.city}
                    onChange={(e) => setVolunteerForm({ ...volunteerForm, city: e.target.value })}
                    required
                    className="px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-[#FFD700] focus:outline-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-[#8B0000] to-[#FF0000] text-white font-bold rounded-full hover:shadow-lg hover:shadow-[#8B0000]/50 transition-all flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Send className="w-5 h-5" />
                  Başvuru Gönder
                </motion.button>
              </form>

              {submitted && (
                <motion.div
                  className="mt-4 p-4 bg-green-900/30 border border-green-500 rounded-lg flex items-center gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-green-300">Başvurunuz başarıyla gönderildi!</span>
                </motion.div>
              )}
            </motion.div>
          </Tabs.Content>

          {/* Representative Content */}
          <Tabs.Content value="representative">
            <motion.div
              className="bg-gradient-to-br from-[#1A1A1A] to-black p-8 rounded-3xl border-2 border-[#FFD700]/30"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h3 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
                <MapPin className="w-8 h-8 text-[#FFD700]" />
                Şehir Temsilcisi Başvurusu
              </h3>
              <p className="text-gray-400 mb-6">
                Şehrinde TİP'i temsil et! Lokal ekip kur, etkinlikler düzenle, hareketi büyüt.
              </p>

              <form onSubmit={handleRepresentativeSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Adınız Soyadınız"
                    value={representativeForm.name}
                    onChange={(e) => setRepresentativeForm({ ...representativeForm, name: e.target.value })}
                    required
                    className="px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-[#FFD700] focus:outline-none"
                  />
                  <input
                    type="email"
                    placeholder="E-posta"
                    value={representativeForm.email}
                    onChange={(e) => setRepresentativeForm({ ...representativeForm, email: e.target.value })}
                    required
                    className="px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-[#FFD700] focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Şehir"
                  value={representativeForm.city}
                  onChange={(e) => setRepresentativeForm({ ...representativeForm, city: e.target.value })}
                  required
                  className="px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-[#FFD700] focus:outline-none w-full"
                />
                <textarea
                  placeholder="Neden şehir temsilcisi olmak istiyorsunuz?"
                  value={representativeForm.why}
                  onChange={(e) => setRepresentativeForm({ ...representativeForm, why: e.target.value })}
                  required
                  rows={4}
                  className="px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-[#FFD700] focus:outline-none w-full resize-none"
                />

                <motion.button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-[#8B0000] to-[#FF0000] text-white font-bold rounded-full hover:shadow-lg hover:shadow-[#8B0000]/50 transition-all flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Send className="w-5 h-5" />
                  Başvuruyu Tamamla
                </motion.button>
              </form>

              {submitted && (
                <motion.div
                  className="mt-4 p-4 bg-green-900/30 border border-green-500 rounded-lg flex items-center gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-green-300">Başvurunuz başarıyla gönderildi!</span>
                </motion.div>
              )}
            </motion.div>
          </Tabs.Content>

          {/* Idea Content */}
          <Tabs.Content value="idea">
            <motion.div
              className="bg-gradient-to-br from-[#1A1A1A] to-black p-8 rounded-3xl border-2 border-[#FFD700]/30"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h3 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
                <Lightbulb className="w-8 h-8 text-[#FFD700]" />
                Fikir & Öneri Gönder
              </h3>
              <p className="text-gray-400 mb-6">
                Türkiye için çözüm fikriniz var mı? Politika önerilerinizi paylaşın!
              </p>

              <form onSubmit={handleIdeaSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Fikir Başlığı"
                  value={ideaForm.title}
                  onChange={(e) => setIdeaForm({ ...ideaForm, title: e.target.value })}
                  required
                  className="px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-[#FFD700] focus:outline-none w-full"
                />

                <select
                  value={ideaForm.category}
                  onChange={(e) => setIdeaForm({ ...ideaForm, category: e.target.value })}
                  required
                  className="px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white focus:border-[#FFD700] focus:outline-none w-full"
                >
                  <option value="">Kategori Seçin</option>
                  <option value="ekonomi">Ekonomi</option>
                  <option value="eğitim">Eğitim</option>
                  <option value="teknoloji">Teknoloji</option>
                  <option value="yargı">Yargı</option>
                  <option value="sağlık">Sağlık</option>
                  <option value="çevre">Çevre</option>
                  <option value="diğer">Diğer</option>
                </select>

                <textarea
                  placeholder="Fikrinizi detaylı olarak açıklayın..."
                  value={ideaForm.description}
                  onChange={(e) => setIdeaForm({ ...ideaForm, description: e.target.value })}
                  required
                  rows={6}
                  className="px-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-[#FFD700] focus:outline-none w-full resize-none"
                />

                <motion.button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-[#8B0000] to-[#FF0000] text-white font-bold rounded-full hover:shadow-lg hover:shadow-[#8B0000]/50 transition-all flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Send className="w-5 h-5" />
                  Fikri Gönder
                </motion.button>
              </form>

              {submitted && (
                <motion.div
                  className="mt-4 p-4 bg-green-900/30 border border-green-500 rounded-lg flex items-center gap-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-green-300">Fikriniz başarıyla gönderildi!</span>
                </motion.div>
              )}
            </motion.div>
          </Tabs.Content>

          {/* Poll Content */}
          <Tabs.Content value="poll">
            <motion.div
              className="bg-gradient-to-br from-[#1A1A1A] to-black p-8 rounded-3xl border-2 border-[#FFD700]/30"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h3 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
                <BarChart3 className="w-8 h-8 text-[#FFD700]" />
                Haftalık Anket
              </h3>
              <p className="text-xl text-white mb-8">
                Türkiye'nin en acil sorunu sizce hangisi?
              </p>

              <div className="space-y-3">
                {[
                  { option: 'Ekonomi ve enflasyon', percentage: 42 },
                  { option: 'Yargı bağımsızlığı', percentage: 28 },
                  { option: 'Genç işsizlik', percentage: 18 },
                  { option: 'Eğitim kalitesi', percentage: 12 },
                ].map((item) => (
                  <button
                    key={item.option}
                    onClick={() => handlePollVote(item.option)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                      pollAnswer === item.option
                        ? 'bg-gradient-to-r from-[#8B0000] to-[#FF0000] border-[#FFD700]'
                        : 'bg-black/50 border-gray-700 hover:border-[#FFD700]'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white font-semibold">{item.option}</span>
                      <span className="text-[#FFD700] font-bold">{item.percentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#FFD700] to-[#FF0000]"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </button>
                ))}
              </div>

              <p className="text-sm text-gray-500 text-center mt-6">
                Toplam 15,423 kişi katıldı
              </p>
            </motion.div>
          </Tabs.Content>
        </Tabs.Root>
      </div>
    </section>
  );
}
