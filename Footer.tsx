import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Twitter, Instagram, Youtube, Facebook, Linkedin } from 'lucide-react';
import logoImg from "../../imports/xjCZN.jpg";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-[#0A0A0A] to-black border-t border-[#8B0000]/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo & About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logoImg} alt="TİP Logo" className="h-12 w-12 object-contain rounded-full border-2 border-[#FFD700]" />
              <div>
                <h3 className="text-xl font-black text-[#FFD700]">TİP</h3>
                <p className="text-xs text-gray-500">Türkiye İnkılap Partisi</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              Adalet, liyakat ve güçlü devlet için yeni nesil siyasi hareket.
              Türkiye yeniden yükselecek.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Twitter, url: '#', color: '#1DA1F2' },
                { icon: Instagram, url: '#', color: '#E4405F' },
                { icon: Youtube, url: '#', color: '#FF0000' },
                { icon: Facebook, url: '#', color: '#1877F2' },
                { icon: Linkedin, url: '#', color: '#0A66C2' },
              ].map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-black/50 border border-gray-700 rounded-full flex items-center justify-center group hover:border-[#FFD700] transition-all"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Hızlı Erişim</h4>
            <ul className="space-y-2">
              {[
                { label: 'Ana Sayfa', href: '#hero' },
                { label: 'Manifesto', href: '#manifesto' },
                { label: 'Gündem', href: '#agenda' },
                { label: 'İlkelerimiz', href: '#principles' },
                { label: 'Gençlik', href: '#youth' },
                { label: 'Etkinlikler', href: '#events' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-[#FFD700] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Kaynaklar</h4>
            <ul className="space-y-2">
              {[
                'Basın Bültenleri',
                'Video Galeri',
                'Belgeler',
                'SSS',
                'Gizlilik Politikası',
                'Kullanım Şartları',
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm text-gray-400 hover:text-[#FFD700] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">İletişim</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-gray-400">
                <MapPin className="w-5 h-5 text-[#FFD700] flex-shrink-0 mt-0.5" />
                <span>Kızılay, Ankara, Türkiye</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Phone className="w-5 h-5 text-[#FFD700]" />
                <a href="tel:+903121234567" className="hover:text-[#FFD700] transition-colors">
                  +90 (312) 123 45 67
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-gray-400">
                <Mail className="w-5 h-5 text-[#FFD700]" />
                <a href="mailto:iletisim@tip.org.tr" className="hover:text-[#FFD700] transition-colors">
                  iletisim@tip.org.tr
                </a>
              </li>
            </ul>

            <motion.a
              href="#participate"
              className="mt-4 inline-block px-6 py-3 bg-gradient-to-r from-[#8B0000] to-[#FF0000] text-white font-bold rounded-full text-sm hover:shadow-lg hover:shadow-[#8B0000]/50 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Hemen Katıl
            </motion.a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              © {currentYear} Türkiye İnkılap Partisi. Tüm hakları saklıdır.
            </p>
            <p className="text-sm text-gray-500">
              Made with <span className="text-red-500">❤️</span> for Turkey's future
            </p>
          </div>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[#8B0000] via-[#FFD700] to-[#8B0000]" />
    </footer>
  );
}
