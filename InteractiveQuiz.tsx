import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { CheckCircle, XCircle, Share2, RotateCcw } from 'lucide-react';

const quizQuestions = [
  {
    question: 'Yargı bağımsızlığı konusunda hangi yaklaşım doğrudur?',
    options: [
      'Hükümet yargıya müdahale edebilir',
      'Yargı tamamen bağımsız olmalı',
      'Seçilmiş kişiler yargıç atayabilmeli',
      'Yargı siyasi partilere yakın olmalı',
    ],
    correct: 1,
    explanation: 'TİP, yargının tamamen bağımsız olması gerektiğine inanır. Siyasi müdahale kabul edilemez.',
  },
  {
    question: 'Genç işsizlik sorununa en etkili çözüm?',
    options: [
      'Sadece vaat etmek',
      'Eğitim + İş garantisi programları',
      'Yurtdışına göç teşvik etmek',
      'Sorun yok demek',
    ],
    correct: 1,
    explanation: 'TİP, 500K genç için ücretsiz teknoloji eğitimi ve iş garantili programlar sunuyor.',
  },
  {
    question: 'Ekonomik büyüme için öncelik?',
    options: [
      'İthalat artırmak',
      'Yerli üretim + Teknoloji ihracatı',
      'Daha fazla borçlanmak',
      'Merkez Bankası\'na müdahale',
    ],
    correct: 1,
    explanation: 'TİP, ithalat bağımlılığını azaltıp yerli üretim ve teknoloji ihracatını hedefliyor.',
  },
  {
    question: 'Eğitim sisteminde ne olmalı?',
    options: [
      'Torpil devam etmeli',
      'Liyakat esaslı sistem',
      'Siyasi atamalara devam',
      'Değişiklik gereksiz',
    ],
    correct: 1,
    explanation: 'TİP, liyakat esaslı sistem ile öğretmen kalitesini ve eğitim standardını yükseltecek.',
  },
  {
    question: 'Türkiye\'nin geleceği için en önemli yatırım?',
    options: [
      'Klasik inşaat',
      'Teknoloji + AI + Yazılım',
      'Lüks projeler',
      'Yurtdışı borçlanma',
    ],
    correct: 1,
    explanation: 'TİP, Türkiye\'yi teknoloji üssü yapmak için AI, yazılım ve dijital altyapıya yatırım yapacak.',
  },
];

