import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  Send, 
  Star, 
  ShieldCheck, 
  Zap, 
  Users, 
  Calendar, 
  Mail,
  ArrowRight
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function DemoModal({ onClose, isLimitReached = false }) {
  const [requests, setRequests] = useLocalStorage('demo-requests', []);
  const [isPro, setIsPro] = useLocalStorage('is-pro-access', false);
  const [submitted, setSubmitted] = useState(false);
  const [showUnlock, setShowUnlock] = useState(false);
  const [accessCode, setAccessCode] = useState('');
  const [unlockError, setUnlockError] = useState(false);
  
  const VALID_CODES = ["AGENT2025", "LEADCLOSER1", "VIP001", "VIP002", "VIP003", "VIP004", "VIP005"];

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    agency: '',
    city: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newRequest = {
      ...formData,
      id: Date.now().toString(),
      date: new Date().toLocaleString(),
      status: 'Pending'
    };
    setRequests([newRequest, ...requests]);
    setSubmitted(true);
  };

  const handleUnlock = () => {
    if (VALID_CODES.includes(accessCode.toUpperCase())) {
      setIsPro(true);
      setSubmitted(true);
    } else {
      setUnlockError(true);
      setTimeout(() => setUnlockError(false), 2000);
    }
  };

  if (submitted) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content success-modal fade-in" style={{ maxWidth: '500px', padding: '4rem', textAlign: 'center' }} onClick={e => e.stopPropagation()}>
          <button className="modal-close" onClick={onClose}><X /></button>
          <div className="success-icon-wrapper">
             <CheckCircle2 size={80} color={isPro ? "#10b981" : "var(--color-accent)"} strokeWidth={1.5} />
          </div>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{isPro ? 'Pro Access Active!' : 'Success!'}</h2>
          <p style={{ color: 'var(--color-text-muted)', lineHeight: '1.6' }}>
            {isPro 
              ? "Your account has been upgraded to Unlimited access. You can now generate as many closing sequences as you need."
              : "We've received your request. A LeadCloser specialist will reach out within 24 hours to schedule your personal setup."}
          </p>
          
          {!isPro && (
            <div className="success-checklist">
               <div className="checklist-item"><CheckCircle2 size={16} color="var(--color-accent)"/> Check your inbox for a confirmation.</div>
               <div className="checklist-item"><CheckCircle2 size={16} color="var(--color-accent)"/> Have your recent lead data ready.</div>
            </div>
          )}

          <button className="btn-primary-lg" onClick={onClose} style={{ width: '100%', marginTop: '2rem' }}>
            {isPro ? 'Start Generating' : 'Back to Website'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-split slide-up" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><X /></button>
        
        {/* SIDEBAR: Social Proof & Value */}
        <div className="modal-sidebar" style={{ background: 'var(--color-primary)' }}>
           <div>
              <div className="badge-premium" style={{ marginBottom: '1rem' }}>
                {isLimitReached ? 'Limit Reached' : 'Early Access'}
              </div>
              <h2 style={{ fontSize: '2rem', color: 'white', marginBottom: '2rem' }}>
                {isLimitReached 
                  ? "Upgrade to Unlimited Sequences." 
                  : "Get the Secret Weapon of Top Producers."}
              </h2>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                 <div style={{ display: 'flex', gap: '1rem' }}>
                    <Users size={24} color="var(--color-accent)" />
                    <div>
                       <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>Personal Onboarding</p>
                       <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>We'll set up your branding & tone personally.</p>
                    </div>
                 </div>
                 <div style={{ display: 'flex', gap: '1rem' }}>
                    <ShieldCheck size={24} color="var(--color-accent)" />
                    <div>
                       <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>Strategy Audit</p>
                       <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>We'll review your current follow-up scripts.</p>
                    </div>
                 </div>
                 <div style={{ display: 'flex', gap: '1rem' }}>
                    <Star size={24} color="var(--color-accent)" />
                    <div>
                       <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>VIP Partner Access</p>
                       <p style={{ fontSize: '0.85rem', opacity: 0.7 }}>Unlimited AI sequence generations forever.</p>
                    </div>
                 </div>
              </div>
           </div>

           <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}>
              <div className="stars" style={{ marginBottom: '0.5rem' }}>
                 {[1,2,3,4,5].map(i => <Star key={i} size={12} fill="var(--color-accent)" color="var(--color-accent)" />)}
              </div>
              <p style={{ fontSize: '0.8rem', fontStyle: 'italic', opacity: 0.8 }}>"The best 15 minutes I've spent on my business this year."</p>
           </div>
        </div>

        {/* MAIN: Request Form */}
        <div className="modal-main">
          <div className="onboarding-step-header">
             <h2>{isLimitReached ? "Unlock Unlimited Access" : "Request Your Demo"}</h2>
             <p style={{ color: 'var(--color-text-muted)' }}>
               {isLimitReached 
                 ? "You've used your 3 free generations. Book a demo to get unlimited access."
                 : "Fill in your details and we'll be in touch."}
             </p>
          </div>

          <form onSubmit={handleSubmit} className="demo-form">
            <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div className="form-group">
                <label>First Name</label>
                <input type="text" name="firstName" required className="form-control" value={formData.firstName} onChange={handleChange} placeholder="Sarah" />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input type="text" name="lastName" required className="form-control" value={formData.lastName} onChange={handleChange} placeholder="Jenkins" />
              </div>
            </div>
            
            <div className="form-group" style={{ marginTop: '1.5rem' }}>
              <label>Email Address</label>
              <input type="email" name="email" required className="form-control" value={formData.email} onChange={handleChange} placeholder="sarah@remax.com" />
            </div>

            <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '1.5rem' }}>
              <div className="form-group">
                <label>Brokerage</label>
                <input type="text" name="agency" required className="form-control" value={formData.agency} onChange={handleChange} placeholder="RE/MAX Global" />
              </div>
              <div className="form-group">
                <label>City</label>
                <input type="text" name="city" required className="form-control" value={formData.city} onChange={handleChange} placeholder="Austin, TX" />
              </div>
            </div>

            <button type="submit" className="btn-primary-lg" style={{ marginTop: '2.5rem', width: '100%', marginBottom: '1.5rem' }}>
              {isLimitReached ? 'Request Access' : 'Request Early Access'} <ArrowRight size={18} style={{marginLeft:'0.5rem'}} />
            </button>

            <div className="unlock-section">
              {!showUnlock ? (
                <button type="button" className="unlock-link" onClick={() => setShowUnlock(true)}>
                  Have an access code?
                </button>
              ) : (
                <div className="access-code-input">
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Enter Code" 
                    value={accessCode} 
                    onChange={(e) => setAccessCode(e.target.value)}
                    style={{ border: unlockError ? '1px solid var(--color-error)' : '' }}
                  />
                  <button type="button" className="btn-primary" style={{ width: '120px', padding: '0.5rem' }} onClick={handleUnlock}>
                    Unlock
                  </button>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
