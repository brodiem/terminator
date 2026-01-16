import { db, Team, Match, User } from './index';

// IPL 2026 Teams
const teams: Team[] = [
  { id: '1', name: 'Mumbai Indians', shortName: 'MI', logo: '🔵' },
  { id: '2', name: 'Chennai Super Kings', shortName: 'CSK', logo: '🟡' },
  { id: '3', name: 'Royal Challengers Bangalore', shortName: 'RCB', logo: '🔴' },
  { id: '4', name: 'Kolkata Knight Riders', shortName: 'KKR', logo: '🟣' },
  { id: '5', name: 'Delhi Capitals', shortName: 'DC', logo: '🔵' },
  { id: '6', name: 'Punjab Kings', shortName: 'PBKS', logo: '🔴' },
  { id: '7', name: 'Rajasthan Royals', shortName: 'RR', logo: '💗' },
  { id: '8', name: 'Sunrisers Hyderabad', shortName: 'SRH', logo: '🟠' },
  { id: '9', name: 'Gujarat Titans', shortName: 'GT', logo: '⚫' },
  { id: '10', name: 'Lucknow Super Giants', shortName: 'LSG', logo: '🔵' },
];

// Sample matches for IPL 2026
const matches: Match[] = [
  {
    id: '1',
    homeTeamId: '1',
    awayTeamId: '2',
    venue: 'Wankhede Stadium, Mumbai',
    matchDate: new Date('2026-03-21T19:30:00').toISOString(),
    status: 'scheduled',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    homeTeamId: '3',
    awayTeamId: '4',
    venue: 'M. Chinnaswamy Stadium, Bangalore',
    matchDate: new Date('2026-03-22T19:30:00').toISOString(),
    status: 'scheduled',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    homeTeamId: '5',
    awayTeamId: '6',
    venue: 'Arun Jaitley Stadium, Delhi',
    matchDate: new Date('2026-03-23T15:30:00').toISOString(),
    status: 'scheduled',
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    homeTeamId: '7',
    awayTeamId: '8',
    venue: 'Sawai Mansingh Stadium, Jaipur',
    matchDate: new Date('2026-03-23T19:30:00').toISOString(),
    status: 'scheduled',
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    homeTeamId: '9',
    awayTeamId: '10',
    venue: 'Narendra Modi Stadium, Ahmedabad',
    matchDate: new Date('2026-03-24T19:30:00').toISOString(),
    status: 'scheduled',
    createdAt: new Date().toISOString(),
  },
  {
    id: '6',
    homeTeamId: '2',
    awayTeamId: '3',
    venue: 'M. A. Chidambaram Stadium, Chennai',
    matchDate: new Date('2026-03-25T19:30:00').toISOString(),
    status: 'scheduled',
    createdAt: new Date().toISOString(),
  },
  {
    id: '7',
    homeTeamId: '4',
    awayTeamId: '1',
    venue: 'Eden Gardens, Kolkata',
    matchDate: new Date('2026-03-26T19:30:00').toISOString(),
    status: 'scheduled',
    createdAt: new Date().toISOString(),
  },
  {
    id: '8',
    homeTeamId: '6',
    awayTeamId: '7',
    venue: 'Punjab Cricket Association Stadium, Mohali',
    matchDate: new Date('2026-03-27T19:30:00').toISOString(),
    status: 'scheduled',
    createdAt: new Date().toISOString(),
  },
];

// Demo user
const demoUser: Omit<User, 'id' | 'createdAt'> = {
  name: 'Demo User',
  email: 'demo@iplpredictions.com',
};

export function seedDatabase() {
  // Seed teams
  db.teams.seed(teams);
  console.log('✅ Seeded teams');

  // Seed matches
  db.matches.seed(matches);
  console.log('✅ Seeded matches');

  // Create demo user if doesn't exist
  const existingUser = db.users.getByEmail(demoUser.email);
  if (!existingUser) {
    db.users.create(demoUser);
    console.log('✅ Created demo user');
  }

  console.log('🎉 Database seeded successfully!');
}

// Run seed if this file is executed directly
if (require.main === module) {
  seedDatabase();
}
