import React from 'react';
import Card from '@/components/Card';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Subscribe - Vintage Snowmobile Magazine',
    description: 'Choose a subscription plan to get full access.',
};

export default function SubscribePage() {
    const plans = [
        {
            id: 'digital',
            name: 'Digital Only',
            price: '$15 / year',
            features: ['Access to digital backlog', 'Online articles', 'Tablet friendly'],
            popular: false,
        },
        {
            id: 'print',
            name: 'Print Only',
            price: '$30 / year',
            features: ['4 Quarterly Issues', 'High quality paper', 'Delivered to your door'],
            popular: false,
        },
        {
            id: 'bundle',
            name: 'All Access Bundle',
            price: '$40 / year',
            features: ['Digital Access', 'Print Subscription', 'Exclusive stickers'],
            popular: true,
        },
    ];

    return (
        <div className="container" style={{ padding: 'var(--spacing-lg) 0' }}>
            <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-lg)' }}>
                <h1 style={{ color: 'var(--color-primary)' }}>Subscribe Today</h1>
                <p style={{ fontSize: '1.2rem', opacity: 0.8, maxWidth: '600px', margin: '0 auto' }}>
                    Join thousands of vintage snowmobile enthusiasts. Preserving history, one issue at a time.
                </p>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: 'var(--spacing-md)'
            }}>
                {plans.map((plan) => (
                    <div key={plan.id} style={{ position: 'relative' }}>
                        {plan.popular && (
                            <div style={{
                                position: 'absolute',
                                top: '-12px',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                backgroundColor: 'var(--color-accent)',
                                color: 'white',
                                padding: '0.25rem 1rem',
                                borderRadius: '20px',
                                fontSize: '0.8rem',
                                fontWeight: 'bold',
                                zIndex: 1
                            }}>
                                MOST POPULAR
                            </div>
                        )}
                        <Card className={plan.popular ? 'popular-card' : ''}>
                            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{plan.name}</h3>
                                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                                    {plan.price}
                                </div>
                            </div>

                            <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem', textAlign: 'center' }}>
                                {plan.features.map((feature, idx) => (
                                    <li key={idx} style={{ padding: '0.5rem 0', borderBottom: '1px dashed #eee' }}>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button className="btn" style={{ width: '100%' }}>
                                Select {plan.name}
                            </button>
                        </Card>
                    </div>
                ))}
            </div>
        </div>
    );
}
