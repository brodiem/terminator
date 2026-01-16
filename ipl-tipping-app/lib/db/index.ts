import fs from 'fs';
import path from 'path';

const DB_DIR = path.join(process.cwd(), 'data');
const USERS_FILE = path.join(DB_DIR, 'users.json');
const TEAMS_FILE = path.join(DB_DIR, 'teams.json');
const MATCHES_FILE = path.join(DB_DIR, 'matches.json');
const TIPS_FILE = path.join(DB_DIR, 'tips.json');

// Ensure data directory exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo?: string;
}

export interface Match {
  id: string;
  homeTeamId: string;
  awayTeamId: string;
  venue: string;
  matchDate: string;
  result?: 'home' | 'away' | 'tie' | null;
  status: 'scheduled' | 'live' | 'completed';
  createdAt: string;
}

export interface Tip {
  id: string;
  userId: string;
  matchId: string;
  prediction: 'home' | 'away';
  points: number;
  createdAt: string;
  updatedAt: string;
}

// Helper functions to read/write JSON files
function readJSON<T>(filePath: string, defaultValue: T): T {
  try {
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
  }
  return defaultValue;
}

function writeJSON<T>(filePath: string, data: T): void {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error(`Error writing ${filePath}:`, error);
  }
}

// Database operations
export const db = {
  users: {
    getAll: (): User[] => readJSON<User[]>(USERS_FILE, []),
    getById: (id: string): User | undefined => {
      const users = readJSON<User[]>(USERS_FILE, []);
      return users.find(u => u.id === id);
    },
    getByEmail: (email: string): User | undefined => {
      const users = readJSON<User[]>(USERS_FILE, []);
      return users.find(u => u.email === email);
    },
    create: (user: Omit<User, 'id' | 'createdAt'>): User => {
      const users = readJSON<User[]>(USERS_FILE, []);
      const newUser: User = {
        ...user,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      users.push(newUser);
      writeJSON(USERS_FILE, users);
      return newUser;
    },
  },

  teams: {
    getAll: (): Team[] => readJSON<Team[]>(TEAMS_FILE, []),
    getById: (id: string): Team | undefined => {
      const teams = readJSON<Team[]>(TEAMS_FILE, []);
      return teams.find(t => t.id === id);
    },
    create: (team: Omit<Team, 'id'>): Team => {
      const teams = readJSON<Team[]>(TEAMS_FILE, []);
      const newTeam: Team = {
        ...team,
        id: crypto.randomUUID(),
      };
      teams.push(newTeam);
      writeJSON(TEAMS_FILE, teams);
      return newTeam;
    },
    seed: (teams: Team[]): void => {
      writeJSON(TEAMS_FILE, teams);
    },
  },

  matches: {
    getAll: (): Match[] => readJSON<Match[]>(MATCHES_FILE, []),
    getById: (id: string): Match | undefined => {
      const matches = readJSON<Match[]>(MATCHES_FILE, []);
      return matches.find(m => m.id === id);
    },
    getUpcoming: (): Match[] => {
      const matches = readJSON<Match[]>(MATCHES_FILE, []);
      const now = new Date();
      return matches
        .filter(m => m.status === 'scheduled' && new Date(m.matchDate) > now)
        .sort((a, b) => new Date(a.matchDate).getTime() - new Date(b.matchDate).getTime());
    },
    create: (match: Omit<Match, 'id' | 'createdAt'>): Match => {
      const matches = readJSON<Match[]>(MATCHES_FILE, []);
      const newMatch: Match = {
        ...match,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      matches.push(newMatch);
      writeJSON(MATCHES_FILE, matches);
      return newMatch;
    },
    update: (id: string, updates: Partial<Match>): Match | undefined => {
      const matches = readJSON<Match[]>(MATCHES_FILE, []);
      const index = matches.findIndex(m => m.id === id);
      if (index === -1) return undefined;
      matches[index] = { ...matches[index], ...updates };
      writeJSON(MATCHES_FILE, matches);
      return matches[index];
    },
    seed: (matches: Match[]): void => {
      writeJSON(MATCHES_FILE, matches);
    },
  },

  tips: {
    getAll: (): Tip[] => readJSON<Tip[]>(TIPS_FILE, []),
    getByUserId: (userId: string): Tip[] => {
      const tips = readJSON<Tip[]>(TIPS_FILE, []);
      return tips.filter(t => t.userId === userId);
    },
    getByMatchId: (matchId: string): Tip[] => {
      const tips = readJSON<Tip[]>(TIPS_FILE, []);
      return tips.filter(t => t.matchId === matchId);
    },
    getByUserAndMatch: (userId: string, matchId: string): Tip | undefined => {
      const tips = readJSON<Tip[]>(TIPS_FILE, []);
      return tips.find(t => t.userId === userId && t.matchId === matchId);
    },
    create: (tip: Omit<Tip, 'id' | 'createdAt' | 'updatedAt'>): Tip => {
      const tips = readJSON<Tip[]>(TIPS_FILE, []);
      const newTip: Tip = {
        ...tip,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      tips.push(newTip);
      writeJSON(TIPS_FILE, tips);
      return newTip;
    },
    update: (id: string, updates: Partial<Tip>): Tip | undefined => {
      const tips = readJSON<Tip[]>(TIPS_FILE, []);
      const index = tips.findIndex(t => t.id === id);
      if (index === -1) return undefined;
      tips[index] = {
        ...tips[index],
        ...updates,
        updatedAt: new Date().toISOString()
      };
      writeJSON(TIPS_FILE, tips);
      return tips[index];
    },
    updatePoints: (matchId: string, result: 'home' | 'away'): void => {
      const tips = readJSON<Tip[]>(TIPS_FILE, []);
      const updatedTips = tips.map(tip => {
        if (tip.matchId === matchId) {
          return {
            ...tip,
            points: tip.prediction === result ? 1 : 0,
            updatedAt: new Date().toISOString(),
          };
        }
        return tip;
      });
      writeJSON(TIPS_FILE, updatedTips);
    },
  },

  // Leaderboard calculation
  getLeaderboard: (): Array<{ userId: string; userName: string; totalPoints: number; totalTips: number }> => {
    const users = readJSON<User[]>(USERS_FILE, []);
    const tips = readJSON<Tip[]>(TIPS_FILE, []);

    const leaderboard = users.map(user => {
      const userTips = tips.filter(t => t.userId === user.id);
      const totalPoints = userTips.reduce((sum, tip) => sum + tip.points, 0);
      return {
        userId: user.id,
        userName: user.name,
        totalPoints,
        totalTips: userTips.length,
      };
    });

    return leaderboard.sort((a, b) => b.totalPoints - a.totalPoints);
  },
};
