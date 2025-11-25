
import React from 'react';
import type { Section } from '../types';

interface MainContentProps {
  section: Section;
}

const MainContent: React.FC<MainContentProps> = ({ section }) => {
  const ContentComponent = section.component;
  return (
    <div className="w-full">
      <ContentComponent />
    </div>
  );
};

export default MainContent;
