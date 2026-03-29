// pages/SignInPage.jsx (or wherever your page file is)
import React, { useState, useEffect } from 'react';
import RoleSwitcher from '../components/RoleSwitcher';
import SignInForm from '../components/SignInForm';
import '../styles/globals.css';

const THEME = {
  red: '#E62727',
  cream: '#F3F2EC',
  gray: '#DCDCDC',
  teal: '#1E93AB',
};

export default function SignInPage() {
  const [role, setRole] = useState('supervisor');

  useEffect(() => {
    const t = setTimeout(() => {
      const input = document.querySelector('input[aria-label="email"]');
      if (input) input.focus({ preventScroll: true });
    }, 80);
    return () => clearTimeout(t);
  }, [role]);

  const roles = ['supervisor', 'lead', 'teamlead', 'member', 'admin'];

  const roleDescriptions = {
    supervisor: 'Oversee operations and reporting.',
    lead: 'Coordinate teams and approve escalations.',
    teamlead: 'Assign tasks and guide members.',
    member: 'Complete tasks and request support.',
    admin: 'Full system access — manage users, maintenance & settings.',
  };


  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: THEME.cream,
        padding: 24,
        fontFamily: 'Inter, system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 1150,
          display: 'grid',
          gridTemplateColumns: 'minmax(280px, 380px) 1fr',
          gap: 36,
          alignItems: 'stretch',
        }}
      >
        <aside
          style={{
            background: THEME.cream,
            padding: 32,
            borderRadius: 20,
            color: THEME.teal,
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
            boxShadow: '0 6px 16px rgba(0,0,0,0.08)',
          }}
        >
          {/* Branding */}
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 20,
                background: THEME.red,
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: 26,
              }}
              aria-hidden
            >
              CM
            </div>

            <div>
              <h1 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: '#111827' }}>Community Management</h1>
              <p style={{ margin: '8px 0 0', fontSize: 13, color: THEME.teal }}>Collaborate, route work, and keep your community engaged.</p>
            </div>
          </div>

          <div>
            <h2 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 600, color: '#111827' }}>Why teams love it</h2>
            <ul style={{ margin: 0, paddingLeft: 20, lineHeight: '1.7em', fontSize: 14, color: '#374151' }}>
              <li>Role-based access in seconds</li>
              <li>Real-time task routing</li>
              <li>Clear reporting & insights</li>
            </ul>
          </div>

          <div>
            <h3 style={{ margin: '0 0 12px', fontSize: 15, fontWeight: 600, color: '#111827' }}>Choose role</h3>
            {/* Pass the full roles list explicitly */}
            <RoleSwitcher role={role} setRole={setRole} roles={roles} theme={{ red: THEME.red, gray: THEME.gray }} />
            <p style={{ marginTop: 12, fontSize: 13, color: THEME.teal }}>
              Tip: Try switching roles to see tailored forms.
            </p>
          </div>

          <div style={{ marginTop: 'auto', fontSize: 12, color: THEME.teal }}>
            Palette: Crimson • Off-White • Cool Gray • Teal
          </div>
        </aside>

        <section style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div
            style={{
              width: '100%',
              maxWidth: 640,
              borderRadius: 20,
              padding: 36,
              background: '#FFFFFF',
              color: THEME.teal,
              boxShadow: '0 10px 28px rgba(0, 0, 0, 0.12)',
              transition: 'all 0.2s ease-in-out',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
              <div>
                <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: '#111827' }}>Welcome back</h2>
                <p style={{ margin: '8px 0 0', fontSize: 14, color: THEME.teal }}>{roleDescriptions[role]}</p>
              </div>

              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 16,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: THEME.red,
                  fontWeight: 800,
                  fontSize: 26,
                  color: '#FFFFFF',
                }}
                aria-hidden
              >
                {role.charAt(0).toUpperCase()}
              </div>
            </div>

            {role === 'admin' && (
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderRadius: 12, background: THEME.red, color: '#FFFFFF', fontWeight: 700, marginBottom: 18 }}>
                Admin mode — full access
              </div>
            )}

            <SignInForm role={role} />

            <div style={{ marginTop: 20, fontSize: 12, color: '#6B7280' }}>
              Need help? Contact your system administrator or review the onboarding guide.
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
