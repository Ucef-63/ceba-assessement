import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { fullName, email, password, role } = await request.json();
    
    console.log('📝 Registration attempt:', email);

    // Direct Supabase client
    const supabase = createClient(
      'https://pinazvlafscaoecvhgyw.supabase.co',
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBpbmF6dmxhZnNjYW9lY3ZoZ3l3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM4NzY3MTUsImV4cCI6MjA5OTQ1MjcxNX0.HFxY8vlYaLfZB0LUMkmFJlR8hMnn3H0ISTIdnx4RPsge'
    );
    
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role: role || 'Quizzer',
        },
      },
    });

    if (error) {
      console.error('❌ Registration error:', error.message);
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    console.log('✅ Registration successful:', email);
    console.log('📦 User ID:', data.user?.id);

    return NextResponse.json({
      user: data.user,
      session: data.session,
    }, { status: 201 });
    
  } catch (error) {
    console.error('❌ Server error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}