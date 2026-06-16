export interface StateData {
  id: string;
  name: string;
  capital: string;
  type: 'State' | 'Union Territory';
  zone: 'Northern' | 'Southern' | 'Eastern' | 'Western' | 'Central' | 'North-Eastern';
  population: string;
  languages: string[];
  area: string;
  established: string;
  description: string;
  highlights: string[];
  spots: string[];
  dishes: string[];
  festivals: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  answer: string;
  fact: string;
}
