import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutTemplate, Copy, PenLine, CheckCircle2 } from 'lucide-react';

const predefinedTemplates = [
  {
    id: 'first-open-house',
    title: 'First Open House Connect',
    scenario: 'First-time buyer met at open house',
    content: "Hi [Lead Name],\n\nIt was great meeting you at the open house today! I hope you liked the [Property Feature]. \n\nI know navigating the market right now can seem overwhelming, especially as a first-time buyer. I'd love to hop on a quick 5-minute call this week to talk through your goals.\n\nBest,\n[Agent Name]",
    formData: { leadSituation: 'First-time buyer', meetingSource: 'Open House', urgencyLevel: 'Warm - within 3 months' }
  },
  {
    id: 'cold-reactivate',
    title: 'Cold Lead Reactivation',
    scenario: 'Checking in after months of silence',
    content: "Hi [Lead Name],\n\nI was just analyzing some new market data and I thought of you. The landscape has shifted a bit since we last spoke, particularly regarding [Neighborhood/Interest]. \n\nAre you still exploring options in the area? If so, I have off-market listings I can share.\n\nCheers,\n[Agent Name]",
    formData: { leadSituation: 'Just browsing', meetingSource: 'Other', urgencyLevel: 'Cold - just exploring' }
  },
  {
    id: 'post-showing',
    title: 'Post-Showing Follow Up',
    scenario: 'Right after showing a specific property',
    content: "Hi [Lead Name],\n\nWhat did you think of [Property Name] today? It checks a lot of boxes from our initial chat.\n\nGiven the current demand, homes of this caliber aren't sitting long. Let me know by tomorrow if you'd like me to start pulling comparable sales to structure an offer.\n\nTalk soon,\n[Agent Name]",
    formData: { leadSituation: 'Upsizing', meetingSource: 'Referral', urgencyLevel: 'Hot - ready now' }
  },
  {
    id: 'price-drop',
    title: 'Price Drop Alert',
    scenario: 'A hot property they liked dropped in price',
    content: "Hi [Lead Name],\n\nGreat news - the listing at [Property Name] just had a significant price reduction! \n\nSince I know you were keeping an eye on it, I wanted you to be the first to know. Let me know if you want to schedule a walkthrough before the weekend rush.\n\nBest,\n[Agent Name]",
    formData: { leadSituation: 'Investor', meetingSource: 'Online Inquiry', urgencyLevel: 'Hot - ready now' }
  },
  {
    id: 'new-match',
    title: 'New Listing Match',
    scenario: 'A new property hits the MLS matching criteria',
    content: "Hi [Lead Name],\n\nA property just hit the market that matches your criteria perfectly. It has the [Specific Detail] you mentioned needing.\n\nI've attached the property link. Let's get in early if you're interested.\n\nBest,\n[Agent Name]",
    formData: { leadSituation: 'Relocating', meetingSource: 'Social Media', urgencyLevel: 'Warm - within 3 months' }
  },
  {
    id: 'market-update',
    title: 'Monthly Market Update',
    scenario: 'General value-add to warm leads',
    content: "Hi [Lead Name],\n\nJust sending over my quick monthly market snapshot for your area. We're seeing inventory [increase/decrease], which means [implication].\n\nNo pressure to reply, but I'm here when you're ready to make a move.\n\nWarmly,\n[Agent Name]",
    formData: { leadSituation: 'Downsizing', meetingSource: 'Networking Event', urgencyLevel: 'Warm - within 3 months' }
  }
];

export default function Templates() {
  const navigate = useNavigate();
  const [copiedIndex, setCopiedIndex] = useState(null);

  const copyText = (text, index) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    });
  };

  const useAsBase = (templateData) => {
    navigate('/app', { 
      state: { 
        formData: {
          ...templateData.formData,
          leadName: '',
          propertyInterest: '',
          personalDetails: '',
          agentName: '',
          agencyName: '',
          agentPhone: '',
          agentTone: 'Professional & formal'
        }
      }
    });
  };

  return (
    <div className="container-centered">
      <div className="panel" style={{ marginBottom: '3rem' }}>
        <div className="panel-header" style={{ borderBottom: 'none' }}>
          <h2><LayoutTemplate size={26} className="logo-icon" /> AI Templates Library</h2>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', marginTop: '0.75rem', maxWidth: '800px' }}>
            Proven real estate follow-up frameworks. Use them as-is or load them into the generator for full AI personalization.
          </p>
        </div>
      </div>

      <div className="dashboard-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))' }}>
        {predefinedTemplates.map((tpl, idx) => (
          <div key={tpl.id} className="history-card stagger-item" style={{ cursor: 'default', borderTop: '4px solid var(--color-accent)' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontFamily: 'var(--font-body)', fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--color-text-main)' }}>
              {tpl.title}
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-accent)', fontWeight: 700, textTransform: 'uppercase', letterSpaceing: '1px', marginBottom: '1.5rem' }}>
              {tpl.scenario}
            </p>
            
            <div style={{ background: 'var(--color-bg)', padding: '1.5rem', borderRadius: 'var(--radius-md)', fontSize: '1rem', lineHeight: '1.7', whiteSpace: 'pre-wrap', marginBottom: '2rem', flex: 1, border: '1px solid var(--color-border)', color: 'var(--color-text-main)' }}>
              {tpl.content}
            </div>

            <div style={{ display: 'flex', gap: '1.25rem' }}>
              <button className="btn-secondary" style={{ flex: 1, justifyContent: 'center', padding: '0.75rem' }} onClick={() => copyText(tpl.content, idx)}>
                {copiedIndex === idx ? <><CheckCircle2 size={16} color="green"/> Copied!</> : <><Copy size={16}/> Copy</>}
              </button>
              <button className="btn-primary" style={{ flex: 1, padding: '0.75rem' }} onClick={() => useAsBase(tpl)}>
                <PenLine size={18} /> Use as Base
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
