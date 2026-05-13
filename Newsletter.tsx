import { motion } from 'motion/react';
import { Mail, Send, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      alert('Lütfen geçerli bir e-posta adresi girin.');
      return;
    }

    alert(`${email} adresine haftalık bülten gönderilecek!`);
    setSubscribed(true);

    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 3000);
  };

  return (
    <section className="py-20 bg-gradient-to-b from-[#0A0A0A] to-black relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute top-10 right-10 w-96 h-96 bg-[#FFD700] rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="max-w-4xl mx-auto bg-gradient-to-br from-[#8B0000] via-[#FF0000] to-[#8B0000] p-1 rounded-3xl"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="bg-black p-8 md:p-12 rounded-3xl">
            <div className="text-center mb-8">
              <motion.div
                className="inline-block mb-4"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Mail className="w-16 h-16 text-[#FFD700] mx-auto" />
              </motion.div>

              <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
                HAFTALIK <span className="text-[#FFD700]">BÜLTEN</span>
              </h2>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto">
                TİP gündeminden, etkinliklerden ve önemli gelişmelerden haberdar olmak için
                e-bültenimize abone olun. Her hafta özel içerik!
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="max-w-2xl mx-auto">
              <div className="flex flex-col md:flex-row gap-3">
                <div className="flex-1 relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="E-posta adresiniz"
                    required
                    className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur border-2 border-gray-700 rounded-full text-white placeholder-gray-400 focus:border-[#FFD700] focus:outline-none transition-all"
                  />
                </div>

                <motion.button
                  type="submit"
                  className="px-8 py-4 bg-gradient-to-r from-[#FFD700] to-[#FF8800] text-black font-black rounded-full hover:shadow-lg hover:shadow-[#FFD700]/50 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Send className="w-5 h-5" />
                  Abone Ol
                </motion.button>
              </div>

              {subscribed && (
                <motion.div
                  className="mt-4 p-4 bg-green-900/30 border border-green-500 rounded-lg flex items-center justify-center gap-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-green-300 font-semibold">
                    Başarıyla abone oldunuz! Hoş geldiniz. 🎉
                  </span>
                </motion.div>
              )}
            </form>

            {/* Benefits */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { emoji: '📰', text: 'Haftalık TİP gündemi' },
                { emoji: '🎯', text: 'Etkinlik duyuruları' },
                { emoji: '💡', text: 'Özel politika analizleri' },
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  className="bg-white/5 backdrop-blur p-4 rounded-xl border border-gray-700 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <span className="text-3xl mb-2 block">{benefit.emoji}</span>
                  <p className="text-sm text-gray-300">{benefit.text}</p>
                </motion.div>
              ))}
            </div>

            <p className="text-xs text-gray-500 text-center mt-6">
              Gizliliğiniz bizim için önemli. E-posta adresiniz asla üçüncü şahıslarla paylaşılmaz.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
