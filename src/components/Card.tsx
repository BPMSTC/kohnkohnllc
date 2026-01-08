import React from 'react';

interface CardProps {
    title?: string;
    children: React.ReactNode;
    className?: string;
}

const Card: React.FC<CardProps> = ({ title, children, className = '' }) => {
    return (
        <div
            className={className}
            style={{
                backgroundColor: 'var(--color-surface)',
                borderRadius: 'var(--radius-md)',
                padding: 'var(--spacing-md)',
                boxShadow: 'var(--shadow-sm)',
                border: '1px solid var(--color-border)',
                marginBottom: 'var(--spacing-sm)'
            }}
        >
            {title && (
                <h3 style={{
                    marginTop: 0,
                    marginBottom: 'var(--spacing-sm)',
                    color: 'var(--color-primary)',
                    borderBottom: '1px solid var(--color-border)',
                    paddingBottom: '0.5rem'
                }}>
                    {title}
                </h3>
            )}
            {children}
        </div>
    );
};

export default Card;
