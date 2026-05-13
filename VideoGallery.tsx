import { motion } from 'motion/react';
import { Play, Eye, Calendar, ExternalLink } from 'lucide-react';
import { useState } from 'react';

const videos = [
  {
    id: 1,
    title: 'Parti Lideri Ana Konuşması',
    thumbnail: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=800&h=450&fit=crop',
    duration: '12:45',
    views: '1.2M',
    date: '2026-05-10',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 2,
    title: 'İstanbul Mitingi - Tam Kayıt',
    thumbnail: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=800&h=450&fit=crop',
    duration: '45:20',
    views: '850K',
    date: '2026-05-05',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 3,
    title: 'Gençlik Buluşması Ankara',
    thumbnail: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&h=450&fit=crop',
    duration: '28:15',
    views: '620K',
    date: '2026-05-01',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 4,
    title: 'Ekonomi Programı Sunumu',
    thumbnail: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=450&fit=crop',
    duration: '18:30',
    views: '920K',
    date: '2026-04-28',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 5,
    title: 'Medya Röportajı - Canlı Yayın',
    thumbnail: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=800&h=450&fit=crop',
    duration: '35:40',
    views: '1.5M',
    date: '2026-04-25',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 6,
    title: 'Dijital Türkiye Projesi Tanıtımı',
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=450&fit=crop',
    duration: '22:10',
    views: '780K',
    date: '2026-04-20',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
];

export default function VideoGallery() {
  const [selectedVideo, setSelectedVideo] = useState<typeof videos[0] | null>(null);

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
            VİDEO <span className="text-[#FFD700]">GALERİSİ</span>
          </h2>
          <p className="text-xl text-gray-300">Konuşmalar, mitingler ve röportajlar</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              className="group cursor-pointer"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedVideo(video)}
            >
              <div className="bg-gradient-to-br from-[#1A1A1A] to-black rounded-2xl overflow-hidden border border-[#8B0000]/30 hover:border-[#FFD700]/70 transition-all">
                {/* Thumbnail */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                  {/* Play Button */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                  >
                    <div className="w-16 h-16 bg-[#FFD700] rounded-full flex items-center justify-center shadow-lg shadow-[#FFD700]/50">
                      <Play className="w-8 h-8 text-black ml-1" fill="black" />
                    </div>
                  </motion.div>

                  {/* Duration */}
                  <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-xs font-bold text-white">
                    {video.duration}
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-[#FFD700] transition-colors">
                    {video.title}
                  </h3>

                  <div className="flex items-center justify-between text-xs text-gray-400">
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      <span>{video.views} görüntülenme</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(video.date).toLocaleDateString('tr-TR')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Video Player Modal */}
        {selectedVideo && (
          <motion.div
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              className="w-full max-w-5xl"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-gradient-to-br from-[#1A1A1A] to-black rounded-2xl overflow-hidden border-2 border-[#FFD700]/50">
                {/* Video Player */}
                <div className="relative pt-[56.25%]">
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={selectedVideo.embedUrl}
                    title={selectedVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>

                {/* Info */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">{selectedVideo.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-400">
                        <div className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          <span>{selectedVideo.views} görüntülenme</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(selectedVideo.date).toLocaleDateString('tr-TR')}</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedVideo(null)}
                      className="text-gray-400 hover:text-white p-2 hover:bg-[#8B0000]/30 rounded-full transition-colors"
                    >
                      ✕
                    </button>
                  </div>

                  <motion.a
                    href={selectedVideo.embedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#8B0000] to-[#FF0000] text-white font-bold rounded-full hover:shadow-lg hover:shadow-[#8B0000]/50 transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink className="w-4 h-4" />
                    YouTube'da Aç
                  </motion.a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
