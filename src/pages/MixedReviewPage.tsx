import { useState, useCallback, useMemo } from 'react';
import QuestionCard from '../components/QuestionCard';
import VocabQuestionCard from '../components/VocabQuestionCard';
import ProgressBar from '../components/ProgressBar';
import QuizResultScreen from '../components/QuizResultScreen';
import { saveQuizResult } from '../hooks/useStorage';
import type { WrongAnswerDetail } from '../types';
import {
  buildMixedReviewQuestions,
  getMixedReviewSummary,
  MIXED_REVIEW_SECTION_ID,
  type MixedReviewItem,
} from '../utils/mixedReview';

interface MixedReviewPageProps {
  onNavigate: (page: string) => void;
}

const TARGET_QUESTION_COUNT = 15;

export default function MixedReviewPage({ onNavigate }: MixedReviewPageProps) {
  const summary = useMemo(() => getMixedReviewSummary(), []);
  const [sessionId, setSessionId] = useState(1);
  const [quizItems, setQuizItems] = useState<MixedReviewItem[]>(() =>
    buildMixedReviewQuestions(TARGET_QUESTION_COUNT)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [wrongAnswers, setWrongAnswers] = useState<WrongAnswerDetail[]>([]);
  const [finished, setFinished] = useState(false);

  const handleAnswer = useCallback(
    (isCorrect: boolean, selectedAnswer?: string) => {
      const newScore = isCorrect ? score + 1 : score;
      const newWrong = isCorrect ? wrongCount : wrongCount + 1;
      const currentItem = quizItems[currentIndex];

      if (!isCorrect && currentItem) {
        if (currentItem.kind === 'grammar') {
          const q = currentItem.question;
          const correctAns =
            q.type === 'fill-in-the-blank'
              ? q.correctAnswers.join(' / ')
              : q.correctAnswer;
          setWrongAnswers(prev => [
            ...prev,
            {
              questionNumber: currentIndex + 1,
              sentence: q.sentence,
              userAnswer: selectedAnswer ?? '',
              correctAnswer: correctAns,
              explanation: q.explanation,
              topic: currentItem.topicLabel,
            },
          ]);
        } else {
          const q = currentItem.question;
          setWrongAnswers(prev => [
            ...prev,
            {
              questionNumber: currentIndex + 1,
              sentence: q.sentence,
              userAnswer: selectedAnswer ?? '',
              correctAnswer: `${q.correctAnswer} (${q.optionMeanings[q.correctAnswer] ?? ''})`,
              explanation: q.sentenceTr,
              topic: currentItem.topicLabel,
            },
          ]);
        }
      }

      if (currentIndex + 1 >= quizItems.length) {
        saveQuizResult(MIXED_REVIEW_SECTION_ID, newScore, quizItems.length, 'grammar');
        setScore(newScore);
        setWrongCount(newWrong);
        setFinished(true);
      } else {
        setScore(newScore);
        setWrongCount(newWrong);
        setCurrentIndex(prev => prev + 1);
      }
    },
    [currentIndex, quizItems, score, wrongCount]
  );

  const handleRetry = useCallback(() => {
    setQuizItems(buildMixedReviewQuestions(TARGET_QUESTION_COUNT));
    setSessionId(prev => prev + 1);
    setCurrentIndex(0);
    setScore(0);
    setWrongCount(0);
    setWrongAnswers([]);
    setFinished(false);
  }, []);

  if (quizItems.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8 text-center">
        <p className="text-gray-500">Sistemde henüz soru bulunamadı.</p>
        <button
          onClick={() => onNavigate('home')}
          className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-xl"
        >
          Ana Sayfaya Dön
        </button>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <QuizResultScreen
          score={score}
          total={quizItems.length}
          sectionTitle={`Karma Genel Tekrar (${summary.grammarTopicCount} Gramer + Kelime Quizi)`}
          wrongAnswers={wrongAnswers}
          retryLabel={`🔄 Yeni Karma ${quizItems.length} Soru Çek`}
          onRetry={handleRetry}
          onHome={() => onNavigate('home')}
        />
      </div>
    );
  }

  const currentItem = quizItems[currentIndex];

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
            Genel Tekrar
          </span>
          <h2 className="text-base sm:text-lg font-bold text-gray-800">
            Karma 15 Soru Genel Tekrar Testi
          </h2>
        </div>
        <p className="text-sm text-gray-500">
          Sistemdeki {summary.grammarTopicCount} gramer konusu ve kelime quizinden her seferinde rastgele seçilen sorular.
        </p>
      </div>

      <ProgressBar
        current={currentIndex + 1}
        total={quizItems.length}
        correct={score}
        wrong={wrongCount}
        label="Genel Tekrar İlerlemesi"
      />

      {currentItem.kind === 'grammar' ? (
        <QuestionCard
          key={`mixed-${sessionId}-${currentIndex}-g-${currentItem.question.id}`}
          question={currentItem.question}
          questionNumber={currentIndex + 1}
          totalQuestions={quizItems.length}
          onAnswer={handleAnswer}
        />
      ) : (
        <VocabQuestionCard
          key={`mixed-${sessionId}-${currentIndex}-v-${currentItem.question.wordId}`}
          question={currentItem.question}
          questionNumber={currentIndex + 1}
          totalQuestions={quizItems.length}
          onAnswer={handleAnswer}
        />
      )}
    </div>
  );
}
