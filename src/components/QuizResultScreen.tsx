import type { WrongAnswerDetail } from '../types';

interface QuizResultScreenProps {
  score: number;
  total: number;
  sectionTitle: string;
  wrongAnswers?: WrongAnswerDetail[];
  retryLabel?: string;
  onRetry: () => void;
  onHome: () => void;
}

export default function QuizResultScreen({
  score,
  total,
  sectionTitle,
  wrongAnswers = [],
  retryLabel,
  onRetry,
  onHome,
}: QuizResultScreenProps) {
  const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
  const emoji = percentage >= 80 ? '🎉' : percentage >= 60 ? '👍' : percentage >= 40 ? '📖' : '💪';
  const message = percentage >= 80
    ? 'Harika! Mükemmel bir sonuç!'
    : percentage >= 60
    ? 'İyi iş! Biraz daha pratikle daha da iyi olabilirsin.'
    : percentage >= 40
    ? 'Fena değil, ama konuyu tekrar etmeni öneririz.'
    : 'Endişelenme! Tekrar çözerek hızla ilerleyebilirsin.';

  return (
    <div className="space-y-6">
      <div className="animate-bounce-in max-w-md mx-auto text-center bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-gray-100">
        <div className="text-6xl mb-4">{emoji}</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Sınav Tamamlandı!</h2>
        <p className="text-sm font-medium text-gray-500 mb-6">{sectionTitle}</p>

        <div className="relative w-32 h-32 mx-auto mb-6">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className="text-gray-200"
            />
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeDasharray={`${percentage}, 100`}
              strokeLinecap="round"
              className={percentage >= 60 ? 'text-green-500' : percentage >= 40 ? 'text-yellow-500' : 'text-red-500'}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-3xl font-extrabold ${
              percentage >= 60 ? 'text-green-600'
              : percentage >= 40 ? 'text-yellow-600'
              : 'text-red-600'
            }`}>
              %{percentage}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 mb-2 flex-wrap">
          <span className="px-3 py-1 rounded-full bg-green-50 text-green-700 border border-green-200 text-sm font-bold">
            ✓ {score} Doğru
          </span>
          <span className="px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200 text-sm font-bold">
            ✕ {total - score} Yanlış
          </span>
        </div>
        <p className="text-base sm:text-lg font-bold text-gray-800 mb-1">
          {score} / {total} Doğru ({percentage} / 100 Puan)
        </p>
        <p className="text-sm text-gray-500 mb-8">{message}</p>

        <div className="flex flex-col gap-3">
          <button
            onClick={onRetry}
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-all shadow-md hover:shadow-lg active:scale-[0.98]"
          >
            {retryLabel ?? `🔄 Tekrar Çöz / Yeni Sınav (${total} Soru)`}
          </button>
          <button
            onClick={onHome}
            className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-semibold transition-colors"
          >
            ← Ana Sayfaya Dön
          </button>
        </div>
      </div>

      {wrongAnswers.length > 0 && (
        <div className="animate-fade-in max-w-2xl mx-auto bg-white rounded-2xl shadow-md p-5 sm:p-6 border border-red-100">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <span>📋</span>
              <span>Yanlış Yaptığınız Sorular ({wrongAnswers.length})</span>
            </h3>
            <span className="text-xs font-semibold text-red-600 bg-red-50 px-2.5 py-1 rounded-full border border-red-200">
              Doğru Cevapları İncele
            </span>
          </div>

          <div className="space-y-3">
            {wrongAnswers.map((item, idx) => (
              <div
                key={`${item.questionNumber}-${idx}`}
                className="p-4 rounded-xl bg-slate-50 border border-gray-200 text-left"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap mb-1.5">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Soru {item.questionNumber}
                  </span>
                  {item.topic && (
                    <span className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-200">
                      {item.topic}
                    </span>
                  )}
                </div>
                <p className="text-sm sm:text-base font-medium text-gray-800 mb-2.5">
                  {item.sentence}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm mb-2">
                  <div className="px-3 py-2 rounded-lg bg-red-50 border border-red-200 text-red-700">
                    <span className="font-semibold">Sizin Cevabınız:</span>{' '}
                    <span className="font-bold">{item.userAnswer || '—'}</span>
                  </div>
                  <div className="px-3 py-2 rounded-lg bg-green-50 border border-green-200 text-green-700">
                    <span className="font-semibold">Doğru Cevap:</span>{' '}
                    <span className="font-bold">{item.correctAnswer}</span>
                  </div>
                </div>
                {item.explanation && (
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed pt-2 border-t border-gray-200/80">
                    <span className="font-bold text-blue-600">💡 Açıklama:</span>{' '}
                    {item.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
