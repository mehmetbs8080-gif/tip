import { motion } from 'motion/react';
import { Calendar, MapPin, Clock, Users, Video, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const events = [
  {
    id: 1,
    type: 'Miting',
    title: 'İzmir Büyük Buluşma',
    date: '2026-05-18',
    time: '14:00',
    location: 'Gündoğdu Meydanı, İzmir',
    attendees: 50000,
    isOnline: false,
    mapUrl: 'https://maps.google.com/?q=Gündoğdu+Meydanı+İzmir',
  },
  {
    id: 2,
    type: 'Webinar',
    title: 'Dijital Türkiye Projesi - Online Sunum',
    date: '2026-05-20',
    time: '19:00',
    location: 'Online (Zoom)',
    attendees: 10000,
    isOnline: true,
    mapUrl: '#',
  },
  {
    id: 3,
    type: 'Gençlik',
    title: 'Ankara Gençlik Buluşması',
    date: '2026-05-22',
    time: '16:00',
    location: 'Atatürk Kültür Merkezi, Ankara',
    attendees: 5000,
    isOnline: false,
    mapUrl: 'https://maps.google.com/?q=Atatürk+Kültür+Merkezi+Ankara',
  },
  {
    id: 4,
    type: 'Miting',
    title: 'İstanbul Anadolu Yakası Mitingi',
    date: '2026-05-25',
    time: '13:00',
    location: 'Maltepe Sahil, İstanbul',
    attendees: 100000,
    isOnline: false,
    mapUrl: 'https://maps.google.com/?q=Maltepe+Sahil+İstanbul',
  },
  {
    id: 5,
    type: 'Webinar',
    title: 'Ekonomi Politikaları - Uzman Panel',
    date: '2026-05-27',
    time: '20:00',
    location: 'YouTube Canlı Yayın',
    attendees: 15000,
    isOnline: true,
    mapUrl: '#',
  },
  {
    id: 6,
    type: 'Gençlik',
    title: 'Teknoloji ve Girişimcilik Zirvesi',
    date: '2026-05-30',
    time: '10:00',
    location: 'Bilkent Cyberpark, Ankara',
    attendees: 3000,
    isOnline: false,
    mapUrl: 'https://maps.google.com/?q=Bilkent+Cyberpark+Ankara',
  },
];

const eventTypeColors: Record<string, string> = {
  Miting: '#FF0000',
  Webinar: '#FFD700',
  Gençlik: '#00FF88',
};

export default function EventsCalendar() {
  const [filter, setFilter] = useState<string>('Tümü');

  const filteredEvents = filter === 'Tümü'
    ? events
    : events.filter(e => e.type === filter);

  const handleRSVP = (eventTitle: string) => {
    alert(`${eventTitle} etkinliği için kayıt alındı! (Demo: Gerçek uygulamada form açılacak)`);
  };

  return (
    <section id="events" className="py-20 bg-gradient-to-b from-black to-[#0A0A0A]">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 text-white">
            ETKİNLİK <span className="text-[#FFD700]">TAKVİMİ</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8">Mitingler, webinarlar ve gençlik buluşmaları</p>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {['Tümü', 'Miting', 'Webinar', 'Gençlik'].map((type) => (
              <motion.button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-6 py-2 rounded-full font-bold transition-all ${
                  filter === type
                    ? 'bg-gradient-to-r from-[#8B0000] to-[#FF0000] text-white'
                    : 'bg-black/50 border border-gray-700 text-gray-400 hover:border-[#FFD700]'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {type}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              className="group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="bg-gradient-to-br from-[#1A1A1A] to-black p-6 rounded-2xl border-2 border-[#8B0000]/30 hover:border-[#FFD700]/70 transition-all h-full relative overflow-hidden">
                {/* Type Badge */}
                <div
                  className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold text-black"
                  style={{ backgroundColor: eventTypeColors[event.type] }}
                >
                  {event.type}
                </div>

                {/* Date */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#8B0000] to-[#FF0000] rounded-lg flex flex-col items-center justify-center">
                    <span className="text-2xl font-black text-white">
                      {new Date(event.date).getDate()}
                    </span>
                    <span className="text-xs text-gray-200">
                      {new Date(event.date).toLocaleDateString('tr-TR', { month: 'short' }).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white line-clamp-2 group-hover:text-[#FFD700] transition-colors">
                      {event.title}
                    </h3>
                  </div>
                </div>

                {/* Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Clock className="w-4 h-4 text-[#FFD700]" />
                    <span>{event.time}</span>
                  </div>

                  <div className="flex items-start gap-2 text-sm text-gray-400">
                    {event.isOnline ? (
                      <Video className="w-4 h-4 text-[#FFD700] flex-shrink-0 mt-0.5" />
                    ) : (
                      <MapPin className="w-4 h-4 text-[#FFD700] flex-shrink-0 mt-0.5" />
                    )}
                    <span className="line-clamp-2">{event.location}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Users className="w-4 h-4 text-[#FFD700]" />
                    <span>{event.attendees.toLocaleString('tr-TR')} katılımcı bekleniyor</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <motion.button
                    onClick={() => handleRSVP(event.title)}
                    className="flex-1 py-2 bg-gradient-to-r from-[#8B0000] to-[#FF0000] text-white font-bold rounded-full text-sm hover:shadow-lg hover:shadow-[#8B0000]/50 transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Kayıt Ol
                  </motion.button>

                  {!event.isOnline && (
                    <motion.a
                      href={event.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-black/50 border border-gray-700 text-gray-300 font-bold rounded-full text-sm hover:border-[#FFD700] transition-all flex items-center gap-1"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <MapPin className="w-4 h-4" />
                    </motion.a>
                  )}
                </div>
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
          <motion.button
            className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-[#FFD700] text-[#FFD700] font-bold rounded-full hover:bg-[#FFD700] hover:text-black transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Tüm Etkinlikler
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
