# 🏏 IPL Tipping 2026

A web application for predicting Indian Premier League (IPL) match winners and competing with friends!

## Features

- **Match Predictions**: View upcoming IPL matches and make your predictions
- **Real-time Leaderboard**: Track your ranking against other participants
- **Personal Dashboard**: View all your tips and track your accuracy
- **Match Results**: Admin interface to update match results and calculate points
- **Responsive Design**: Beautiful UI that works on all devices

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: JSON file-based storage (easily replaceable with a real database)
- **Runtime**: Node.js

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ipl-tipping-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

5. Seed the database by visiting:
```
http://localhost:3000/api/seed
```

## Usage

### For Players

1. **Home Page**: Navigate to the main dashboard
2. **Make Tips**: Click "Make Tips" to view upcoming matches and submit your predictions
3. **View Your Tips**: Click "My Tips" to see all your predictions and scores
4. **Check Leaderboard**: Click "Leaderboard" to see rankings
5. **View Results**: Click "Results" to see completed match results

### For Admins

1. Navigate to the **Results** page
2. Find matches that are live or completed
3. Use the admin controls to set match results
4. Points are automatically calculated for all users

## How Points Work

- Each correct prediction earns **1 point**
- Incorrect predictions earn **0 points**
- You can only tip before the match starts
- You can change your tip before the match starts

## Project Structure

```
ipl-tipping-app/
├── app/                      # Next.js app directory
│   ├── api/                  # API routes
│   │   ├── matches/          # Get all matches
│   │   ├── tips/             # Submit and get tips
│   │   ├── leaderboard/      # Get leaderboard
│   │   ├── admin/results/    # Update match results
│   │   └── seed/             # Seed database
│   ├── matches/              # Matches page
│   ├── my-tips/              # User tips page
│   ├── leaderboard/          # Leaderboard page
│   ├── results/              # Results page
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── lib/
│   └── db/                   # Database utilities
│       ├── index.ts          # Database operations
│       └── seed.ts           # Seed data
├── data/                     # JSON database files (auto-generated)
│   ├── users.json
│   ├── teams.json
│   ├── matches.json
│   └── tips.json
└── public/                   # Static assets
```

## Database

This app uses a simple JSON file-based database for easy setup. In production, you should replace this with a real database like:

- PostgreSQL with Prisma
- MongoDB
- MySQL
- Supabase

The database schema is defined in `prisma/schema.prisma` for reference.

## Customization

### Adding More Matches

Edit `lib/db/seed.ts` to add more matches, then re-run the seed script.

### Changing Teams

Edit the `teams` array in `lib/db/seed.ts` with your desired teams.

### Styling

The app uses Tailwind CSS. Modify the class names in the component files to customize the appearance.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

**Note**: Since this uses file-based storage, you'll need to:
1. Either switch to a real database for production
2. Or use a platform with persistent file storage

## Future Enhancements

- [ ] User authentication (OAuth with Google/Facebook)
- [ ] Multiple competitions/leagues
- [ ] Real-time updates with WebSockets
- [ ] Email notifications for match reminders
- [ ] Bonus points for margin predictions
- [ ] Social sharing features
- [ ] Mobile app (React Native)
- [ ] Integration with live cricket scores API

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own tipping competitions!

## Support

For issues or questions, please open an issue on GitHub.

---

**Happy Tipping! 🏏🎯**
