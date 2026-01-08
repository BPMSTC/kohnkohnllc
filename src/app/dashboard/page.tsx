
import { auth, signOut } from "@/auth"
import { getSubscriber } from "@/services/subscriber-service";
import Card from '@/components/Card';
import { redirect } from "next/navigation";

export default async function DashboardPage() {
    const session = await auth()

    if (!session?.user?.email) {
        redirect("/api/auth/signin?callbackUrl=/dashboard");
    }

    const subscriber = await getSubscriber(session.user.email);

    if (!subscriber) {
        return (
            <div className="container" style={{ padding: 'var(--spacing-lg) 0' }}>
                <Card title="Error">
                    <p>User account issue. Please contact support.</p>
                </Card>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: 'var(--spacing-lg) 0' }}>
            <header style={{ marginBottom: 'var(--spacing-md)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ color: 'var(--color-primary)' }}>Member Dashboard</h1>
                    <p style={{ color: 'var(--color-text)', opacity: 0.8 }}>
                        Welcome back, {subscriber.firstName}!
                    </p>
                </div>
                <form
                    action={async () => {
                        "use server"
                        await signOut()
                    }}
                >
                    <button className="btn btn-secondary">Sign Out</button>
                </form>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-md)' }}>

                {/* Subscription Status Card */}
                <Card title="Subscription Status">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                        <strong>Current Plan:</strong>
                        <span style={{
                            backgroundColor: 'var(--color-primary)',
                            color: 'white',
                            padding: '0.25rem 0.75rem',
                            borderRadius: 'var(--radius-lg)',
                            fontSize: '0.9rem',
                            textTransform: 'capitalize'
                        }}>
                            {subscriber.plan}
                        </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <strong>Status:</strong>
                        <span style={{
                            color: subscriber.status === 'active' ? 'green' : 'red',
                            fontWeight: 'bold',
                            textTransform: 'capitalize'
                        }}>
                            {subscriber.status}
                        </span>
                    </div>
                    <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#666' }}>
                        Expires on: {new Date(subscriber.expiresAt).toLocaleDateString()}
                    </p>
                    <button className="btn" style={{ marginTop: '1rem', width: '100%' }}>
                        Renew Subscription
                    </button>
                </Card>

                {/* Recent Updates / Feed Card */}
                <Card title="Latest Magazine Issues">
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
                            <a href="#">Fall 2025 - The Race Special</a>
                        </li>
                        <li style={{ padding: '0.5rem 0', borderBottom: '1px solid #eee' }}>
                            <a href="#">Summer 2025 - Restoration Guide</a>
                        </li>
                        <li style={{ padding: '0.5rem 0' }}>
                            <a href="#">Spring 2025 - Barn Finds</a>
                        </li>
                    </ul>
                </Card>

                {/* Account Details Card */}
                <Card title="Account Details">
                    <p><strong>Email:</strong> {subscriber.email}</p>
                    <p><strong>Member ID:</strong> {subscriber.id}</p>
                    <button className="btn btn-secondary" style={{ marginTop: '1rem' }}>Edit Profile</button>
                </Card>

            </div>
        </div>
    );
}
