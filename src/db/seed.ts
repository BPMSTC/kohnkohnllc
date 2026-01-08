import { db } from './index';
import { subscribers } from './schema/subscribers';

async function seed() {
    console.log('🌱 Seeding database...');

    try {
        await db.insert(subscribers).values({
            email: 'mike.kohn@example.com',
            firstName: 'Mike',
            lastName: 'Kohn',
            status: 'active',
            plan: 'print',
            expiresAt: new Date('2025-12-31'),
        });
        console.log('✅ Seeding complete: Added Mike Kohn.');
    } catch (error) {
        console.error('❌ Seeding failed:', error);
    } finally {
        process.exit(0);
    }
}

seed();
