import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { matchId, result } = body;

    if (!matchId || !result) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (result !== 'home' && result !== 'away') {
      return NextResponse.json(
        { error: 'Result must be "home" or "away"' },
        { status: 400 }
      );
    }

    // Get match
    const match = db.matches.getById(matchId);
    if (!match) {
      return NextResponse.json({ error: 'Match not found' }, { status: 404 });
    }

    // Update match result and status
    const updatedMatch = db.matches.update(matchId, {
      result,
      status: 'completed',
    });

    // Update points for all tips on this match
    db.tips.updatePoints(matchId, result);

    return NextResponse.json({
      success: true,
      match: updatedMatch,
    });
  } catch (error) {
    console.error('Error updating match result:', error);
    return NextResponse.json(
      { error: 'Failed to update match result' },
      { status: 500 }
    );
  }
}
