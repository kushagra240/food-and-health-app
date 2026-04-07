import * as React from "react";

interface WeeklyDigestEmailProps {
  firstName: string;
  totalCalories: number;
  streak: number;
  topFoods: string[];
}

export const WeeklyDigestEmail: React.FC<Readonly<WeeklyDigestEmailProps>> = ({
  firstName,
  totalCalories,
  streak,
  topFoods,
}) => (
  <div style={{ fontFamily: 'sans-serif', padding: '40px 0', backgroundColor: '#f3f4f6' }}>
    <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: '#ffffff', borderRadius: '32px', overflow: 'hidden', padding: '48px', border: '1px solid #e5e7eb' }}>
        <h1 style={{ color: '#10b981', margin: '0 0 8px 0', fontSize: '32px', fontWeight: '900' }}>Your Weekly Review</h1>
        <p style={{ color: '#6b7280', margin: '0 0 40px 0', fontSize: '18px', fontWeight: 'bold' }}>Hey {firstName}, you're killing it!</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '40px', padding: '32px', backgroundColor: '#f9fafb', borderRadius: '24px' }}>
            <div>
                <div style={{ fontSize: '12px', fontWeight: '800', color: '#9ca3af', textTransform: 'uppercase', marginBottom: '4px' }}>Logged Calories</div>
                <div style={{ fontSize: '28px', fontWeight: '900', color: '#111827' }}>{totalCalories.toLocaleString()} kcal</div>
            </div>
            <div>
                <div style={{ fontSize: '12px', fontWeight: '800', color: '#9ca3af', textTransform: 'uppercase', marginBottom: '4px' }}>Active Streak</div>
                <div style={{ fontSize: '28px', fontWeight: '900', color: '#10b981' }}>{streak} Days 🔥</div>
            </div>
        </div>

        <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#111827', margin: '0 0 16px 0', borderBottom: '2px solid #f3f4f6', paddingBottom: '8px' }}>Your Go-to Foods</h3>
        <ul style={{ padding: 0, listStyle: 'none', margin: '0 0 40px 0' }}>
            {topFoods.map((food, i) => (
                <li key={i} style={{ padding: '12px 16px', border: '1px solid #f3f4f6', borderRadius: '12px', marginBottom: '8px', color: '#4b5563', fontWeight: 'bold', textTransform: 'capitalize' }}>
                    {food}
                </li>
            ))}
        </ul>

        <button style={{ width: '100%', padding: '20px', borderRadius: '16px', backgroundColor: '#10b981', color: '#ffffff', fontSize: '18px', fontWeight: '900', border: 'none', cursor: 'pointer', boxShadow: '0 10px 15px -3px rgba(16, 185, 129, 0.2)' }}>
            See Full Insights
        </button>
    </div>
  </div>
);
