import React, { useState, useEffect } from 'react';
import type { ChallengeQuestion } from '../constants/challengeQuestions';
import { CloseIcon, CheckCircleIcon, XCircleIcon } from './icons';

interface ChallengeModalProps {
  question: ChallengeQuestion;
  onClose: () => void;
  onNext: () => void;
  isLastQuestion: boolean;
}

const ChallengeModal: React.FC<ChallengeModalProps> = ({ question, onClose, onNext, isLastQuestion }) => {
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const isCorrect = selectedAnswerIndex === question.correctAnswerIndex;

  useEffect(() => {
    // Reset state when question changes
    setSelectedAnswerIndex(null);
    setIsSubmitted(false);
  }, [question]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  const handleCheckAnswer = () => {
    if (selectedAnswerIndex !== null) {
      setIsSubmitted(true);
    }
  };
  
  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="challenge-title"
    >
      <div
        className="bg-slate-50 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-4 border-b border-slate-200 sticky top-0 bg-slate-50 z-10">
          <h2 id="challenge-title" className="text-2xl font-bold text-blue-800">Câu hỏi số {question.id}</h2>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200" aria-label="Đóng">
            <CloseIcon className="w-6 h-6 text-slate-600" />
          </button>
        </header>

        <main className="p-8 space-y-6">
          <div className="text-lg text-slate-800 text-justify">{question.question}</div>
          
          <div className="space-y-3">
            {question.options.map((option, index) => {
              let buttonClass = 'w-full text-left p-4 rounded-lg border-2 transition-colors duration-200';
              if (isSubmitted) {
                if (index === question.correctAnswerIndex) {
                  buttonClass += ' bg-green-100 border-green-500 text-green-800 font-semibold';
                } else if (index === selectedAnswerIndex) {
                  buttonClass += ' bg-red-100 border-red-500 text-red-800';
                } else {
                  buttonClass += ' border-slate-300 bg-white opacity-60';
                }
              } else {
                  if (index === selectedAnswerIndex) {
                      buttonClass += ' bg-blue-100 border-blue-500 ring-2 ring-blue-300';
                  } else {
                      buttonClass += ' bg-white border-slate-300 hover:bg-slate-100 hover:border-slate-400';
                  }
              }

              return (
                <button
                  key={index}
                  onClick={() => !isSubmitted && setSelectedAnswerIndex(index)}
                  className={buttonClass}
                  disabled={isSubmitted}
                  aria-pressed={selectedAnswerIndex === index}
                >
                  <span className="font-bold mr-3">{String.fromCharCode(65 + index)}.</span>
                  <span>{option}</span>
                </button>
              );
            })}
          </div>

          <div className="flex justify-end pt-4">
            {!isSubmitted ? (
              <button
                onClick={handleCheckAnswer}
                disabled={selectedAnswerIndex === null}
                className="px-6 py-3 font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed"
              >
                Kiểm tra
              </button>
            ) : (
              isLastQuestion ? (
                <button onClick={onClose} className="px-6 py-3 font-bold text-white bg-slate-600 rounded-lg hover:bg-slate-700">
                    Hoàn thành
                </button>
              ) : (
                <button onClick={onNext} className="px-6 py-3 font-bold text-white bg-green-600 rounded-lg hover:bg-green-700">
                    Câu tiếp theo →
                </button>
              )
            )}
          </div>

          {isSubmitted && (
            <div className={`p-4 rounded-lg flex items-start ${isCorrect ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'} border`}>
              {isCorrect ? <CheckCircleIcon className="w-8 h-8 text-green-500 mr-3 flex-shrink-0" /> : <XCircleIcon className="w-8 h-8 text-red-500 mr-3 flex-shrink-0" />}
              <div>
                <h4 className={`text-lg font-bold ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                  {isCorrect ? 'Chính xác!' : 'Chưa đúng!'}
                </h4>
                <div className="mt-2 text-slate-700 text-justify">{question.explanation}</div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ChallengeModal;
