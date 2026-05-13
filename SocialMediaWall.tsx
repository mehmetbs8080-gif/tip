import { motion } from 'motion/react';
import { Twitter, Instagram, Youtube, Heart, MessageCircle, Repeat2 } from 'lucide-react';
import { useState } from 'react';

const socialPosts = [
  {
    platform: 'twitter',
    author: '@TIPOfficial',
    content: 'Türkiye yeniden yükselecek! İşte somut planımız: Liyakat, üretim, teknoloji. #YeniTürkiye',
    likes: 12500,
    retweets: 3400,
    comments: 890,
    time: '2 saat önce',
  },
  {
    platform: 'instagram',
    author: '@tip_turkiye',
    content: 'Gençlik buluşması İstanbul\'da muhteşem geçti! 🔥 Türkiye\'nin geleceği, sizsiniz!',
    likes: 18200,
    comments: 542,
    time: '5 saat önce',
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=400&h=400&fit=crop',
  },
  {
    platform: 'twitter',
    author: '@TIPLideri',
    content: 'İktidar vaat ediyor, muhalefet eleştiriyor. TİP çözüm üretiyor. Fark bu! 💪',
    likes: 9800,
    retweets: 2100,
    comments: 456,
    time: '8 saat önce',
  },
  {
    platform: 'youtube',
    author: 'TİP Resmi',
    content: 'Dijital Türkiye Projesi - Tam Sunum | 500K genç için teknoloji eğitimi',
    likes: 15600,
    comments: 1243,
    time: '1 gün önce',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=400&fit=crop',
  },
  {
    platform: 'instagram',
    author: '@tip_genclik',
    content: 'Yazılım Akademisi mezunları iş başında! Bu sadece başlangıç 🚀',
    likes: 11400,
    comments: 328,
    time: '1 gün önce',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=400&fit=crop',
  },
  {
    platform: 'twitter',
    author: '@TIPOfficial',
    content: 'Yargı bağımsızlığı pazarlık konusu değildir. Tarafsız yargı, güçlü Türkiye! ⚖️',
    likes: 14200,
    retweets: 4800,
    comments: 672,
    time: '2 gün önce',
  },
];

const platformIcons: Record<string, any> = {
  twitter: Twitter,
  instagram: Instagram,
  youtube: Youtube,
};

const platformColors: Record<string, string> = {
  twitter: '#1DA1F2',
  instagram: '#E4405F',
  youtube: '#FF0000',
};

export default function SocialMediaWall() {
  const [filter, setFilter] = useState<string>('all');

  const filteredPosts = filter === 'all'
    ? socialPosts
    : socialPosts.filter(post => post.platform === filter);

  return (
    <section className="py-20 bg-gradient-to-b from-black to-[#0A0A0A]">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-white">
            SOSYAL MEDYA <span className="text-[#FFD700]">DUVARI</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">Canlı feed: Twitter, Instagram ve YouTube</p>

          {/* Platform Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { id: 'all', label: 'Tümü', icon: null },
              { id: 'twitter', label: 'Twitter', icon: Twitter },
              { id: 'instagram', label: 'Instagram', icon: Instagram },
              { id: 'youtube', label: 'YouTube', icon: Youtube },
            ].map((platform) => {
              const Icon = platform.icon;
              return (
                <motion.button
                  key={platform.id}
                  onClick={() => setFilter(platform.id)}
                  className={`px-6 py-2 rounded-full font-bold transition-all flex items-center gap-2 ${
                    filter === platform.id
                      ? 'bg-gradient-to-r from-[#8B0000] to-[#FF0000] text-white'
                      : 'bg-black/50 border border-gray-700 text-gray-400 hover:border-[#FFD700]'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {platform.label}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Social Media Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post, index) => {
            const Icon = platformIcons[post.platform];
            const color = platformColors[post.platform];

            return (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-[#1A1A1A] to-black p-6 rounded-2xl border border-[#8B0000]/30 hover:border-[#FFD700]/70 transition-all group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ y: -5 }}
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: color + '20' }}
                    >
                      <Icon className="w-5 h-5" style={{ color }} />
                    </div>
                    <div>
                      <p className="text-white font-bold text-sm">{post.author}</p>
                      <p className="text-gray-500 text-xs">{post.time}</p>
                    </div>
                  </div>
                </div>

                {/* Image (if exists) */}
                {post.image && (
                  <div className="mb-4 rounded-lg overflow-hidden">
                    <img
                      src={post.image}
                      alt="Post"
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                )}

                {/* Content */}
                <p className="text-white mb-4 leading-relaxed">{post.content}</p>

                {/* Engagement Stats */}
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    <span>{(post.likes / 1000).toFixed(1)}K</span>
                  </div>
                  {post.retweets && (
                    <div className="flex items-center gap-1">
                      <Repeat2 className="w-4 h-4" />
                      <span>{(post.retweets / 1000).toFixed(1)}K</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.comments}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-300 mb-4">Bizi sosyal medyada takip edin!</p>
          <div className="flex justify-center gap-4">
            {[
              { icon: Twitter, url: 'https://twitter.com', color: '#1DA1F2' },
              { icon: Instagram, url: 'https://instagram.com', color: '#E4405F' },
              { icon: Youtube, url: 'https://youtube.com', color: '#FF0000' },
            ].map((social, index) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-black/50 border border-gray-700 rounded-full flex items-center justify-center hover:border-[#FFD700] transition-all group"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
