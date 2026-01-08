// This file will handle the database connection switch.
// Currently set up to support a future switch between Mock and Real (Postgres).
import { db } from '@/db';
import { subscribers } from '@/db/schema/subscribers';
import { eq } from 'drizzle-orm';
import { logger } from '@/lib/logger';

const USE_MOCK_DB = process.env.NEXT_PUBLIC_USE_MOCK_DB === 'true';

// Basic Subscriber Interface
export interface Subscriber {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    status: 'active' | 'expired' | 'pending';
    plan: 'digital' | 'print' | 'bundle';
    expiresAt: string;
}

// Mock Data Store
const mockSubscribers: Subscriber[] = [
    {
        id: '1',
        email: 'mike.kohn@example.com',
        firstName: 'Mike',
        lastName: 'Kohn',
        status: 'active',
        plan: 'print',
        expiresAt: '2025-12-31',
    },
    {
        id: '2',
        email: 'brent.tester@example.com',
        firstName: 'Brent',
        lastName: 'Tester',
        status: 'expired',
        plan: 'digital',
        expiresAt: '2023-01-01',
    },
];

export async function getSubscriber(email: string): Promise<Subscriber | null> {
    logger.info({ msg: 'Fetching subscriber', email, useMock: USE_MOCK_DB });

    if (USE_MOCK_DB) {
        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 500));
        const found = mockSubscribers.find((s) => s.email === email) || null;
        logger.debug({ msg: 'Mock fetch result', found: !!found });
        return found;
    }

    try {
        const result = await db.select().from(subscribers).where(eq(subscribers.email, email)).limit(1);

        if (result.length === 0) {
            logger.info({ msg: 'Subscriber not found', email });
            return null;
        }

        const record = result[0];
        logger.info({ msg: 'Subscriber found', id: record.id });

        return {
            id: record.id,
            email: record.email,
            firstName: record.firstName || '',
            lastName: record.lastName || '',
            status: (record.status as 'active' | 'expired' | 'pending') || 'pending',
            plan: (record.plan as 'digital' | 'print' | 'bundle') || 'digital',
            expiresAt: record.expiresAt ? record.expiresAt.toISOString() : '',
        };
    } catch (error) {
        logger.error({ msg: 'Database Error fetching subscriber', error });
        return null;
    }
}

export async function getAllSubscribers(): Promise<Subscriber[]> {
    logger.info({ msg: 'Fetching all subscribers', useMock: USE_MOCK_DB });
    if (USE_MOCK_DB) {
        await new Promise((resolve) => setTimeout(resolve, 500));
        return mockSubscribers;
    }
    return [];
}
