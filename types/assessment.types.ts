// types/assessment.types.ts

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
export type AssessmentStatus = 'Draft' | 'Published' | 'Archived';
export type SessionState = 'Lobby' | 'Active' | 'Paused' | 'Completed' | 'Archived';

export interface TrainingProgram {
  id: string;
  code: string;
  title: string;
  description?: string;
  department?: string;
  is_active: boolean;
  created_at: string;
}

export interface TrainingModule {
  id: string;
  program_id: string;
  code: string;
  title: string;
  description?: string;
  display_order: number;
  created_at: string;
}

export interface Competency {
  id: string;
  code: string;
  name: string;
  description?: string;
  category?: string;
  created_at: string;
}

export interface Quiz {
  id: string;
  title: string;
  description?: string;
  training_program_id?: string;
  training_module_id?: string;
  difficulty: DifficultyLevel;
  estimated_duration: number;
  passing_score: number;
  status: AssessmentStatus;
  created_by?: string;
  created_at: string;
  updated_at: string;
}

export interface Question {
  id: string;
  quiz_id: string;
  question_bank_id?: string;
  display_order: number;
  statement: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_option: 'A' | 'B' | 'C' | 'D';
  explanation?: string;
  competency_id?: string;
  time_limit_seconds: number;
  created_at: string;
}

export interface AssessmentSession {
  id: string;
  room_code: string;
  quiz_id: string;
  quizzer_id: string;
  current_state: SessionState;
  current_question_index: number;
  started_at?: string;
  ended_at?: string;
  total_participants: number;
  created_at: string;
}

export interface SessionParticipant {
  id: string;
  session_id: string;
  quizzee_id: string;
  joined_at: string;
  left_at?: string;
  is_connected: boolean;
  score: number;
}

export interface Answer {
  id: string;
  session_id: string;
  participant_id: string;
  question_id: string;
  selected_option?: 'A' | 'B' | 'C' | 'D';
  is_correct?: boolean;
  response_time_ms?: number;
  status: 'Pending' | 'Correct' | 'Incorrect' | 'Timeout';
  submitted_at: string;
}