// lib/socket/events.ts

import { Socket } from 'socket.io-client';
import {
  RoomCreatePayload,
  RoomJoinPayload,
  AnswerSubmitPayload,
} from '@/types/socket.types';

export const socketEvents = {
  // Quizzer events
  createRoom: (socket: Socket, data: RoomCreatePayload) => {
    socket.emit('room:create', data);
  },

  startQuiz: (socket: Socket, roomCode: string) => {
    socket.emit('quiz:start', { roomCode });
  },

  // Quizzee events
  joinRoom: (socket: Socket, data: RoomJoinPayload) => {
    socket.emit('room:join', data);
  },

  submitAnswer: (socket: Socket, data: AnswerSubmitPayload) => {
    socket.emit('answer:submit', data);
  },

  // Listeners
  onRoomReady: (socket: Socket, callback: (data: any) => void) => {
    socket.on('room:ready', callback);
  },

  onRoomJoinSuccess: (socket: Socket, callback: (data: any) => void) => {
    socket.on('room:join_success', callback);
  },

  onParticipantJoined: (socket: Socket, callback: (data: any) => void) => {
    socket.on('room:participant_joined', callback);
  },

  onQuestionNext: (socket: Socket, callback: (data: any) => void) => {
    socket.on('question:next', callback);
  },

  onAnswerConfirmed: (socket: Socket, callback: (data: any) => void) => {
    socket.on('answer:confirmed', callback);
  },

  onQuestionResults: (socket: Socket, callback: (data: any) => void) => {
    socket.on('question:results', callback);
  },

  onAssessmentFinished: (socket: Socket, callback: (data: any) => void) => {
    socket.on('assessment:finished', callback);
  },

  onRoomError: (socket: Socket, callback: (data: any) => void) => {
    socket.on('room:error', callback);
  },

  onParticipantLeft: (socket: Socket, callback: (data: any) => void) => {
    socket.on('room:participant_left', callback);
  },

  // Remove listeners
  offRoomReady: (socket: Socket) => socket.off('room:ready'),
  offRoomJoinSuccess: (socket: Socket) => socket.off('room:join_success'),
  offParticipantJoined: (socket: Socket) => socket.off('room:participant_joined'),
  offQuestionNext: (socket: Socket) => socket.off('question:next'),
  offAnswerConfirmed: (socket: Socket) => socket.off('answer:confirmed'),
  offQuestionResults: (socket: Socket) => socket.off('question:results'),
  offAssessmentFinished: (socket: Socket) => socket.off('assessment:finished'),
  offRoomError: (socket: Socket) => socket.off('room:error'),
  offParticipantLeft: (socket: Socket) => socket.off('room:participant_left'),
};