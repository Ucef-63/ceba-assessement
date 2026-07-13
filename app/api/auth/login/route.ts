import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    
    console.log('🔐 Login attempt:', email);

    // Direct client with hardcoded key
    const supabase = createClient(
      'https://pinazvlafscaoecvhgyw.supabase.co',
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBpbmF6dmxhZnNjYW9lY3ZoZ3l3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM4NzY3MTUsImV4cCI6MjA5OTQ1MjcxNX0.HFxY8vlYaLfZB0LUMkmFJlR8hMnn3H0ISTIdnx4RPsge'
    );
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error('❌ Error:', error.message);
      return NextResponse.json(
        { error: error.message },
        { status: 401 }
      );
    }

    console.log('✅ Success:', data.user.email);
    return NextResponse.json({
      user: data.user,
      session: data.session,
    });
    
  } catch (error) {
    console.error('Server error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}