export interface Character {
  id: string;
  name: string;
  engName: string;
  age: number;
  gender: '남' | '여';
  height: string;
  birthday?: string;
  appearance: string;
  abilities: string;
  position: string;
  features: string[];
  likes: string;
  dislikes: string;
  outfit: string;
  mbti: string;
  keywords: string;
  past: string[];
  youtubeId: string;
  themeColor: string;
  bgColor: string;
}
