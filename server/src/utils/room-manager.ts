export interface Participant {
  quizzeeId: string;
  participantId: string;
  firstName: string;
  familyName: string;
  employeeId?: string;
  department?: string;
  score: number;
  answers: string[];
  connected: boolean;
}

export interface RoomState {
  sessionId: string;
  quizId: string;
  quizzerId: string;
  participants: Map<string, Participant>;
  currentQuestionIndex: number;
  totalQuestions: number;
  timerEndsAt: number | null;
  timerInterval: NodeJS.Timeout | null;
  answers: Map<string, any>;
  isActive: boolean;
  questions: any[];
}

export class RoomManager {
  private rooms = new Map<string, RoomState>();

  createRoom(roomCode: string, state: RoomState) {
    this.rooms.set(roomCode, state);
  }

  getRoom(roomCode: string): RoomState | undefined {
    return this.rooms.get(roomCode.toUpperCase());
  }

  deleteRoom(roomCode: string) {
    this.rooms.delete(roomCode.toUpperCase());
  }

  getAllRooms() {
    return Array.from(this.rooms.keys());
  }

  isRoomActive(roomCode: string): boolean {
    const room = this.getRoom(roomCode);
    return room?.isActive || false;
  }

  getParticipantCount(roomCode: string): number {
    const room = this.getRoom(roomCode);
    return room?.participants.size || 0;
  }
}