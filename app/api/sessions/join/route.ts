import { createServerSupabaseClient } from '@/lib/supabase/server';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { roomCode, firstName, familyName, employeeId, department } = await request.json();
    
    const supabase = await createServerSupabaseClient();
    
    // Find session by room code
    const { data: session, error: sessionError } = await supabase
      .from('assessment_sessions')
      .select('*')
      .eq('room_code', roomCode.toUpperCase())
      .single();

    if (sessionError || !session) {
      return NextResponse.json(
        { error: 'Invalid room code. Please check and try again.' },
        { status: 404 }
      );
    }

    // Check if session is in Lobby state
    if (session.current_state !== 'Lobby') {
      return NextResponse.json(
        { error: 'This session is no longer accepting participants.' },
        { status: 400 }
      );
    }

    // Check if session is full (max 100 participants)
    const { count, error: countError } = await supabase
      .from('session_participants')
      .select('*', { count: 'exact', head: true })
      .eq('session_id', session.id);

    if (count && count >= 100) {
      return NextResponse.json(
        { error: 'This session is full. Maximum 100 participants allowed.' },
        { status: 400 }
      );
    }

    // Create or find quizzee
    let quizzeeId;
    if (employeeId) {
      const { data: existingQuizzee } = await supabase
        .from('quizzees')
        .select('id')
        .eq('employee_id', employeeId)
        .single();

      if (existingQuizzee) {
        quizzeeId = existingQuizzee.id;
      }
    }

    if (!quizzeeId) {
      const { data: newQuizzee, error: quizzeeError } = await supabase
        .from('quizzees')
        .insert({
          first_name: firstName,
          family_name: familyName,
          employee_id: employeeId || null,
          department: department || null,
        })
        .select()
        .single();

      if (quizzeeError) {
        return NextResponse.json(
          { error: 'Error creating participant profile.' },
          { status: 500 }
        );
      }
      quizzeeId = newQuizzee.id;
    }

    // Add participant to session
    const { data: participant, error: participantError } = await supabase
      .from('session_participants')
      .insert({
        session_id: session.id,
        quizzee_id: quizzeeId,
        is_connected: true,
      })
      .select()
      .single();

    if (participantError) {
      return NextResponse.json(
        { error: 'Error joining session.' },
        { status: 500 }
      );
    }

    // Update session participant count
    await supabase
      .from('assessment_sessions')
      .update({ total_participants: (count || 0) + 1 })
      .eq('id', session.id);

    return NextResponse.json({
      session: {
        id: session.id,
        room_code: session.room_code,
        quiz_id: session.quiz_id,
        current_state: session.current_state,
      },
      participant: {
        id: participant.id,
        quizzee_id: quizzeeId,
        joined_at: participant.joined_at,
      },
    });
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}