export default function InteractiveQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);

  const handleAnswer = (optionIndex: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(optionIndex);
    const isCorrect = optionIndex === quizQuestions[currentQuestion].correct;
    setAnswers([...answers, isCorrect]);
    if (isCorrect) setScore(score + 1);

    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        setShowResult(true);
      }
    }, 2000);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setAnswers([]);
  };

  const shareResult = async () => {
    const percentage = Math.round((score / quizQuestions.length) * 100);
    const message = `TİP Bilgi Testi'nden %${percentage} aldım! 🔥 Türkiye'nin geleceği için hazırım!`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'TİP Bilgi Testi Sonucum',
          text: message,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      alert('Sonuç paylaşım linki kopyalandı!');
    }
  };

  const percentage = Math.round((score / quizQuestions.length) * 100);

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
            İNTERAKTİF <span className="text-[#FFD700]">TEST</span>
          </h2>
          <p className="text-xl text-gray-300">Türkiye IQ'nuz kaç? TİP değerlerini ne kadar biliyorsunuz?</p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key={currentQuestion}
                className="bg-gradient-to-br from-[#1A1A1A] to-black p-8 md:p-12 rounded-3xl border-2 border-[#FFD700]/30"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
              >
                {/* Progress */}
                <div className="mb-8">
                  <div className="flex justify-between text-sm text-gray-400 mb-2">
                    <span>Soru {currentQuestion + 1}/{quizQuestions.length}</span>
                    <span>Doğru: {score}</span>
                  </div>
                  <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#8B0000] to-[#FFD700]"
                      initial={{ width: 0 }}
                      animate={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Question */}
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-8 leading-relaxed">
                  {quizQuestions[currentQuestion].question}
                </h3>

                {/* Options */}
                <div className="space-y-4">
                  {quizQuestions[currentQuestion].options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrect = index === quizQuestions[currentQuestion].correct;
                    const showCorrect = selectedAnswer !== null && isCorrect;
                    const showWrong = isSelected && !isCorrect;

                    return (
                      <motion.button
                        key={index}
                        onClick={() => handleAnswer(index)}
                        disabled={selectedAnswer !== null}
                        className={`w-full p-4 rounded-xl font-semibold text-left transition-all border-2 ${
                          showCorrect
                            ? 'bg-green-900/30 border-green-500 text-green-300'
                            : showWrong
                            ? 'bg-red-900/30 border-red-500 text-red-300'
                            : 'bg-black/50 border-gray-700 text-white hover:border-[#FFD700]'
                        } ${selectedAnswer !== null ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                        whileHover={selectedAnswer === null ? { scale: 1.02, x: 5 } : {}}
                        whileTap={selectedAnswer === null ? { scale: 0.98 } : {}}
                      >
                        <div className="flex items-center justify-between">
                          <span>{option}</span>
                          {showCorrect && <CheckCircle className="w-6 h-6" />}
                          {showWrong && <XCircle className="w-6 h-6" />}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>

                {/* Explanation */}
                {selectedAnswer !== null && (
                  <motion.div
                    className="mt-6 p-4 bg-gradient-to-r from-[#FFD700]/10 to-[#FF0000]/10 border border-[#FFD700]/30 rounded-lg"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <p className="text-gray-300 leading-relaxed">
                      <span className="text-[#FFD700] font-bold">💡 </span>
                      {quizQuestions[currentQuestion].explanation}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              <motion.div
                className="bg-gradient-to-br from-[#1A1A1A] to-black p-8 md:p-12 rounded-3xl border-2 border-[#FFD700]/50 text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <motion.div
                  className="text-8xl mb-6"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1, rotate: 360 }}
                  transition={{ type: 'spring', duration: 0.8 }}
                >
                  {percentage >= 80 ? '🏆' : percentage >= 60 ? '🎯' : percentage >= 40 ? '💪' : '📚'}
                </motion.div>

                <h3 className="text-4xl font-black text-white mb-4">TEST TAMAMLANDI!</h3>

                <div className="mb-8">
                  <p className="text-6xl font-black text-[#FFD700] mb-2">{percentage}%</p>
                  <p className="text-xl text-gray-300">
                    {quizQuestions.length} sorudan {score} doğru
                  </p>
                </div>

                <div className="mb-8 p-6 bg-black/50 rounded-xl border border-gray-700">
                  <p className="text-lg text-white leading-relaxed">
                    {percentage >= 80
                      ? '🔥 Harika! TİP değerlerini çok iyi biliyorsun. Türkiye\'nin geleceği için hazırsın!'
                      : percentage >= 60
                      ? '👍 İyi! TİP ile ilgileniyorsun. Biraz daha araştır, daha güçlü olacaksın!'
                      : percentage >= 40
                      ? '💪 Fena değil! TİP\'i daha yakından tanı, vizyonumuzu keşfet!'
                      : '📚 Başlangıç iyi! TİP manifestosunu oku, değişimin parçası ol!'}
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-4">
                  <motion.button
                    onClick={resetQuiz}
                    className="px-8 py-4 bg-gradient-to-r from-[#8B0000] to-[#FF0000] text-white font-bold rounded-full hover:shadow-lg hover:shadow-[#8B0000]/50 transition-all flex items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <RotateCcw className="w-5 h-5" />
                    Tekrar Dene
                  </motion.button>

                  <motion.button
                    onClick={shareResult}
                    className="px-8 py-4 bg-transparent border-2 border-[#FFD700] text-[#FFD700] font-bold rounded-full hover:bg-[#FFD700] hover:text-black transition-all flex items-center gap-2"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Share2 className="w-5 h-5" />
                    Paylaş
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
