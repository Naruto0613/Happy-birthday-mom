import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';
import type { LoveCard } from '../data/memoriesConfig';

interface LoveCardsSectionProps {
  cards: LoveCard[];
  onAddCard: (title: string, personalMessage: string) => void;
}

export const LoveCardsSection: React.FC<LoveCardsSectionProps> = ({ cards, onAddCard }) => {
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newMessage, setNewMessage] = useState('');

  const toggleCard = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newMessage.trim()) return;
    onAddCard(newTitle.trim(), newMessage.trim());
    setNewTitle('');
    setNewMessage('');
    setShowAddForm(false);
  };

  return (
    <section
      id="love"
      className="py-24 md:py-32 px-6 md:px-12 bg-[#F8F5EF] paper-grain border-b border-[#756354]/12"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] uppercase text-[#756354] mb-3">
              Тандаа хайртай байдаг шалтгаанууд
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#292724] leading-[1.12] text-balance">
              Анзааралгүй үлдээдэг таны минь намуухан нигүүлсэл бүр.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2.5 text-xs font-medium bg-[#EFE8DC] text-[#292724] border border-[#756354]/20 hover:border-[#756354] transition-colors cursor-pointer whitespace-nowrap min-h-[42px]"
          >
            <Plus className="w-3.5 h-3.5 text-[#756354]" />
            <span>{showAddForm ? 'Маягт хаах' : 'Шинэ карт нэмэх'}</span>
          </button>
        </div>

        <AnimatePresence>
          {showAddForm && (
            <motion.form
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              onSubmit={handleSubmit}
              className="mb-12 p-6 sm:p-8 bg-[#FCF9F2] border border-[#C6A875]/50 max-w-2xl"
            >
              <h3 className="font-serif text-2xl text-[#292724] mb-4">
                Ээжийгээ хайрлах шинэ шалтгаан нэмэх
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#756354] mb-1.5">
                    Картын гарчиг
                  </label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Жнь: Таны инээд өрөөг дүүргэдэг тэр мэдрэмж"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F5EF] border border-[#756354]/25 focus:outline-none focus:border-[#292724]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#756354] mb-1.5">
                    Дарахад харагдах чин сэтгэлийн зурвас
                  </label>
                  <textarea
                    rows={3}
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Хувийн дурсамж эсвэл талархлын үгээ бичээрэй..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8F5EF] border border-[#756354]/25 focus:outline-none focus:border-[#292724]"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#292724] text-[#F8F5EF] text-xs font-medium hover:bg-[#3f3b36] transition-colors cursor-pointer"
                >
                  Карт хадгалах
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card) => {
            const isRevealed = Boolean(revealedIds[card.id]);
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => toggleCard(card.id)}
                aria-expanded={isRevealed}
                className={`text-left p-7 sm:p-8 transition-all duration-300 cursor-pointer border min-h-[220px] flex flex-col justify-between focus-visible:outline-2 focus-visible:outline-[#C6A875] ${
                  isRevealed
                    ? 'bg-[#FCF9F2] border-[#C6A875] shadow-[0_20px_45px_-22px_rgba(41,39,36,0.2)]'
                    : 'bg-[#EFE8DC]/70 border-[#756354]/15 hover:bg-[#FCF9F2] hover:border-[#756354]/35'
                }`}
              >
                <div>
                  <span className="text-xs tracking-[0.18em] text-[#756354] tabular-nums block mb-3">
                    {card.index}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-[26px] text-[#292724] leading-snug">
                    {card.title}
                  </h3>
                </div>

                <div className="mt-6">
                  {isRevealed ? (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35 }}
                      className="font-serif italic text-xl text-[#292724] leading-relaxed"
                    >
                      “{card.personalMessage}”
                    </motion.p>
                  ) : (
                    <p className="text-xs tracking-wide text-[#756354]">
                      {card.shortPrompt} →
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
