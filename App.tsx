import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';
import { SECTIONS } from './constants';
import type { Section } from './types';

function App() {
  const [activeSectionId, setActiveSectionId] = useState<string>('origin');

  const activeSection = SECTIONS.find(section => section.id === activeSectionId) || SECTIONS[0];

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar 
        sections={SECTIONS} 
        activeSectionId={activeSectionId} 
        onSelectSection={setActiveSectionId} 
      />
      <main className="flex-1">
        <div className="p-8 md:p-16">
          <header className="mb-12">
            <h1 className="text-5xl md:text-7xl font-bold text-blue-800 mb-4">
              Đạo hàm
            </h1>
            <p className="text-lg text-slate-600 text-justify">
              Đạo hàm không chỉ là những công thức khô khan, mà là một lăng kính để nhìn ra <span className="text-blue-600 font-semibold">tốc độ thay đổi</span>, giải quyết bài toán <span className="text-blue-600 font-semibold">tối ưu hóa</span>, và dự đoán <span className="text-blue-600 font-semibold">tương lai</span>.
            </p>
          </header>
          <MainContent section={activeSection} />
        </div>
      </main>
    </div>
  );
}

export default App;