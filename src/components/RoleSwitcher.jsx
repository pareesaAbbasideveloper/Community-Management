import React from 'react';

export default function RoleSwitcher({ role, setRole }) {
  const roles = [
    { id: 'supervisor', label: 'Supervisor' },
    { id: 'president', label: 'Lead' },
    { id: 'teamLead', label: 'Team Lead' },
    { id: 'member', label: 'Team Member' },
    { id: 'admin', label: 'Admin' },

  ];

  return (
    <div className="role-switcher" role="tablist" aria-label="Choose role to sign in">
      {roles.map((r) => (
        <button
          key={r.id}
          role="tab"
          aria-selected={role === r.id}
          className={`role-btn ${role === r.id ? 'active' : ''}`}
          onClick={() => setRole(r.id)}
        >
          {r.label}
        </button>
      ))}
    </div>
  );
}