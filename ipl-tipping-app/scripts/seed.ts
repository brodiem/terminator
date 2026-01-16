#!/usr/bin/env tsx

import { seedDatabase } from '../lib/db/seed';

console.log('🌱 Seeding database...');
seedDatabase();
console.log('✅ Database seeded!');
