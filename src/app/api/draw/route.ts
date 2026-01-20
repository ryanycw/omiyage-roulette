import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase';
import { DrawResponse, Prize } from '@/types';

// Force dynamic rendering - don't pre-render during build
export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest): Promise<NextResponse<DrawResponse>> {
  try {
    const body = await request.json();
    const name = body.name?.trim();

    // Validate name
    if (!name) {
      return NextResponse.json(
        {
          success: false,
          error: 'NAME_REQUIRED',
          message: '請輸入您的姓名',
        },
        { status: 400 }
      );
    }

    const supabase = createServerClient();

    // Check if this name has already drawn
    const { data: existingDraw, error: checkError } = await supabase
      .from('prizes')
      .select('*')
      .eq('winner_name', name)
      .single();

    if (checkError && checkError.code !== 'PGRST116') {
      // PGRST116 = no rows returned, which is expected
      console.error('Error checking existing draw:', checkError);
      throw new Error('Database error');
    }

    if (existingDraw) {
      return NextResponse.json(
        {
          success: false,
          error: 'ALREADY_DRAWN',
          message: '您已經抽過獎了',
          existingPrize: existingDraw as Prize,
        },
        { status: 400 }
      );
    }

    // Call the RPC function to draw a random prize atomically
    const { data: drawnPrize, error: drawError } = await supabase.rpc('draw_random_prize', {
      p_winner_name: name,
    });

    if (drawError) {
      console.error('Error drawing prize:', drawError);

      // Check if it's a "no prizes left" error
      if (drawError.message?.includes('No prizes available')) {
        return NextResponse.json(
          {
            success: false,
            error: 'NO_PRIZES_LEFT',
            message: '所有獎品已抽完',
          },
          { status: 400 }
        );
      }

      throw new Error('Failed to draw prize');
    }

    if (!drawnPrize) {
      return NextResponse.json(
        {
          success: false,
          error: 'NO_PRIZES_LEFT',
          message: '所有獎品已抽完',
        },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      prize: drawnPrize as Prize,
    });
  } catch (error) {
    console.error('Draw API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'UNKNOWN_ERROR',
        message: '發生錯誤',
      },
      { status: 500 }
    );
  }
}
