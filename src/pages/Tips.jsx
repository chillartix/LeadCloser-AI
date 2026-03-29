import React from 'react';
import { Lightbulb, Clock, PenTool, TrendingUp, Users, Target } from 'lucide-react';

const tipsData = [
  {
    icon: <Clock size={24} className="logo-icon" />,
    title: 'Optimal Send Times',
    content: 'Mondays and Tuesdays between 9 AM and 11 AM see the highest open rates in real estate. The worst time to send is Friday afternoon.'
  },
  {
    icon: <PenTool size={24} className="logo-icon" />,
    title: 'Subject Line Psychology',
    content: 'Keep subject lines under 60 characters. Use their first name, drop title-case, and ask a question. Example "Quick question about the downtown condo, Sarah?"'
  },
  {
    icon: <Target size={24} className="logo-icon" />,
    title: 'The 1-3-7 Rule',
    content: 'Follow up 1 hour after meeting, 3 days later with new value, and 7 days later with a personalized check-in to avoid being overly aggressive.'
  },
  {
    icon: <Users size={24} className="logo-icon" />,
    title: 'Deep Personalization',
    content: 'Mention non-real estate details. If they mentioned a dog, ask how Buster is doing. People work with agents they feel understand them personally.'
  },
  {
    icon: <TrendingUp size={24} className="logo-icon" />,
    title: 'Include Hyper-Local Value',
    content: 'Never send a "just checking in" email. Always attach a neighborhood stat, a new restaurant opening near their desired area, or a fresh off-market lead.'
  },
  {
    icon: <Lightbulb size={24} className="logo-icon" />,
    title: 'Keep it Mobile-Friendly',
    content: 'Over 60% of emails are opened on phones. Keep paragraphs to 1-2 sentences. Avoid large image blocks that take too long to load on cellular data.'
  }
];

export default function Tips() {
  return (
    <div className="container-centered">
      <div className="panel" style={{ marginBottom: '3rem' }}>
        <div className="panel-header" style={{ borderBottom: 'none' }}>
          <h2><Lightbulb size={26} className="logo-icon" /> Follow-up Mastery</h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', marginTop: '0.75rem', maxWidth: '800px' }}>
            Combine AI-generated emails with these psychological principles to maximize your conversion rate.
          </p>
        </div>
      </div>

      <div className="dashboard-grid">
        {tipsData.map((tip, idx) => (
          <div key={idx} className="history-card stagger-item" style={{ cursor: 'default', padding: '2.5rem', borderTop: '4px solid var(--color-accent)' }}>
            <div style={{ background: 'var(--color-hover-overlay)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem' }}>
              {tip.icon}
            </div>
            <h3 style={{ margin: '0 0 1.25rem 0', color: 'var(--color-text-main)', fontFamily: 'var(--font-body)', fontSize: '1.25rem', fontWeight: 700 }}>{tip.title}</h3>
            <p style={{ color: 'var(--color-text-main)', lineHeight: '1.8', fontSize: '1.05rem' }}>{tip.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
