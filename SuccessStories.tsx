import { motion } from 'motion/react';
import { Quote, User, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

const stories = [
  {
    id: 1,
    name: 'Elif Yılmaz',
    age: 24,
    profession: 'Yazılım Geliştirici',
    city: 'İstanbul',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    quote: "TİP'in Yazılım Akademisi sayesinde hayatım değişti. 6 ay ücretsiz eğitim aldım, şimdi teknoloji şirketinde çalışıyorum. Geleceğime güvenle bakıyorum!",
    video: true,
  },
  {
    id: 2,
    name: 'Mehmet Kaya',
    age: 28,
    profession: 'Girişimci',
    city: 'Ankara',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    quote: "Startup fonundan hibe aldım. Şimdi 15 kişilik bir ekibim var. TİP sadece vaat etmiyor, gerçekten destek oluyor. Bu hareketin bir parçası olmaktan gurur duyuyorum.",
    video: false,
  },
  {
    id: 3,
    name: 'Zeynep Arslan',
    age: 22,
    profession: 'Üniversite Öğrencisi',
    city: 'İzmir',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    quote: "İlk defa bir siyasi partide sesimin duyulduğunu hissettim. Gençlik buluşmalarında fikirlerimizi paylaşıyoruz ve dinleniyoruz. Gerçek demokrasi bu!",
    video: true,
  },
  {
    id: 4,
    name: 'Can Demir',
    age: 26,
    profession: 'AI Uzmanı',
    city: 'Bursa',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
    quote: "Yurtdışına gitmek yerine Türkiye'de kalmayı seçtim. TİP'in teknoloji vizyonu beni umutlandırdı. Artık burada da kaliteli projeler yapabiliyorum.",
    video: false,
  },
  {
    id: 5,
    name: 'Ayşe Polat',
    age: 30,
    profession: 'Öğretmen',
    city: 'Antalya',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop',
    quote: "Eğitim sistemindeki liyakat vurgusu beni çok etkiledi. Sonunda çalışkanlığın değer gördüğü bir yapı var. TİP ile eğitim kaliteli hale gelecek.",
    video: true,
  },
];

export default function SuccessStories() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextStory = () => {
    setCurrentIndex((prev) => (prev + 1) % stories.length);
  };

  const prevStory = () => {
    setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length);
  };

  const currentStory = stories[currentIndex];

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
            BAŞARI <span className="text-[#FFD700]">HİKAYELERİ</span>
          </h2>
          <p className="text-xl text-gray-300">Gerçek insanlar, gerçek değişim hikayeleri</p>
        </motion.div>

        {/* Main Story Carousel */}
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="bg-gradient-to-br from-[#1A1A1A] to-black p-8 md:p-12 rounded-3xl border-2 border-[#FFD700]/30 relative"
            key={currentIndex}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
          >
            {/* Quote Icon */}
            <Quote className="absolute top-6 left-6 w-16 h-16 text-[#8B0000] opacity-20" />

            <div className="flex flex-col md:flex-row gap-8 items-center">
              {/* Profile Image */}
              <div className="relative">
                <div className="w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-[#FFD700] shadow-lg shadow-[#FFD700]/30">
                  <img
                    src={currentStory.image}
                    alt={currentStory.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {currentStory.video && (
                  <div className="absolute bottom-0 right-0 w-10 h-10 bg-[#FFD700] rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-black font-bold text-xs">VIDEO</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                <blockquote className="text-xl md:text-2xl text-white font-medium mb-6 leading-relaxed italic">
                  "{currentStory.quote}"
                </blockquote>

                <div className="flex items-center gap-3 justify-center md:justify-start">
                  <User className="w-5 h-5 text-[#FFD700]" />
                  <div>
                    <p className="text-white font-bold">
                      {currentStory.name}, {currentStory.age}
                    </p>
                    <p className="text-gray-400 text-sm">
                      {currentStory.profession} • {currentStory.city}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              <motion.button
                onClick={prevStory}
                className="p-3 bg-black/50 border border-gray-700 rounded-full hover:border-[#FFD700] transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft className="w-6 h-6 text-white" />
              </motion.button>

              <div className="flex gap-2">
                {stories.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      index === currentIndex ? 'w-8 bg-[#FFD700]' : 'bg-gray-600'
                    }`}
                  />
                ))}
              </div>

              <motion.button
                onClick={nextStory}
                className="p-3 bg-black/50 border border-gray-700 rounded-full hover:border-[#FFD700] transition-all"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight className="w-6 h-6 text-white" />
              </motion.button>
            </div>
          </motion.div>

          {/* Thumbnail Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">
            {stories.map((story, index) => (
              <motion.button
                key={story.id}
                onClick={() => setCurrentIndex(index)}
                className={`relative group ${
                  index === currentIndex ? 'ring-2 ring-[#FFD700] rounded-lg' : ''
                }`}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="aspect-square rounded-lg overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.name}
                    className={`w-full h-full object-cover transition-all ${
                      index === currentIndex ? 'opacity-100' : 'opacity-50 group-hover:opacity-75'
                    }`}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />
              </motion.button>
            ))}
          </div>
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-[#8B0000] to-[#FF0000] text-white font-bold rounded-full hover:shadow-lg hover:shadow-[#8B0000]/50 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Senin Hikayeni Paylaş
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
