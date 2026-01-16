import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { matchId, prediction, userId } = body;

    if (!matchId || !prediction || !userId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Get user by userId (for demo, we'll use email)
    const user = db.users.getByEmail('demo@iplpredictions.com');
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Check if match exists and is not started
    const match = db.matches.getById(matchId);
    if (!match) {
      return NextResponse.json({ error: 'Match not found' }, { status: 404 });
    }

    // Check if match has already started
    if (new Date(match.matchDate) < new Date()) {
      return NextResponse.json(
        { error: 'Cannot tip on a match that has already started' },
        { status: 400 }
      );
    }

    // Check if user already has a tip for this match
    const existingTip = db.tips.getByUserAndMatch(user.id, matchId);

    if (existingTip) {
      // Update existing tip
      const updatedTip = db.tips.update(existingTip.id, { prediction });
      return NextResponse.json(updatedTip);
    } else {
      // Create new tip
      const newTip = db.tips.create({
        userId: user.id,
        matchId,
        prediction,
        points: 0,
      });
      return NextResponse.json(newTip);
    }
  } catch (error) {
    console.error('Error creating/updating tip:', error);
    return NextResponse.json(
      { error: 'Failed to save tip' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'userId is required' },
        { status: 400 }
      );
    }

    // Get user by email (for demo)
    const user = db.users.getByEmail('demo@iplpredictions.com');
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const tips = db.tips.getByUserId(user.id);
    const matches = db.matches.getAll();
    const teams = db.teams.getAll();

    // Enrich tips with match and team data
    const enrichedTips = tips.map(tip => {
      const match = matches.find(m => m.id === tip.matchId);
      if (!match) return null;

      const homeTeam = teams.find(t => t.id === match.homeTeamId);
      const awayTeam = teams.find(t => t.id === match.awayTeamId);

      return {
        ...tip,
        match: {
          ...match,
          homeTeam,
          awayTeam,
        },
      };
    }).filter(Boolean);

    return NextResponse.json(enrichedTips);
  } catch (error) {
    console.error('Error fetching tips:', error);
    return NextResponse.json(
      { error: 'Failed to fetch tips' },
      { status: 500 }
    );
  }
}
