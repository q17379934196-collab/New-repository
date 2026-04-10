export type StudyKind = 'word' | 'sentence' | 'note';

export interface StudyItem {
  id: string;
  user_id: string;
  kind: StudyKind;
  front: string;
  back: string | null;
  tags: string[];
  review_level: number;
  next_review_date: string;
  created_at: string;
  updated_at: string;
}

export interface DueItem extends StudyItem {
  is_due: boolean;
}
