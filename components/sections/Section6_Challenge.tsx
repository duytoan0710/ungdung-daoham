import React, { useState } from 'react';
import ChallengeModal from '../ChallengeModal';
import { CHALLENGE_QUESTIONS } from '../../constants/challengeQuestions';
import type { ChallengeQuestion } from '../../constants/challengeQuestions';

const Section6_Challenge: React.FC = () => {
  const [selectedQuestion, setSelectedQuestion] = useState<ChallengeQuestion | null>(null);
  
  const questions = Array.from({ length: 50 }, (_, i) => i + 1);

  const handleSelectQuestion = (questionId: number) => {
    const question = CHALLENGE_QUESTIONS.find(q => q.id === questionId);
    if (question) {
      setSelectedQuestion(question);
    } else {
      alert("Câu hỏi này chưa được soạn. Vui lòng chọn câu hỏi khác.");
    }
  };

  const handleCloseModal = () => {
    setSelectedQuestion(null);
  };

  const handleNextQuestion = () => {
    if (selectedQuestion) {
      const nextQuestionId = selectedQuestion.id + 1;
      const nextQuestion = CHALLENGE_QUESTIONS.find(q => q.id === nextQuestionId);
      if (nextQuestion) {
        setSelectedQuestion(nextQuestion);
      } else {
        handleCloseModal();
      }
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-blue-700 border-b-2 border-blue-200 pb-2">
        Vùng thử thách
      </h2>
      <p className="text-lg text-slate-700 leading-relaxed text-justify">
        Đã đến lúc kiểm tra kiến thức của bạn. Hãy trả lời các câu hỏi sau để xem bạn đã nắm vững bài học đến đâu!
      </p>

      <div className="bg-white p-8 rounded-lg shadow-md border border-slate-200">
        <h3 className="text-xl font-semibold text-center text-slate-800 mb-6">
          Danh sách câu hỏi
        </h3>
        <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-3">
          {questions.map(qId => {
            const isImplemented = CHALLENGE_QUESTIONS.some(q => q.id === qId);
            const buttonClass = isImplemented 
              ? 'border-slate-300 bg-slate-50 hover:bg-blue-500 hover:text-white hover:border-blue-500'
              : 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed';
            
            return (
              <button 
                key={qId} 
                onClick={() => handleSelectQuestion(qId)}
                className={`p-2 border rounded-md transition-colors duration-200 aspect-square flex items-center justify-center font-medium ${buttonClass}`}
                disabled={!isImplemented}
              >
                {qId}
              </button>
            );
          })}
        </div>
        <p className="text-center text-slate-500 mt-8">
          Hãy chọn một câu hỏi để bắt đầu thử thách! (Hiện có sẵn câu 1-50)
        </p>
      </div>

      {selectedQuestion && (
        <ChallengeModal 
          question={selectedQuestion}
          onClose={handleCloseModal}
          onNext={handleNextQuestion}
          isLastQuestion={selectedQuestion.id === CHALLENGE_QUESTIONS.length}
        />
      )}
    </div>
  );
};

export default Section6_Challenge;