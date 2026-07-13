// types/session.types.ts

export interface JoinSessionRequest {
  roomCode: string;
  firstName: string;
  familyName: string;
  employeeId?: string;
  department?: string;
}

export interface JoinSessionResponse {
  session: {
    id: string;
    room_code: string;
    quiz_id: string;
    current_state: string;
    quizzer_name?: string;
  };
  participant: {
    id: string;
    quizzee_id: string;
    joined_at: string;
  };
}

export interface LiveSessionState {
  sessionId: string;
  roomCode: string;
  currentState: 'Lobby' | 'Active' | 'Paused' | 'Completed' | 'Archived';
  participants: Participant[];
  currentQuestion?: {
    id: string;
    statement: string;
    options: {
      A: string;
      B: string;
      C: string;
      D: string;
    };
    timeLimit: number;
    questionNumber: number;
    totalQuestions: number;
  };
  timerEndsAt?: string;
  leaderboard?: LeaderboardEntry[];
}

export interface Participant {
  id: string;
  quizzee_id: string;
  display_name: string;
  first_name: string;
  family_name: string;
  employee_id?: string;
  department?: string;
  is_connected: boolean;
  score?: number;
  joined_at: string;
}

export interface LeaderboardEntry {
  rank: number;
  participant_id: string;
  display_name: string;
  score: number;
  correct_answers: number;
  incorrect_answers: number;
  total_response_time_ms: number;
}

export interface AnswerSubmission {
  questionId: string;
  selectedOption: 'A' | 'B' | 'C' | 'D';
}

export interface AnswerResult {
  isCorrect: boolean;
  correctOption: 'A' | 'B' | 'C' | 'D';
  responseTimeMs: number;
  scoreAwarded: number;
}