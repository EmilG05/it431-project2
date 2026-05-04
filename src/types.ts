

export type View = 'home' | 'list' | 'signin' | 'signup';

export interface Product {
  id: number;
  created_at: string;
  user_id: string;
  title: string;
  platform: string;
  genre: string;
  release_year: number;
  rating: number;
}