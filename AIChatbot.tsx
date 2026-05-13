import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Send, X, Bot } from 'lucide-react';
import { useState } from 'react';

interface Message {
  type: 'user' | 'bot';
  content: string;
}

const quickQuestions = [
  'Ekonomi politikanız nedir?',
  'Gençler için neler yapacaksınız?',
  'Yargı bağımsızlığı nasıl sağlanacak?',
  'Eğitim sistemi nasıl değişecek?',
  'Göç politikanız nedir?',
  'İşsizlik sorununuze çözümünüz?',
];

const botResponses: Record<string, string> = {
  ekonomi: 'TİP ekonomi politikası: Üretim odaklı ekonomi, ithalat bağımlılığını azaltma, yerli üretimi artırma. Merkez Bankası tam bağımsız olacak. Teknoloji ihracatı ve AR-GE yatırımları öncelik. 3 yılda tek haneli enflasyon hedefi.',
  eğitim: 'Eğitim sisteminde liyakat esaslı reform yapacağız. Öğretmen kalitesi artırılacak, teknoloji entegrasyonu sağlanacak. PISA sıralamasında 5 yılda Top 20 hedefi. Torpil değil, başarı ölçüsü olacak.',
  güvenlik: 'Siber güvenlik, savunma sanayi ve teknoloji odaklı güvenlik stratejisi. Yerli yazılım ve AI destekli sistemler. Güvenlik kuvvetlerinde liyakat.',
  yargı: 'Yargı tamamen bağımsız olacak. Yargıçlar özerk kurulla atanacak, siyasi müdahale sıfır. Anayasal güvence. Yargı güven endeksi %80+ hedefi.',
  göç: 'Kontrollü, düzenli, insani göç politikası. Entegrasyon programları, geri dönüş teşvikleri. Türkiye\'nin güvenliği ve sosyal dengenin korunması öncelik.',
  işsizlik: '500K genç için ücretsiz teknoloji eğitimi + iş garantisi. Startup fonu 1 milyar TL. AI merkezi, yazılım akademisi. 5 yılda 1 milyon genç teknoloji sektöründe.',
};

export default function AIChatbot({ isOpen, onToggle }: { isOpen: boolean; onToggle: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    { type: 'bot', content: 'Merhaba! TİP AI asistanınım. Size nasıl yardımcı olabilirim? 🤖' },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = { type: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);

    // Simple AI response logic
    setTimeout(() => {
      let response = 'Bu konuda daha fazla bilgi için lütfen manifestomuzu inceleyin veya bizimle iletişime geçin.';

      const lowerInput = input.toLowerCase();
      if (lowerInput.includes('ekonomi') || lowerInput.includes('enflasyon')) {
        response = botResponses.ekonomi;
      } else if (lowerInput.includes('eğitim') || lowerInput.includes('okul')) {
        response = botResponses.eğitim;
      } else if (lowerInput.includes('güvenlik') || lowerInput.includes('savunma')) {
        response = botResponses.güvenlik;
      } else if (lowerInput.includes('yargı') || lowerInput.includes('adalet')) {
        response = botResponses.yargı;
      } else if (lowerInput.includes('göç') || lowerInput.includes('mülteci')) {
        response = botResponses.göç;
      } else if (lowerInput.includes('işsiz') || lowerInput.includes('iş') || lowerInput.includes('genç')) {
        response = botResponses.işsizlik;
      }

      const botMessage: Message = { type: 'bot', content: response };
      setMessages(prev => [...prev, botMessage]);
    }, 500);

    setInput('');
  };

  const handleQuickQuestion = (question: string) => {
    setInput(question);
    setTimeout(() => handleSend(), 100);
  };

  return (
    <>
      {/* Chatbot Toggle Button */}
      <motion.button
        onClick={onToggle}
        className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-r from-[#8B0000] to-[#FF0000] rounded-full shadow-lg shadow-[#8B0000]/50 flex items-center justify-center z-50 group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={isOpen ? {} : { scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ rotate: -90 }} animate={{ rotate: 0 }} exit={{ rotate: 90 }}>
              <X className="w-8 h-8 text-white" />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ rotate: -90 }} animate={{ rotate: 0 }} exit={{ rotate: 90 }}>
              <MessageCircle className="w-8 h-8 text-white" />
            </motion.div>
          )}
        </AnimatePresence>

        {!isOpen && (
          <span className="absolute -top-2 -right-2 w-6 h-6 bg-[#FFD700] rounded-full flex items-center justify-center text-black text-xs font-bold">
            AI
          </span>
        )}
      </motion.button>

      {/* Chatbot Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-3rem)] h-[600px] max-h-[calc(100vh-8rem)] bg-gradient-to-br from-[#1A1A1A] to-black rounded-2xl border-2 border-[#FFD700]/50 shadow-2xl overflow-hidden z-50 flex flex-col"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#8B0000] to-[#FF0000] p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#FFD700] rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="text-white font-bold">TİP AI Asistan</h3>
                  <p className="text-xs text-gray-200">Her zaman çevrimiçi</p>
                </div>
              </div>
              <button
                onClick={onToggle}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Quick Questions */}
            {messages.length === 1 && (
              <div className="p-4 border-b border-gray-800">
                <p className="text-xs text-gray-400 mb-2">Hızlı Sorular:</p>
                <div className="flex flex-wrap gap-2">
                  {quickQuestions.slice(0, 3).map((q, i) => (
                    <button
                      key={i}
                      onClick={() => handleQuickQuestion(q)}
                      className="px-3 py-1 bg-black/50 border border-gray-700 rounded-full text-xs text-gray-300 hover:border-[#FFD700] transition-all"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl ${
                      msg.type === 'user'
                        ? 'bg-gradient-to-r from-[#8B0000] to-[#FF0000] text-white'
                        : 'bg-black/50 border border-gray-700 text-gray-300'
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{msg.content}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-800">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Sorunuzu yazın..."
                  className="flex-1 px-4 py-3 bg-black/50 border border-gray-700 rounded-full text-white placeholder-gray-500 focus:border-[#FFD700] focus:outline-none text-sm"
                />
                <motion.button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="px-4 py-3 bg-gradient-to-r from-[#8B0000] to-[#FF0000] rounded-full text-white disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={input.trim() ? { scale: 1.05 } : {}}
                  whileTap={input.trim() ? { scale: 0.95 } : {}}
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
