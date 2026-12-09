import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '80px 0' }}>
      <h1 style={{ fontSize: '180px', color: 'var(--green)', fontWeight: 700 }}>404</h1>
      <h2 style={{ fontSize: '64px', marginBottom: '16px' }}>Page Not Found</h2>
      <p style={{ fontSize: '20px', color: 'var(--grey)', maxWidth: '660px', margin: '0 auto 32px' }}>
        We’re sorry, the page you requested could not be found. Please go back to the homepage.
      </p>
      <Link to="/" className="btn-primary">Go Home</Link>
    </div>
  );
}
