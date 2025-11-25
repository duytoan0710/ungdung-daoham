import type { Section } from './types';
import Section1_Origins from './components/sections/Section1_Origins';
import Section2_Applications from './components/sections/Section2_Applications';
import Section3_Theory from './components/sections/Section3_Theory';
import Section4_Exercises from './components/sections/Section4_Exercises';
import Section5_Experiments from './components/sections/Section5_Experiments';
import Section6_Challenge from './components/sections/Section6_Challenge';
import Section7_Summary from './components/sections/Section7_Summary';
import { 
  OriginIcon, 
  LifeIcon, 
  TheoryIcon, 
  ExercisesIcon, 
  ExperimentIcon, 
  ChallengeIcon, 
  SummaryIcon 
} from './components/icons';

export const SECTIONS: Section[] = [
  {
    id: 'origin',
    title: 'Hồi 1: Nguồn Cội',
    icon: OriginIcon,
    component: Section1_Origins,
  },
  {
    id: 'applications',
    title: 'Hồi 2: Ứng dụng thực tiễn',
    icon: LifeIcon,
    component: Section2_Applications,
  },
  {
    id: 'theory',
    title: 'Hồi 3: Lý thuyết',
    icon: TheoryIcon,
    component: Section3_Theory,
  },
  {
    id: 'exercises',
    title: 'Hồi 4: Các dạng bài tập',
    icon: ExercisesIcon,
    component: Section4_Exercises,
  },
  {
    id: 'experiments',
    title: 'Hồi 5: Thí nghiệm ảo',
    icon: ExperimentIcon,
    component: Section5_Experiments,
  },
  {
    id: 'challenge',
    title: 'Hồi 6: Vùng thử thách',
    icon: ChallengeIcon,
    component: Section6_Challenge,
  },
  {
    id: 'summary',
    title: 'Hồi kết: Tổng kết',
    icon: SummaryIcon,
    component: Section7_Summary,
  },
];