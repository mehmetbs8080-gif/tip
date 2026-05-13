import { motion } from 'motion/react';
import { Newspaper, TrendingUp, ExternalLink, Hash } from 'lucide-react';

const mediaItems = [
  {
    type: 'Basın',
    source: 'Hürriyet',
    title: 'TİP Lideri: "Türkiye yeniden yükselecek"',
    date: '2026-05-12',
    url: '#',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=400&h=250&fit=crop',
  },
  {
    type: 'TV',
    source: 'CNN Türk',
    title: 'Canlı Yayın: Ekonomi Programı Tartışması',
    date: '2026-05-11',
    url: '#',
    image: 'https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=400&h=250&fit=crop',
  },
  {
    type: 'Basın',
    source: 'Milliyet',
    title: 'Genç seçmen TİP'e yöneliyor',
    date: '2026-05-10',
    url: '#',
    image: 'https://images.unsplash.com/photo-1586339949216-35c2747cc36d?w=400&h=250&fit=crop',
  },
  {
    type: 'Dijital',
    source: 'Sözcü',
    title: 'TİP manifestosu sosyal medyada viral oldu',
    date: '2026-05-09',
    url: '#',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=250&fit=crop',
  },
  {
    type: 'TV',
    source: 'Habertürk',
    title: 'Parti sözcüsünden önemli açıklamalar',
    date: '2026-05-08',
    url: '#',
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=250&fit=crop',
  },
  {
    type: 'Basın',
    source: 'Cumhuriyet',
    title: 'TİP'in dijital Türkiye projesi detaylandı',
    date: '2026-05-07',
    url: '#',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
  },
];

const trendingHashtags = [
  { tag: '#YeniTürkiye', tweets: '245K' },
  { tag: '#TİPGelecek', tweets: '182K' },
  { tag: '#LiyakatZamanı', tweets: '156K' },
  { tag: '#GençlikHareketi', tweets: '134K' },
  { tag: '#AdilYargı', tweets: '98K' },
];

export default function MediaCoverage() {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0A0A0A] to-black">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-white">
            MEDYADA <span className="text-[#FFD700]">TİP</span>
          </h2>
          <p className="text-xl text-gray-300">Basında çıkan haberler ve sosyal medya anları</p>
        </motion.div>

        {/* Media Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {mediaItems.map((item, index) => (
            <motion.a
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="bg-gradient-to-br from-[#1A1A1A] to-black rounded-2xl overflow-hidden border border-[#8B0000]/30 hover:border-[#FFD700]/70 transition-all h-full">
                {/* Image */}
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                  {/* Type Badge */}
                  <div className="absolute top-3 left-3 px-3 py-1 bg-[#FFD700] text-black text-xs font-bold rounded-full">
                    {item.type}
                  </div>

                  {/* Link Icon */}
                  <div className="absolute top-3 right-3 w-8 h-8 bg-black/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink className="w-4 h-4 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Newspaper className="w-4 h-4 text-[#FFD700]" />
                    <span className="text-sm font-bold text-[#FFD700]">{item.source}</span>
                    <span className="text-xs text-gray-500">•</span>
                    <span className="text-xs text-gray-500">
                      {new Date(item.date).toLocaleDateString('tr-TR')}
                    </span>
                  </div>
                  <h3 className="text-white font-bold line-clamp-2 group-hover:text-[#FFD700] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Trending Hashtags */}
        <motion.div
          className="max-w-4xl mx-auto bg-gradient-to-br from-[#1A1A1A] to-black p-8 rounded-2xl border-2 border-[#FFD700]/30"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-6">
            <TrendingUp className="w-8 h-8 text-[#FFD700]" />
            <h3 className="text-2xl font-black text-white">TREND HASHTAGLER</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {trendingHashtags.map((hashtag, index) => (
              <motion.div
                key={hashtag.tag}
                className="bg-black/50 p-4 rounded-lg border border-[#8B0000]/30 hover:border-[#FFD700]/70 transition-all cursor-pointer group"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Hash className="w-4 h-4 text-[#FFD700]" />
                  <span className="text-xs text-gray-500">Trend</span>
                </div>
                <p className="text-white font-bold mb-1 group-hover:text-[#FFD700] transition-colors">
                  {hashtag.tag}
                </p>
                <p className="text-sm text-gray-400">{hashtag.tweets} tweet</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-6 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-300">
              <span className="text-[#FFD700] font-bold">TİP</span>, sosyal medyada en çok konuşulan siyasi hareket! 🔥
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
