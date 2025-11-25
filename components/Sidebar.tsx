
import React from 'react';
import type { Section } from '../types';

interface SidebarProps {
  sections: Section[];
  activeSectionId: string;
  onSelectSection: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ sections, activeSectionId, onSelectSection }) => {
  return (
    <aside className="w-80 bg-white h-screen sticky top-0 shadow-lg p-6 flex flex-col">
      <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-6">
        NỘI DUNG BÀI HỌC
      </h2>
      <nav>
        <ul>
          {sections.map((section) => {
            const isActive = section.id === activeSectionId;
            return (
              <li key={section.id} className="mb-2">
                <button
                  onClick={() => onSelectSection(section.id)}
                  className={`w-full flex items-center text-left py-3 px-4 rounded-lg transition-colors duration-200 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <section.icon className={`w-5 h-5 mr-3 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                  <span className="font-medium">{section.title}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
