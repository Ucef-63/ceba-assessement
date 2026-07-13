// types/socket.types.ts

export interface RoomCreatePayload {
  quizId: string;
  quizzerId: string;
}

export interface RoomReadyResponse {
  roomCode: string;
  sessionId: string;
  quizTitle: string;
  totalQuestions: number;
}

export interface RoomJoinPayload {
  roomCode: string;
  firstName: string;
  familyName: string;
  employeeId?: string;
  department?: string;
}

export interface RoomJoinSuccess {
  sessionId: string;
  participantId: string;
  quizzeeId: string;
  roomCode: string;
}

export interface ParticipantJoined {
  participants: {
    firstName: string;
    familyName: string;
    employeeId?: string;
    department?: string;
  }[];
  total: number;
}

export interface QuestionNextPayload {
  questionId: string;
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
  timerEndsAt: number;
}

export interface AnswerSubmitPayload {
  roomCode: string;
  questionId: string;
  selectedOption: string;
  responseTimeMs: number;
}

export interface AnswerConfirmed {
  isCorrect: boolean;
  correctOption: string;
  responseTimeMs: number;
  score: number;
}

export interface QuestionResults {
  questionId: string;
  correctOption: string;
  results: {
    participantId: string;
    displayName: string;
    selectedOption: string | null;
    isCorrect: boolean;
    responseTimeMs: number | null;
    score: number;
  }[];
  distribution: {
    A: number;
    B: number;
    C: number;
    D: number;
  };
}

export interface AssessmentFinished {
  leaderboard: {
    displayName: string;
    score: number;
    employeeId?: string;
    department?: string;
    rank: number;
  }[];
  totalQuestions: number;
}

export interface RoomError {
  message: string;
}