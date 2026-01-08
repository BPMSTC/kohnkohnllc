export default function Home() {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '8rem 0' }}>
      <main>
        <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', color: 'var(--color-primary)' }}>
          Vintage Snowmobile Magazine
        </h1>
        <p style={{ fontSize: '1.5rem', color: 'var(--color-text)', maxWidth: '700px', margin: '0 auto 3rem', opacity: 0.9 }}>
          Preserving the history and excitement of vintage snowmobiles. <br />
          The digital modernization is underway.
        </p>
        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
          <a href="/subscribe" className="btn">Subscribe Now</a>
          <a href="/dashboard" className="btn btn-secondary">Member Login</a>
        </div>
      </main>
    </div>
  );
}
