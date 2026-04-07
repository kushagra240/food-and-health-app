import * as React from "react";

interface WelcomeEmailProps {
  firstName: string;
}

export const WelcomeEmail: React.FC<Readonly<WelcomeEmailProps>> = ({
  firstName,
}) => (
  <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', padding: '20px', backgroundColor: '#f9fafb' }}>
    <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff', borderRadius: '16px', overflow: 'hidden', border: '1px solid #e5e7eb' }}>
        <div style={{ backgroundColor: '#10b981', padding: '40px 20px', textAlign: 'center' }}>
            <h1 style={{ color: '#ffffff', margin: 0, fontSize: '32px', fontWeight: '900' }}>NutriAI</h1>
        </div>
        <div style={{ padding: '40px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: '800', color: '#111827', margin: '0 0 16px 0' }}>Welcome to NutriAI, {firstName}!</h2>
            <p style={{ color: '#4b5563', fontSize: '16px', lineHeight: '1.6', margin: '0 0 24px 0' }}>
                Your journey towards better eating habits starts today. We've analyzed your profile and we're ready to help you reach your goals.
            </p>
            <div style={{ display: 'inline-block', backgroundColor: '#111827', padding: '16px 32px', borderRadius: '12px', color: '#ffffff', fontWeight: 'bold', textDecoration: 'none' }}>
                Go to Dashboard
            </div>
        </div>
        <div style={{ padding: '20px 40px', borderTop: '1px solid #f3f4f6', backgroundColor: '#f9fafb' }}>
            <p style={{ margin: 0, fontSize: '13px', color: '#9ca3af', textAlign: 'center' }}>
                © 2026 NutriAI — Modern Nutrition Intelligence
            </p>
        </div>
    </div>
  </div>
);
