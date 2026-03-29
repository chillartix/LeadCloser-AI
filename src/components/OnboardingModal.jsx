import React, { useState, useEffect } from 'react';
import { 
  X, 
  CheckCircle2, 
  Star, 
  Target, 
  MessageSquare, 
  ArrowRight, 
  ArrowLeft, 
  Mail,
  ShieldCheck,
  Zap,
  Layout,
  Phone
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function OnboardingModal() {
  const [hasOnboarded, setHasOnboarded] = useLocalStorage('has-onboarded', false);
  const [profile, setProfile] = useLocalStorage('agent-profile', { name: '', agency: '', phone: '' });
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!hasOnboarded) {
      setIsOpen(true);
    }
  }, [hasOnboarded]);

  const closeOnboarding = () => {
    setHasOnboarded(true);
    setIsOpen(false);
  };

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  if (!isOpen) return null;

  const renderDots = () => (
    <div className="onboarding-step-indicator">
      {[1, 2, 3].map(i => (
        <div key={i} className={`step-dot ${step === i ? 'active' : ''}`} />
      ))}
    </div>
  );

  return (
    <div className="modal-overlay">
      <div className="modal-content-split slide-up">
        {/* SIDEBAR: Benefits/Value */}
        <div className="modal-sidebar">
          <div>
            <div className="logo-icon-glow" style={{ marginBottom: '2rem' }}>
              <Target size={32} color="var(--color-accent)" />
            </div>
            <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', lineHeight: '1.3' }}>
              The New Standard for High-Performance Agents.
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <ShieldCheck size={20} color="var(--color-accent)" />
                <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)', fontWeight: 500 }}>Secure, private lead intelligence generated locally.</p>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <Zap size={20} color="var(--color-accent)" />
                <p style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.9)', fontWeight: 500 }}>Cut follow-up time by 90% with AI-optimized sequences.</p>
              </div>
            </div>
          </div>
          
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', fontWeight: 700, letterSpacing: '1px' }}>Step {step} of 3</p>
        </div>

        {/* MAIN CONTENT */}
        <div className="modal-main">
          {step < 3 && <button className="modal-skip" onClick={closeOnboarding}>Skip</button>}
          
          <div className="onboarding-anim-container" key={step}>
            {step === 1 && (
              <div className="onboarding-step-content">
                <div className="onboarding-step-header">
                  <span className="badge-premium">Welcome</span>
                  <h2 style={{ fontSize: '2.5rem', marginTop: '1rem', color: 'var(--color-text-main)' }}>Get Ready to Close.</h2>
                  <p style={{ fontSize: '1.15rem', color: 'var(--color-text-muted)', marginTop: '1rem', fontWeight: 500 }}>
                    LeadCloser AI turns your property showings into high-conversion follow-up sequences in seconds.
                  </p>
                </div>
                
                <div style={{ background: 'var(--color-hover-overlay)', padding: '2rem', borderRadius: 'var(--radius-md)', marginBottom: '3rem', border: '1px solid var(--color-border)' }}>
                   <p style={{ fontStyle: 'italic', color: 'var(--color-text-main)', fontSize: '1.1rem', lineHeight: '1.6', fontWeight: 500 }}>
                     "This tool added 3 more closings to my quarter just by ensuring I actually followed up with every open house visitor."
                   </p>
                   <p style={{ marginTop: '1rem', fontWeight: 800, fontSize: '0.95rem', color: 'var(--color-accent)' }}>— Top Producing Agent, Austin TX</p>
                </div>

                <button className="btn-primary-lg" style={{ width: '100%' }} onClick={() => setStep(2)}>
                  Set Up My Profile <ArrowRight size={20} />
                </button>
                {renderDots()}
              </div>
            )}

            {step === 2 && (
              <div className="onboarding-step-content">
                <div className="onboarding-step-header">
                  <h2 style={{ color: 'var(--color-text-main)' }}>Personalize Your Emails</h2>
                  <p style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>This ensures every AI draft is perfectly signed as you.</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div className="form-group">
                    <label>Full Name</label>
                    <input type="text" name="name" className="form-control" placeholder="Sarah Jenkins" value={profile.name} onChange={handleProfileChange} />
                  </div>
                  <div className="form-group">
                    <label>Brokerage / Agency</label>
                    <input type="text" name="agency" className="form-control" placeholder="RE/MAX Global" value={profile.agency} onChange={handleProfileChange} />
                  </div>
                  <div className="form-group">
                    <label>Mobile Number</label>
                    <input type="text" name="phone" className="form-control" placeholder="(555) 123-4567" value={profile.phone} onChange={handleProfileChange} />
                  </div>
                </div>

                <div className="signature-preview-container">
                   <p style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: '0.75rem' }}>Live Signature Preview</p>
                   <div className="signature-preview-card">
                      <div className="sig-name">{profile.name || 'Your Name'}</div>
                      <div className="sig-agency">{profile.agency || 'Your Brokerage'}</div>
                      <div className="sig-line" />
                      <div className="sig-details" style={{ color: 'var(--color-text-main)', fontWeight: 500 }}>
                         <div style={{ display:'flex', alignItems:'center', gap: '0.5rem' }}><Phone size={14} color="var(--color-accent)" /> {profile.phone || '(555) 000-0000'}</div>
                         <div style={{ display:'flex', alignItems:'center', gap: '0.5rem' }}><Mail size={14} color="var(--color-accent)" /> {profile.name ? profile.name.toLowerCase().replace(/\s+/g, '.') : 'email'}@brokerage.com</div>
                      </div>
                   </div>
                </div>

                <div className="modal-actions" style={{ marginTop: '3rem' }}>
                  <button className="btn-secondary" onClick={() => setStep(1)}><ArrowLeft size={18} /> Back</button>
                  <button className="btn-primary" onClick={() => setStep(3)}>Final Step <ArrowRight size={18} /></button>
                </div>
                {renderDots()}
              </div>
            )}

            {step === 3 && (
              <div className="onboarding-step-content">
                <div className="onboarding-step-header">
                  <h2 style={{ color: 'var(--color-text-main)' }}>Your 60-Second Mastery</h2>
                  <p style={{ color: 'var(--color-text-muted)', fontWeight: 500 }}>How to win with LeadCloser AI.</p>
                </div>

                <div className="success-checklist">
                  <div className="checklist-item" style={{ marginBottom: '0.5rem' }}>
                    <div style={{ color: 'var(--color-accent)' }}><CheckCircle2 size={24} /></div>
                    <div>
                        <strong style={{ display: 'block', fontSize: '1rem', color: 'var(--color-text-main)' }}>Input with Context</strong>
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>The more personal details you add, the better the AI performs.</p>
                    </div>
                  </div>
                  <div className="checklist-item" style={{ marginBottom: '0.5rem' }}>
                    <div style={{ color: 'var(--color-accent)' }}><CheckCircle2 size={24} /></div>
                    <div>
                        <strong style={{ display: 'block', fontSize: '1rem', color: 'var(--color-text-main)' }}>Trust the Score</strong>
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>High score leads should be your priority for immediate follow-up.</p>
                    </div>
                  </div>
                  <div className="checklist-item" style={{ marginBottom: '0.5rem' }}>
                    <div style={{ color: 'var(--color-accent)' }}><CheckCircle2 size={24} /></div>
                    <div>
                        <strong style={{ display: 'block', fontSize: '1rem', color: 'var(--color-text-main)' }}>Multi-Channel Power</strong>
                        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', fontWeight: 500 }}>Always send the SMS sequence alongside the emails for 3x result.</p>
                    </div>
                  </div>
                </div>

                <div style={{ background: 'var(--color-hover-overlay)', padding: '1.5rem', borderRadius: 'var(--radius-md)', marginBottom: '2.5rem', textAlign: 'center', border: '1px solid var(--color-accent)' }}>
                   <p style={{ fontWeight: 700, color: 'var(--color-text-main)' }}>Pro Tip: Use 'Inbox Preview' to visualize your email before sending.</p>
                </div>

                <button className="btn-primary-lg" onClick={closeOnboarding} style={{ width: '100%' }}>
                  Enter the Dashboard <Star size={18} style={{marginLeft:'0.5rem'}} />
                </button>
                {renderDots()}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
