import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

app.use(cors());
app.use(express.json());

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

interface RoomState {
  sessionId: string;
  quizId: string;
  quizzerId: string;
  participants: Map<string, any>;
  currentQuestionIndex: number;
  totalQuestions: number;
  timerEndsAt: number | null;
  timerInterval: NodeJS.Timeout | null;
  answers: Map<string, any>;
  isActive: boolean;
  questions: any[];
}

const rooms = new Map<string, RoomState>();

io.on('connection', (socket) => {
  console.log(`🔌 Client connected: ${socket.id}`);

  socket.on('room:create', async (data: { quizId: string, quizzerId: string }) => {
    try {
      const { quizId, quizzerId } = data;

      const { data: quizData, error: quizError } = await supabase
        .from('quizzes')
        .select(`
          *,
          questions (*)
        `)
        .eq('id', quizId)
        .single();

      if (quizError) {
        socket.emit('room:error', { message: 'Quiz not found' });
        return;
      }

      const roomCode = Math.random().toString(36).substring(2, 8).toUpperCase();

      const { data: session, error: sessionError } = await supabase
        .from('assessment_sessions')
        .insert({
          room_code: roomCode,
          quiz_id: quizId,
          quizzer_id: quizzerId,
          current_state: 'Lobby',
          total_participants: 0,
        })
        .select()
        .single();

      if (sessionError) {
        socket.emit('room:error', { message: 'Failed to create session' });
        return;
      }

      const roomState: RoomState = {
        sessionId: session.id,
        quizId: quizId,
        quizzerId: quizzerId,
        participants: new Map(),
        currentQuestionIndex: 0,
        totalQuestions: quizData.questions?.length || 0,
        timerEndsAt: null,
        timerInterval: null,
        answers: new Map(),
        isActive: false,
        questions: quizData.questions || [],
      };

      rooms.set(roomCode, roomState);
      socket.join(roomCode);

      socket.emit('room:ready', {
        roomCode,
        sessionId: session.id,
        quizTitle: quizData.title,
        totalQuestions: roomState.totalQuestions,
      });

      console.log(`📚 Room created: ${roomCode} (${roomState.totalQuestions} questions)`);

    } catch (error) {
      socket.emit('room:error', { message: 'Server error' });
    }
  });

  socket.on('room:join', async (data: { roomCode: string, firstName: string, familyName: string, employeeId?: string, department?: string }) => {
    try {
      const { roomCode, firstName, familyName, employeeId, department } = data;
      const upperCode = roomCode.toUpperCase();

      const room = rooms.get(upperCode);
      if (!room) {
        socket.emit('room:error', { message: 'Room not found' });
        return;
      }

      let quizzeeId: string;

      if (employeeId) {
        const { data: existing } = await supabase
          .from('quizzees')
          .select('id')
          .eq('employee_id', employeeId)
          .single();

        if (existing) {
          quizzeeId = existing.id;
        } else {
          const { data: newQuizzee, error } = await supabase
            .from('quizzees')
            .insert({
              first_name: firstName,
              family_name: familyName,
              employee_id: employeeId,
              department: department || null,
            })
            .select()
            .single();

          if (error) throw error;
          quizzeeId = newQuizzee.id;
        }
      } else {
        const { data: newQuizzee, error } = await supabase
          .from('quizzees')
          .insert({
            first_name: firstName,
            family_name: familyName,
            department: department || null,
          })
          .select()
          .single();

        if (error) throw error;
        quizzeeId = newQuizzee.id;
      }

      const { data: participant, error: participantError } = await supabase
        .from('session_participants')
        .insert({
          session_id: room.sessionId,
          quizzee_id: quizzeeId,
          is_connected: true,
        })
        .select()
        .single();

      if (participantError) throw participantError;

      room.participants.set(socket.id, {
        quizzeeId,
        participantId: participant.id,
        firstName,
        familyName,
        employeeId,
        department,
        score: 0,
        answers: [],
        connected: true,
      });

      await supabase
        .from('assessment_sessions')
        .update({ total_participants: room.participants.size })
        .eq('id', room.sessionId);

      socket.join(upperCode);

      socket.emit('room:join_success', {
        sessionId: room.sessionId,
        participantId: participant.id,
        quizzeeId,
        roomCode: upperCode,
      });

      const participantList = Array.from(room.participants.values()).map(p => ({
        firstName: p.firstName,
        familyName: p.familyName,
        employeeId: p.employeeId,
        department: p.department,
      }));

      io.to(upperCode).emit('room:participant_joined', {
        participants: participantList,
        total: room.participants.size,
      });

      console.log(`👤 Participant joined: ${firstName} ${familyName} (${upperCode})`);

    } catch (error) {
      socket.emit('room:error', { message: 'Failed to join room' });
    }
  });

  socket.on('quiz:start', async (data: { roomCode: string }) => {
    const { roomCode } = data;
    const upperCode = roomCode.toUpperCase();
    const room = rooms.get(upperCode);

    if (!room) {
      socket.emit('room:error', { message: 'Room not found' });
      return;
    }

    if (room.participants.size === 0) {
      socket.emit('room:error', { message: 'No participants to start' });
      return;
    }

    room.isActive = true;

    await supabase
      .from('assessment_sessions')
      .update({ 
        current_state: 'Active',
        started_at: new Date().toISOString(),
      })
      .eq('id', room.sessionId);

    sendNextQuestion(upperCode);
    console.log(`▶️ Assessment started: ${upperCode}`);
  });

  socket.on('answer:submit', async (data: { roomCode: string, questionId: string, selectedOption: string, responseTimeMs: number }) => {
    const { roomCode, questionId, selectedOption, responseTimeMs } = data;
    const upperCode = roomCode.toUpperCase();
    const room = rooms.get(upperCode);

    if (!room) return;

    if (room.timerEndsAt && Date.now() > room.timerEndsAt) {
      socket.emit('answer:rejected', { message: 'Time expired' });
      return;
    }

    const question = room.questions[room.currentQuestionIndex];
    if (!question || question.id !== questionId) {
      socket.emit('answer:rejected', { message: 'Invalid question' });
      return;
    }

    const isCorrect = selectedOption === question.correct_option;
    const participant = room.participants.get(socket.id);

    if (!participant) return;

    const answerKey = `${socket.id}-${questionId}`;
    room.answers.set(answerKey, {
      participantId: participant.participantId,
      questionId,
      selectedOption,
      isCorrect,
      responseTimeMs,
    });

    if (isCorrect) {
      participant.score += 1;
    }

    await supabase
      .from('answers')
      .insert({
        session_id: room.sessionId,
        participant_id: participant.participantId,
        question_id: questionId,
        selected_option: selectedOption,
        is_correct: isCorrect,
        response_time_ms: responseTimeMs,
        status: isCorrect ? 'Correct' : 'Incorrect',
      });

    socket.emit('answer:confirmed', {
      isCorrect,
      correctOption: question.correct_option,
      responseTimeMs,
      score: participant.score,
    });

    const totalParticipants = room.participants.size;
    const answersCount = Array.from(room.participants.keys())
      .filter(id => room.answers.has(`${id}-${questionId}`))
      .length;

    if (answersCount === totalParticipants) {
      await finishQuestion(upperCode);
    }
  });

  socket.on('disconnect', () => {
    console.log(`🔌 Client disconnected: ${socket.id}`);
    
    for (const [roomCode, room] of rooms) {
      const participant = room.participants.get(socket.id);
      if (participant) {
        room.participants.delete(socket.id);
        io.to(roomCode).emit('room:participant_left', {
          participantId: participant.participantId,
          total: room.participants.size,
        });
      }
    }
  });
});

