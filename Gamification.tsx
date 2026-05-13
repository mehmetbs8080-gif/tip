import { motion } from 'motion/react';
import { Trophy, Star, Target, Award, TrendingUp, Users } from 'lucide-react';
import { useState, useEffect } from 'react';

const badges = [
  { id: 1, name: 'İlk Adım', icon: Star, description: 'İlk kez giriş yaptınız', unlocked: true, color: '#FFD700' },
  { id: 2, name: 'Destekçi', icon: Award, description: 'İlk bağışınızı yaptınız', unlocked: true, color: '#FF6600' },
  { id: 3, name: 'Aktivist', icon: Users, description: '5 etkinliğe katıldınız', unlocked: false, color: '#FF0000' },
  { id: 4, name: 'Lider', icon: Trophy, description: '10 kişiyi davet ettiniz', unlocked: false, color: '#8B0000' },
  { id: 5, name: 'Vizyoner', icon: Target, description: 'Tüm manifestoyu okudunuz', unlocked: true, color: '#00FF88' },
];

const leaderboard = [
  { rank: 1, name: 'Ahmet Y.', city: 'İstanbul', points: 12450 },
  { rank: 2, name: 'Elif K.', city: 'Ankara', points: 11820 },
  { rank: 3, name: 'Mehmet D.', city: 'İzmir', points: 10390 },
  { rank: 4, name: 'Zeynep A.', city: 'Bursa', points: 9875 },
  { rank: 5, name: 'Can P.', city: 'Antalya', points: 9210 },
  { rank: 6, name: 'Ayşe M.', city: 'Adana', points: 8640 },
  { rank: 7, name: 'Burak T.', city: 'Konya', points: 7890 },
  { rank: 8, name: 'Selin R.', city: 'Gaziantep', points: 7325 },
];

