import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  Target, 
  MessageSquare, 
  CheckCircle2, 
  Star, 
  ArrowRight, 
  Users, 
  TrendingUp,
  Zap,
  MousePointer2,
  Calendar
} from 'lucide-react';

export default function Landing({ onOpenDemo }) {
  const navigate = useNavigate();
  const [displayText, setDisplayText] = useState('First-time buyers');
  const words = ['First-time buyers', 'Hot leads', 'Cold prospects', 'Open house visitors'];
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % words.length;
      setDisplayText(words[i]);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="landing-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content page-enter">
          <span className="badge-premium animate-on-scroll">Closing Sequences Redefined</span>
          <h1 className="animate-on-scroll" style={{ fontSize: '4.5rem', marginBottom: '1.5rem' }}>
            Close More Deals.<br /> 
            <span style={{ color: 'var(--color-accent)' }}>Lose Zero Leads.</span>
          </h1>
          <p className="hero-subheadline animate-on-scroll">
            AI-powered follow-up emails personalized to <br />
            <span className="text-cycle">{displayText}</span>, generated in seconds.
          </p>
          <div className="hero-ctas animate-on-scroll">
            <button className="btn-primary-lg" onClick={() => navigate('/app')}>
              Start Generating <ArrowRight size={20} />
            </button>
            <button className="btn-outline-lg" onClick={onOpenDemo}>
              Book a Demo
            </button>
          </div>
          
          <div className="social-proof-bar animate-on-scroll">
            <div className="agent-avatars">
               <div className="avatar-stack">
                 {[1,2,3,4].map(i => <div key={i} className="avatar" style={{ background: `var(--color-border)`, border: '2px solid var(--color-bg)' }} />)}
               </div>
               <div className="rating">
                 <div className="stars">
                   {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="var(--color-accent)" color="var(--color-accent)" />)}
                 </div>
                 <span>Trusted by 500+ real estate agents</span>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Agents Love Us Section */}
      <section className="stats-section animate-on-scroll">
         <div className="container-centered">
            <h2 className="section-title">Why Agents Love LeadCloser AI</h2>
            <div className="stats-grid">
               <div className="stat-card">
                  <div className="stat-icon"><Zap size={32} /></div>
                  <div className="stat-value">2 minutes</div>
                  <div className="stat-label">To generate a full 3-touch follow-up sequence</div>
               </div>
               <div className="stat-card highlighted">
                  <div className="stat-icon"><TrendingUp size={32} /></div>
                  <div className="stat-value">3x higher</div>
                  <div className="stat-label">Response rates with hyper-personalized AI content</div>
               </div>
               <div className="stat-card">
                  <div className="stat-icon"><Users size={32} /></div>
                  <div className="stat-value">500+ agents</div>
                  <div className="stat-label">Currently on our exclusive early access waitlist</div>
               </div>
            </div>
         </div>
      </section>

      {/* Features Section */}
      <section className="features-section animate-on-scroll">
        <div className="container-centered">
          <h2 className="section-title">Powering the Modern Agent</h2>
          <div className="features-grid">
            <div className="feature-card">
              <Sparkles size={40} className="feature-icon" />
              <h3>AI Personalization</h3>
              <p>Goes beyond tokens. Analyzes lead situation, urgency, and personal details to write emails that sound like you.</p>
            </div>
            <div className="feature-card">
              <Calendar size={40} className="feature-icon" />
              <h3>3-Touch sequence</h3>
              <p>Automatically generates same-day, 3-day, and 1-week follow-ups to maintain ultimate momentum.</p>
            </div>
            <div className="feature-card">
              <MousePointer2 size={40} className="feature-icon" />
              <h3>One-Click Copy</h3>
              <p>Refined results ready to paste into your CRM or email client instantly. Zero friction.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="how-it-works animate-on-scroll">
        <div className="container-centered">
          <h2 className="section-title">From Lead to Closing in 3 Steps</h2>
          <div className="steps-container">
            <div className="step">
              <div className="step-number">01</div>
              <h4>Enter Details</h4>
              <p>Input basic lead info and what you heard at the showing.</p>
            </div>
            <div className="step-arrow"><ArrowRight /></div>
            <div className="step">
              <div className="step-number">02</div>
              <h4>AI Generates</h4>
              <p>Our real-estate tuned AI crafts 3 perfect responses.</p>
            </div>
            <div className="step-arrow"><ArrowRight /></div>
            <div className="step">
              <div className="step-number">03</div>
              <h4>Copy & Send</h4>
              <p>Review, click copy, and hit send. It's that simple.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials animate-on-scroll">
        <div className="container-centered">
          <h2 className="section-title">What Top Producers Are Saying</h2>
          <div className="testimonial-grid">
            <div className="testimonial-card">
              <div className="stars">
                 {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="var(--color-accent)" color="var(--color-accent)" />)}
              </div>
              <p>"I used to spend an hour every morning drafting follow-ups. Now it's done before I leave the driveway. Incredible."</p>
              <div className="testimonial-author">
                <strong>Sarah Jenkins</strong>
                <span>RE/MAX | Austin, TX</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="stars">
                 {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="var(--color-accent)" color="var(--color-accent)" />)}
              </div>
              <p>"The level of detail the AI picks up is spooky. My leads think I'm spending huge amounts of time on them personally."</p>
              <div className="testimonial-author">
                <strong>Marcus Thorne</strong>
                <span>Compass | Miami, FL</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="stars">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="var(--color-accent)" color="var(--color-accent)" />)}
              </div>
              <p>"Conversion rates on my open house leads have doubled since I started using these 3-touch sequences."</p>
              <div className="testimonial-author">
                <strong>Elena Rodriguez</strong>
                <span>Keller Williams | Denver, CO</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
         <div className="container-centered">
            <div className="footer-top">
               <div className="footer-brand">
                  <Target size={32} className="logo-icon" />
                  <div>
                    <h3>LeadCloser AI</h3>
                    <p>Never lose a lead again.</p>
                  </div>
               </div>
               <div className="footer-links">
                  <a href="#" onClick={(e) => { e.preventDefault(); onOpenDemo(); }}>Book a Demo</a>
                  <a href="mailto:contact@leadcloserai.com">contact@leadcloserai.com</a>
               </div>
            </div>
            <div className="footer-bottom">
               <p>© 2025 LeadCloser AI — All rights reserved.</p>
            </div>
         </div>
      </footer>
    </div>
  );
}