async function sendNextQuestion(roomCode: string) {
  const room = rooms.get(roomCode);
  if (!room) return;

  const questionIndex = room.currentQuestionIndex;
  const question = room.questions[questionIndex];

  if (!question) {
    await finishAssessment(roomCode);
    return;
  }

  room.answers.clear();

  const timeLimit = question.time_limit_seconds || 30;
  room.timerEndsAt = Date.now() + timeLimit * 1000;

  const payload = {
    questionId: question.id,
    statement: question.statement,
    options: {
      A: question.option_a,
      B: question.option_b,
      C: question.option_c,
      D: question.option_d,
    },
    timeLimit,
    questionNumber: questionIndex + 1,
    totalQuestions: room.totalQuestions,
    timerEndsAt: room.timerEndsAt,
  };

  io.to(roomCode).emit('question:next', payload);

  if (room.timerInterval) {
    clearTimeout(room.timerInterval);
  }

  room.timerInterval = setTimeout(() => {
    finishQuestion(roomCode);
  }, timeLimit * 1000);

  console.log(`📝 Question ${questionIndex + 1}/${room.totalQuestions} sent (${timeLimit}s)`);
}

async function finishQuestion(roomCode: string) {
  const room = rooms.get(roomCode);
  if (!room) return;

  if (room.timerInterval) {
    clearTimeout(room.timerInterval);
    room.timerInterval = null;
  }

  const question = room.questions[room.currentQuestionIndex];
  if (!question) return;

  const results = Array.from(room.participants.keys()).map(socketId => {
    const participant = room.participants.get(socketId);
    const answerKey = `${socketId}-${question.id}`;
    const answer = room.answers.get(answerKey);

    return {
      participantId: participant?.participantId || '',
      displayName: `${participant?.firstName || ''} ${participant?.familyName || ''}`,
      selectedOption: answer?.selectedOption || null,
      isCorrect: answer?.isCorrect || false,
      responseTimeMs: answer?.responseTimeMs || null,
      score: participant?.score || 0,
    };
  });

  io.to(roomCode).emit('question:results', {
    questionId: question.id,
    correctOption: question.correct_option,
    results,
    distribution: calculateDistribution(results),
  });

  room.currentQuestionIndex += 1;

  setTimeout(() => {
    sendNextQuestion(roomCode);
  }, 3000);
}

async function finishAssessment(roomCode: string) {
  const room = rooms.get(roomCode);
  if (!room) return;

  room.isActive = false;

  await supabase
    .from('assessment_sessions')
    .update({ 
      current_state: 'Completed',
      ended_at: new Date().toISOString(),
    })
    .eq('id', room.sessionId);

  const leaderboard = Array.from(room.participants.values())
    .map(p => ({
      displayName: `${p.firstName} ${p.familyName}`,
      score: p.score || 0,
      employeeId: p.employeeId,
      department: p.department,
    }))
    .sort((a, b) => b.score - a.score)
    .map((p, index) => ({ ...p, rank: index + 1 }));

  io.to(roomCode).emit('assessment:finished', {
    leaderboard,
    totalQuestions: room.totalQuestions,
  });

  setTimeout(() => {
    rooms.delete(roomCode);
    console.log(`🧹 Room cleaned up: ${roomCode}`);
  }, 60000);

  console.log(`🏁 Assessment finished: ${roomCode}`);
}

function calculateDistribution(results: any[]) {
  const dist = { A: 0, B: 0, C: 0, D: 0 };
  results.forEach(r => {
    if (r.selectedOption) {
      dist[r.selectedOption as keyof typeof dist] += 1;
    }
  });
  return dist;
}

const PORT = process.env.PORT || 3001;
httpServer.listen(PORT, () => {
  console.log(`🚀 Realtime server running on port ${PORT}`);
});