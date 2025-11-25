
import type React from 'react';

export interface Section {
  id: string;
  title: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  component: React.FC;
}