export default function Gamification() {
  const [userPoints, setUserPoints] = useState(850);
  const [userRank, setUserRank] = useState(142);
  const [level, setLevel] = useState(3);

  const nextLevelPoints = (level + 1) * 500;
  const progress = (userPoints % 500) / 500 * 100;

  return (
    <section className="py-20 bg-gradient-to-b from-black to-[#0A0A0A]">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Trophy className="w-16 h-16 text-[#FFD700] mx-auto mb-4" />
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-white">
            GAMİFİKASYON <span className="text-[#FFD700]">SİSTEMİ</span>
          </h2>
          <p className="text-xl text-gray-300">Katıl, puan kazan, lider ol!</p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* User Stats */}
          <motion.div
            className="bg-gradient-to-br from-[#1A1A1A] to-black p-8 rounded-3xl border-2 border-[#FFD700]/30"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-[#FFD700]" />
              Profiliniz
            </h3>

            <div className="space-y-6">
              {/* Level */}
              <div className="bg-black/50 p-6 rounded-xl border border-gray-700">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-gray-400">Seviye</span>
                  <span className="text-4xl font-black text-[#FFD700]">{level}</span>
                </div>
                <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden mb-2">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#FFD700] to-[#FF0000]"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 1 }}
                  />
                </div>
                <p className="text-sm text-gray-500">
                  {userPoints}/{nextLevelPoints} puan (Seviye {level + 1} için)
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-black/50 p-4 rounded-lg border border-gray-700">
                  <p className="text-3xl font-black text-white mb-1">{userPoints}</p>
                  <p className="text-sm text-gray-400">Toplam Puan</p>
                </div>
                <div className="bg-black/50 p-4 rounded-lg border border-gray-700">
                  <p className="text-3xl font-black text-[#FFD700]">#{userRank}</p>
                  <p className="text-sm text-gray-400">Sıralama</p>
                </div>
                <div className="bg-black/50 p-4 rounded-lg border border-gray-700">
                  <p className="text-3xl font-black text-white">{badges.filter(b => b.unlocked).length}</p>
                  <p className="text-sm text-gray-400">Rozet</p>
                </div>
                <div className="bg-black/50 p-4 rounded-lg border border-gray-700">
                  <p className="text-3xl font-black text-white">85%</p>
                  <p className="text-sm text-gray-400">Tamamlama</p>
                </div>
              </div>

              {/* How to Earn Points */}
              <div className="bg-gradient-to-r from-[#8B0000]/20 to-[#FFD700]/10 p-4 rounded-lg border border-[#FFD700]/30">
                <h4 className="text-white font-bold mb-3">Puan Kazanma Yolları:</h4>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-center gap-2">
                    <span className="text-[#FFD700]">+50</span> Etkinliklere katıl
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#FFD700]">+100</span> Sosyal medyada paylaş
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#FFD700]">+200</span> Bağış yap
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-[#FFD700]">+150</span> Arkadaş davet et
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Leaderboard */}
          <motion.div
            className="bg-gradient-to-br from-[#1A1A1A] to-black p-8 rounded-3xl border-2 border-[#8B0000]/30"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
              <Trophy className="w-8 h-8 text-[#FFD700]" />
              Liderlik Tablosu
            </h3>

            <div className="space-y-3">
              {leaderboard.map((user, index) => {
                const isTopThree = user.rank <= 3;
                const medalColors = ['#FFD700', '#C0C0C0', '#CD7F32'];

                return (
                  <motion.div
                    key={user.rank}
                    className={`p-4 rounded-xl border transition-all ${
                      isTopThree
                        ? 'bg-gradient-to-r from-[#8B0000]/30 to-black border-[#FFD700]/50'
                        : 'bg-black/50 border-gray-700'
                    }`}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ x: 5, scale: 1.02 }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center font-black"
                          style={{
                            backgroundColor: isTopThree ? medalColors[user.rank - 1] + '30' : '#1A1A1A',
                            color: isTopThree ? medalColors[user.rank - 1] : '#666',
                            border: isTopThree ? `2px solid ${medalColors[user.rank - 1]}` : '2px solid #333',
                          }}
                        >
                          {user.rank}
                        </div>
                        <div>
                          <p className="text-white font-bold">{user.name}</p>
                          <p className="text-xs text-gray-500">{user.city}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-black text-[#FFD700]">
                          {user.points.toLocaleString('tr-TR')}
                        </p>
                        <p className="text-xs text-gray-500">puan</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              className="mt-6 text-center"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              <button className="text-[#FFD700] font-semibold hover:underline">
                Tam Tabloyu Gör →
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Badges Section */}
        <motion.div
          className="mt-12 max-w-6xl mx-auto bg-gradient-to-br from-[#1A1A1A] to-black p-8 rounded-3xl border-2 border-[#FFD700]/30"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
            <Award className="w-8 h-8 text-[#FFD700]" />
            Rozetler & Başarımlar
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {badges.map((badge, index) => {
              const Icon = badge.icon;
              return (
                <motion.div
                  key={badge.id}
                  className={`p-6 rounded-xl text-center transition-all ${
                    badge.unlocked
                      ? 'bg-gradient-to-br from-[#8B0000]/30 to-black border-2 border-[#FFD700]/50'
                      : 'bg-black/30 border border-gray-800 opacity-50'
                  }`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: badge.unlocked ? 1 : 0.5, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={badge.unlocked ? { scale: 1.05, y: -5 } : {}}
                >
                  <div
                    className={`w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center ${
                      badge.unlocked ? '' : 'grayscale'
                    }`}
                    style={{
                      backgroundColor: badge.unlocked ? badge.color + '30' : '#1A1A1A',
                      border: `2px solid ${badge.unlocked ? badge.color : '#333'}`,
                    }}
                  >
                    <Icon
                      className="w-8 h-8"
                      style={{ color: badge.unlocked ? badge.color : '#666' }}
                    />
                  </div>
                  <h4 className="text-white font-bold mb-1 text-sm">{badge.name}</h4>
                  <p className="text-xs text-gray-500">{badge.description}</p>
                  {badge.unlocked && (
                    <p className="text-xs text-[#FFD700] mt-2">✓ Açıldı!</p>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
