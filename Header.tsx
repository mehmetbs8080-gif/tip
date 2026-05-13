import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import logoImg from "../../imports/xjCZN.jpg";

const menuItems = [
  { label: 'Ana Sayfa', href: '#hero' },
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Gündem', href: '#agenda' },
  { label: 'İlkelerimiz', href: '#principles' },
  { label: 'Gençlik', href: '#youth' },
  { label: 'Etkinlikler', href: '#events' },
  { label: 'Katıl', href: '#participate' },
  { label: 'Bağış', href: '#donation' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/95 backdrop-blur-md shadow-lg shadow-[#8B0000]/20' : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => handleNavClick('#hero')}
            whileHover={{ scale: 1.05 }}
          >
            <img src={logoImg} alt="TİP Logo" className="h-12 w-12 object-contain rounded-full border-2 border-[#FFD700]" />
            <div>
              <h1 className="text-xl font-bold text-[#FFD700] tracking-wider">TÜRKİYE İNKILAP PARTİSİ</h1>
              <p className="text-xs text-gray-400">Adalet • Liyakat • Güç</p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {menuItems.map((item, index) => (
              <motion.button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="text-sm text-gray-300 hover:text-[#FFD700] transition-colors relative group"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#8B0000] to-[#FFD700] group-hover:w-full transition-all duration-300" />
              </motion.button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-[#FFD700] hover:bg-[#8B0000]/20 rounded-md transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <motion.nav
            className="lg:hidden mt-4 p-4 bg-black/95 backdrop-blur-md rounded-lg border border-[#8B0000]/30"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            {menuItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="block w-full text-left py-3 px-4 text-gray-300 hover:text-[#FFD700] hover:bg-[#8B0000]/20 rounded-md transition-all"
              >
                {item.label}
              </button>
            ))}
          </motion.nav>
        )}
      </div>
    </motion.header>
  );
}
