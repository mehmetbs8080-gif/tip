import { motion } from 'motion/react';
import { DollarSign, CreditCard, Smartphone, Building, Shield, TrendingUp } from 'lucide-react';
import { useState } from 'react';

const donationAmounts = [50, 100, 250, 500, 1000];
const membershipTypes = [
  { name: 'Destekçi', amount: 50, benefits: ['Dijital rozetler', 'E-bülten', 'Özel içerik erişimi'] },
  { name: 'Aktif Üye', amount: 100, benefits: ['Tüm destekçi hakları', 'Etkinliklere öncelik', 'TİP kartı'] },
  { name: 'Öncü', amount: 250, benefits: ['Tüm aktif üye hakları', 'Lider görüşmesi', 'Danışma kurulu'] },
];

export default function DonationSystem() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [donationType, setDonationType] = useState<'one-time' | 'monthly'>('one-time');
  const [showThankYou, setShowThankYou] = useState(false);

  const totalRaised = 2450000;
  const goal = 5000000;
  const donorCount = 12834;

  const handleDonate = () => {
    const amount = selectedAmount || parseInt(customAmount);
    if (!amount || amount < 10) {
      alert('Minimum bağış tutarı 10 TL\'dir.');
      return;
    }

    alert(`${amount} TL ${donationType === 'monthly' ? 'aylık' : 'tek seferlik'} bağış işlemi başlatıldı! (Demo: Gerçek uygulamada ödeme sayfasına yönlendirilecek)`);
    setShowThankYou(true);

    setTimeout(() => {
      setShowThankYou(false);
      setSelectedAmount(null);
      setCustomAmount('');
    }, 3000);
  };

  return (
    <section id="donation" className="py-20 bg-gradient-to-b from-black to-[#0A0A0A]">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-white">
            BAĞIŞ & <span className="text-[#FFD700]">DESTEK</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Türkiye'nin geleceğine yatırım yapın. Her katkı sayılır, şeffaf kullanılır.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Donation Form */}
          <motion.div
            className="bg-gradient-to-br from-[#1A1A1A] to-black p-8 rounded-3xl border-2 border-[#FFD700]/30"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-black text-white mb-6">Bağış Yap</h3>

            {/* Donation Type Toggle */}
            <div className="flex gap-2 mb-6 p-1 bg-black/50 rounded-full">
              <button
                onClick={() => setDonationType('one-time')}
                className={`flex-1 py-2 px-4 rounded-full font-bold transition-all ${
                  donationType === 'one-time'
                    ? 'bg-gradient-to-r from-[#8B0000] to-[#FF0000] text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Tek Seferlik
              </button>
              <button
                onClick={() => setDonationType('monthly')}
                className={`flex-1 py-2 px-4 rounded-full font-bold transition-all ${
                  donationType === 'monthly'
                    ? 'bg-gradient-to-r from-[#8B0000] to-[#FF0000] text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Aylık
              </button>
            </div>

            {/* Preset Amounts */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {donationAmounts.map((amount) => (
                <motion.button
                  key={amount}
                  onClick={() => {
                    setSelectedAmount(amount);
                    setCustomAmount('');
                  }}
                  className={`p-4 rounded-xl font-bold border-2 transition-all ${
                    selectedAmount === amount
                      ? 'bg-gradient-to-r from-[#8B0000] to-[#FF0000] border-[#FFD700] text-white'
                      : 'bg-black/50 border-gray-700 text-gray-300 hover:border-[#FFD700]'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {amount} ₺
                </motion.button>
              ))}
            </div>

            {/* Custom Amount */}
            <div className="mb-6">
              <label className="block text-sm text-gray-400 mb-2">Özel Tutar</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="number"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setSelectedAmount(null);
                  }}
                  placeholder="Farklı bir tutar girin"
                  className="w-full pl-10 pr-4 py-3 bg-black/50 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-[#FFD700] focus:outline-none"
                />
              </div>
            </div>

            {/* Payment Methods */}
            <div className="mb-6">
              <p className="text-sm text-gray-400 mb-3">Ödeme Yöntemi</p>
              <div className="grid grid-cols-3 gap-2">
                <button className="p-3 bg-black/50 border border-gray-700 rounded-lg hover:border-[#FFD700] transition-all">
                  <CreditCard className="w-6 h-6 text-gray-400 mx-auto" />
                  <p className="text-xs text-gray-500 mt-1">Kart</p>
                </button>
                <button className="p-3 bg-black/50 border border-gray-700 rounded-lg hover:border-[#FFD700] transition-all">
                  <Smartphone className="w-6 h-6 text-gray-400 mx-auto" />
                  <p className="text-xs text-gray-500 mt-1">QR</p>
                </button>
                <button className="p-3 bg-black/50 border border-gray-700 rounded-lg hover:border-[#FFD700] transition-all">
                  <Building className="w-6 h-6 text-gray-400 mx-auto" />
                  <p className="text-xs text-gray-500 mt-1">Havale</p>
                </button>
              </div>
            </div>

            {/* Donate Button */}
            <motion.button
              onClick={handleDonate}
              className="w-full py-4 bg-gradient-to-r from-[#8B0000] to-[#FF0000] text-white font-black rounded-full text-lg hover:shadow-lg hover:shadow-[#8B0000]/50 transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {donationType === 'monthly' ? 'Aylık Destek Ol' : 'Bağış Yap'}
            </motion.button>

            {/* Security Note */}
            <div className="mt-4 flex items-center gap-2 justify-center text-xs text-gray-500">
              <Shield className="w-4 h-4" />
              <span>256-bit SSL ile güvenli ödeme</span>
            </div>

            {/* Thank You Message */}
            {showThankYou && (
              <motion.div
                className="mt-4 p-4 bg-green-900/30 border border-green-500 rounded-lg text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <p className="text-green-300 font-bold">🙏 Teşekkür ederiz!</p>
                <p className="text-green-400 text-sm mt-1">Desteğiniz Türkiye\'nin geleceğini inşa ediyor.</p>
              </motion.div>
            )}
          </motion.div>

          {/* Stats & Membership */}
          <div className="space-y-6">
            {/* Stats */}
            <motion.div
              className="bg-gradient-to-br from-[#1A1A1A] to-black p-8 rounded-3xl border-2 border-[#8B0000]/30"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-black text-white mb-6 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-[#FFD700]" />
                Şeffaf Bağış Takibi
              </h3>

              <div className="mb-6">
                <div className="flex justify-between text-sm text-gray-400 mb-2">
                  <span>Toplanan</span>
                  <span>Hedef</span>
                </div>
                <div className="w-full h-4 bg-gray-800 rounded-full overflow-hidden mb-2">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#FFD700] to-[#FF0000]"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(totalRaised / goal) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5 }}
                  />
                </div>
                <div className="flex justify-between">
                  <span className="text-2xl font-black text-[#FFD700]">
                    {(totalRaised / 1000000).toFixed(1)}M ₺
                  </span>
                  <span className="text-lg font-bold text-gray-500">
                    {(goal / 1000000).toFixed(1)}M ₺
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-black/50 p-4 rounded-lg border border-gray-700">
                  <p className="text-3xl font-black text-white">{donorCount.toLocaleString('tr-TR')}</p>
                  <p className="text-sm text-gray-400">Bağışçı</p>
                </div>
                <div className="bg-black/50 p-4 rounded-lg border border-gray-700">
                  <p className="text-3xl font-black text-white">%{Math.round((totalRaised / goal) * 100)}</p>
                  <p className="text-sm text-gray-400">Hedefe</p>
                </div>
              </div>
            </motion.div>

            {/* Membership Tiers */}
            <motion.div
              className="bg-gradient-to-br from-[#1A1A1A] to-black p-8 rounded-3xl border-2 border-[#FFD700]/30"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-xl font-black text-white mb-6">Üyelik Paketleri</h3>

              <div className="space-y-4">
                {membershipTypes.map((tier, index) => (
                  <div
                    key={tier.name}
                    className="p-4 bg-black/50 border border-gray-700 rounded-lg hover:border-[#FFD700] transition-all"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-white">{tier.name}</h4>
                      <span className="text-[#FFD700] font-black">{tier.amount} ₺/ay</span>
                    </div>
                    <ul className="space-y-1">
                      {tier.benefits.map((benefit) => (
                        <li key={benefit} className="text-xs text-gray-400 flex items-center gap-2">
                          <span className="text-[#FFD700]">✓</span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
