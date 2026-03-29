import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import { 
  User, 
  Target, 
  HeartHandshake, 
  MessageSquare,
  Sparkles,
  RefreshCw,
  Copy,
  CheckCircle2,
  AlertCircle,
  Clock,
  CalendarClock,
  Briefcase,
  Star,
  History,
  Smartphone,
  ShieldCheck,
  Eye,
  Download,
  Save,
  ChevronRight,
  X,
  Calendar
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const GEMINI_API_KEY = "AIzaSyD5Gdmk7mNxxZFCUWD91xElwL8weKTNk6g";

export default function Home({ onOpenPaywall }) {
  const location = useLocation();
  const [history, setHistory] = useLocalStorage('email-history', []);
  const [savedLeads, setSavedLeads] = useLocalStorage('saved-leads', []);
  const [genCount, setGenCount] = useLocalStorage('generation-count', 0);
  const [isPro] = useLocalStorage('is-pro-access', false);
  
  const defaultFormData = {
    leadName: '',
    meetingSource: 'Open House',
    propertyInterest: '',
    leadSituation: 'First-time buyer',
    urgencyLevel: 'Hot - ready now',
    personalDetails: '',
    agentName: '',
    agencyName: '',
    agentPhone: '',
    agentTone: 'Professional & formal'
  };

  const [formData, setFormData] = useState(location.state?.formData || defaultFormData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState(location.state?.results || null);
  const [smsResults, setSmsResults] = useState(null);
  const [leadScore, setLeadScore] = useState(location.state?.leadScore || 0);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const isLocked = !isPro && genCount >= 3;

  // If templates passed new form data, update state
  useEffect(() => {
    if (location.state?.formData) {
      setFormData(location.state.formData);
      setResults(null); 
    }
  }, [location.state]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const calculateLeadScore = () => {
    let score = 0;
    if (formData.urgencyLevel.includes('Hot')) score += 50;
    else if (formData.urgencyLevel.includes('Warm')) score += 25;
    else score += 10;
    if (formData.meetingSource === 'Referral') score += 30;
    else if (formData.meetingSource === 'Open House') score += 20;
    else score += 10;
    if (formData.leadSituation === 'Relocating') score += 20;
    else if (formData.leadSituation === 'Upsizing') score += 15;
    else score += 10;
    return Math.min(score, 100);
  };

  const validateForm = () => {
    const requiredFields = ['leadName', 'propertyInterest', 'agentName', 'agencyName'];
    for (let field of requiredFields) {
      if (!formData[field]) {
        setError("Please fill in all required fields (Lead Name, Property, Agent Name, Agency).");
        return false;
      }
    }
    return true;
  };

  const generateEmails = async () => {
    if (isLocked) {
      onOpenPaywall();
      return;
    }
    if (!validateForm()) return;

    setLoading(true);
    setError('');
    setResults(null);
    setSmsResults(null);
    setActiveTab(0);
    setLeadScore(calculateLeadScore());

    const prompt = `
      You are an expert real estate communications assistant. I need you to generate 3 personalized follow-up emails and 3 corresponding SMS messages for a lead I just met.
      
      Details:
      Lead Name: ${formData.leadName}
      Met via: ${formData.meetingSource}
      Property Interest: ${formData.propertyInterest}
      Situation: ${formData.leadSituation}
      Urgency: ${formData.urgencyLevel}
      Personal: ${formData.personalDetails || "None provided"}
      
      Agent Name: ${formData.agentName}
      Agency: ${formData.agencyName}
      Agent Phone: ${formData.agentPhone || "Not provided"}
      Tone: ${formData.agentTone}

      Return RAW JSON. No markdown formatting, NO json wrappers. Ensure proper escaping for JSON parser. Structure:
      {
        "emails": [
          { "type": "Same Day Follow-up", "subject": "...", "body": "..." },
          { "type": "3 Day Follow-up", "subject": "...", "body": "..." },
          { "type": "1 Week Follow-up", "subject": "...", "body": "..." }
        ],
        "sms": [
          { "type": "Same Day SMS", "body": "Max 160 chars..." },
          { "type": "3 Day SMS", "body": "Max 160 chars..." },
          { "type": "1 Week SMS", "body": "Max 160 chars..." }
        ],
        "intelligence": [
          "Strategy point 1...",
          "Strategy point 2...",
          "Strategy point 3..."
        ]
      }
    `;

    try {
      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { response_mime_type: "application/json" }
        }),
      });

      if (!resp.ok) {
        const errData = await resp.json().catch(() => ({}));
        throw new Error(errData.error?.message || `API Error: ${resp.status}`);
      }

      const data = await resp.json();
      let textContent = data.candidates[0].content.parts[0].text;
      
      // Clean up potential markdown wrappers
      textContent = textContent.replace(/```json/g, '').replace(/```/g, '').trim();
      
      const parsed = JSON.parse(textContent);
      
      if (parsed.emails && Array.isArray(parsed.emails)) {
        setResults(parsed.emails);
        setSmsResults(parsed.sms);
        setFormData(prev => ({ ...prev, intelligence: parsed.intelligence }));
        
        // Save to History AND Increment generation count
        const newEntry = {
          id: Date.now().toString(),
          date: new Date().toLocaleDateString(),
          leadName: formData.leadName,
          urgencyLevel: formData.urgencyLevel,
          emails: parsed.emails,
          sms: parsed.sms
        };
        setHistory([newEntry, ...history]);
        setGenCount(prev => prev + 1);
      } else {
        throw new Error("Invalid response structure from AI");
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    });
  };

  const saveLead = () => {
    const newLead = {
      ...formData,
      results,
      smsResults,
      leadScore,
      id: Date.now().toString(),
      dateSaved: new Date().toLocaleString()
    };
    setSavedLeads([newLead, ...savedLeads]);
    alert("Lead saved to dashboard!");
  };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(20);
    doc.text(`Lead Follow-up Strategy: ${formData.leadName}`, 20, 20);
    
    doc.setFontSize(12);
    doc.text(`Lead Score: ${leadScore}/100`, 20, 30);
    doc.text(`Property: ${formData.propertyInterest}`, 20, 40);

    let yPos = 60;
    results.forEach((email, i) => {
      doc.setFontSize(14);
      doc.text(email.type, 20, yPos);
      yPos += 10;
      doc.setFontSize(11);
      doc.text(`Subject: ${email.subject}`, 20, yPos);
      yPos += 10;
      const lines = doc.splitTextToSize(email.body, 170);
      doc.text(lines, 20, yPos);
      yPos += (lines.length * 7) + 20;
      if (yPos > 250) { doc.addPage(); yPos = 20; }
    });

    doc.save(`${formData.leadName}_LeadCloser_AI.pdf`);
  };

  const generateICS = () => {
    const calendarData = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//LeadCloser AI//Follow-up Calendar//EN"
    ];

    const deltas = [0, 3, 7];
    results.forEach((email, i) => {
      const date = new Date();
      date.setDate(date.getDate() + deltas[i]);
      const stamp = date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
      
      calendarData.push("BEGIN:VEVENT");
      calendarData.push(`SUMMARY:Follow up with ${formData.leadName} (${email.type})`);
      calendarData.push(`DTSTART:${stamp}`);
      calendarData.push(`DTEND:${stamp}`);
      calendarData.push(`DESCRIPTION:${email.subject}\\n\\n${email.body.replace(/\n/g, '\\n')}`);
      calendarData.push("END:VEVENT");
    });

    calendarData.push("END:VCALENDAR");

    const blob = new Blob([calendarData.join("\r\n")], { type: 'text/calendar' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${formData.leadName}_followups.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getWordCount = (text) => {
    return text.split(/\s+/).filter(word => word.length > 0).length;
  };

  return (
    <main className="main-content">
      {/* Column 1: Configuration Sidebar */}
      <div className="panel form-panel">
        <div className="panel-header">
          <h2><Target size={22} className="logo-icon" /> Configuration</h2>
        </div>
        
        <div className="form-body">
          {error && (
            <div className="error-message">
              <AlertCircle size={20} />
              <span>{error}</span>
            </div>
          )}

          <div className="form-section">
            <h3>ABOUT THE LEAD</h3>
            <div className="form-group"><label>Lead's First Name *</label><input type="text" name="leadName" className="form-control" value={formData.leadName} onChange={handleChange} placeholder="e.g. Sarah" /></div>
            <div className="form-group">
              <label>How you met</label>
              <select name="meetingSource" className="form-control" value={formData.meetingSource} onChange={handleChange}>
                <option>Open House</option><option>Referral</option><option>Online Inquiry</option>
                <option>Cold Call</option><option>Networking Event</option><option>Social Media</option>
              </select>
            </div>
            <div className="form-group"><label>Property Interested In *</label><input type="text" name="propertyInterest" className="form-control" value={formData.propertyInterest} onChange={handleChange} placeholder="e.g. 3bed house under $400k" /></div>
            <div className="form-group">
              <label>Current Situation</label>
              <select name="leadSituation" className="form-control" value={formData.leadSituation} onChange={handleChange}>
                <option>First-time buyer</option><option>Upsizing</option><option>Downsizing</option>
                <option>Investor</option><option>Relocating</option><option>Just browsing</option>
              </select>
            </div>
            <div className="form-group">
              <label>Urgency Level</label>
              <select name="urgencyLevel" className="form-control" value={formData.urgencyLevel} onChange={handleChange}>
                <option>Hot - ready now</option><option>Warm - within 3 months</option><option>Cold - just exploring</option>
              </select>
            </div>
            <div className="form-group"><label>Personal Details Mentioned</label><textarea name="personalDetails" className="form-control" value={formData.personalDetails} onChange={handleChange} placeholder="e.g. Has two kids..." /></div>
          </div>

          <div className="form-section">
            <h3>ABOUT THE AGENT</h3>
            <div className="form-group"><label>Your Name *</label><input type="text" name="agentName" className="form-control" value={formData.agentName} onChange={handleChange} placeholder="e.g. John Doe" /></div>
            <div className="form-group"><label>Agency Name *</label><input type="text" name="agencyName" className="form-control" value={formData.agencyName} onChange={handleChange} placeholder="e.g. Keller Williams" /></div>
            <div className="form-group"><label>Phone Number</label><input type="text" name="agentPhone" className="form-control" value={formData.agentPhone} onChange={handleChange} placeholder="e.g. (555) 123-4567" /></div>
            <div className="form-group">
              <label>Tone / Style</label>
              <select name="agentTone" className="form-control" value={formData.agentTone} onChange={handleChange}>
                <option>Professional & formal</option><option>Friendly & casual</option>
                <option>Warm & personal</option><option>Direct & confident</option>
              </select>
            </div>
          </div>
        </div>

        <div className="form-footer">
          <button className="btn-primary" onClick={generateEmails} disabled={loading}>
            {loading ? "Generating..." : <><Sparkles size={20} /> Generate Engaging Emails</>}
          </button>
        </div>
      </div>

      {/* Column 2: Generator Results / Empty Preview */}
      <div className="results-panel">
        <div className="results-content page-enter">
          {loading ? (
            <div style={{ padding: '0 2rem' }}>
              <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>Crafting the perfect follow-ups...</h2>
              <div className="skeleton-card">
                 <div className="skeleton-title" />
                 <div className="skeleton-line" />
                 <div className="skeleton-line" style={{ width: '80%' }} />
              </div>
              <div className="skeleton-card">
                 <div className="skeleton-line" style={{ height: '24px', width: '35%', marginBottom: '1.5rem' }} />
                 <div className="skeleton-line" style={{ width: '95%' }} />
              </div>
            </div>
          ) : results ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', flex: 1 }}>
              <div className="lead-intelligence-card animate-on-scroll">
                <div className="lead-score-container">
                  <div className="score-circle">
                    <svg viewBox="0 0 36 36" className="circular-chart gold">
                      <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      <path className="circle" style={{ strokeDasharray: `${leadScore}, 100` }} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                      <text x="18" y="20.35" className="percentage">{leadScore}</text>
                    </svg>
                  </div>
                  <div className="score-label">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <ShieldCheck size={18} color="var(--color-accent)" />
                      <span className="badge" style={{ backgroundColor: leadScore >= 80 ? 'var(--color-error)' : leadScore >= 50 ? '#f97316' : '#3b82f6' }}>
                        {leadScore >= 80 ? 'Hot Lead' : leadScore >= 50 ? 'Warm Lead' : 'Cold Prospect'}
                      </span>
                    </div>
                    <h3>AI Lead Intelligence</h3>
                    <p>Based on urgency, source, and situation.</p>
                  </div>
                </div>
                <div className="intelligence-advice">
                  {formData.intelligence && formData.intelligence.map((point, i) => (
                    <div key={i} className="advice-item">
                      <ChevronRight size={14} color="var(--color-accent)" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2>Generated sequence</h2>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                   <button className="btn-secondary-sm" onClick={saveLead}><Save size={16} /> Save</button>
                   <button className="btn-secondary-sm" onClick={exportPDF}><Download size={16} /> PDF</button>
                   <button className="btn-secondary-sm" onClick={generateEmails}><RefreshCw size={14} /></button>
                </div>
              </div>
              
              <div className="tabs-container">
                {results.map((email, idx) => (
                  <button key={idx} className={`tab-btn ${activeTab === idx ? 'active' : ''}`} onClick={() => setActiveTab(idx)}>
                    {email.type}
                  </button>
                ))}
              </div>

              <div className="email-card stagger-item">
                <div className="email-header">
                  <div className="email-title">
                    {activeTab === 0 && <Clock size={16} />}
                    {activeTab === 1 && <CalendarClock size={16} />}
                    {activeTab === 2 && <Star size={16} />}
                    {results[activeTab].type}
                  </div>
                  <div className="email-actions">
                    <span className="email-stats">{getWordCount(results[activeTab].body)} words</span>
                    <button className="btn-secondary-sm" onClick={() => setIsPreviewOpen(true)}>
                      <Eye size={16} /> Preview
                    </button>
                    <button className="btn-secondary-sm" onClick={() => copyToClipboard(results[activeTab].body, activeTab)}>
                      {copiedIndex === activeTab ? <><CheckCircle2 size={16} color="green" /> Copied!</> : <><Copy size={16} /> Copy</>}
                    </button>
                  </div>
                </div>
                <div className="email-body" key={activeTab}>
                  <div className="email-subject"><span className="email-subject-label">Subject</span> {results[activeTab].subject}</div>
                  <div className="email-content">{results[activeTab].body}</div>
                </div>
              </div>

              {/* SMS Section */}
              {smsResults && (
                <div className="sms-section-container stagger-item">
                  <div className="section-header-compact">
                    <Smartphone size={20} color="var(--color-accent)" />
                    <h3>Accompanying SMS Sequence</h3>
                  </div>
                  <div className="sms-grid">
                    {smsResults.map((sms, i) => (
                      <div key={i} className="sms-card">
                        <div className="sms-header">
                          <span className="sms-type">{sms.type}</span>
                          <span className="sms-length">{sms.body.length}/160</span>
                        </div>
                        <div className="sms-bubble">{sms.body}</div>
                        <button className="btn-secondary-xs" onClick={() => copyToClipboard(sms.body, `sms-${i}`)}>
                          {copiedIndex === `sms-${i}` ? 'Copied!' : <><Copy size={12}/> Copy SMS</>}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Follow-up Timeline */}
              <div className="timeline-section-container stagger-item">
                <div className="section-header-compact">
                   <Calendar size={20} color="var(--color-accent)" />
                   <h3>Follow-up Timeline</h3>
                   <button className="btn-outline-xs" style={{ marginLeft: 'auto' }} onClick={generateICS}>Add to Calendar</button>
                </div>
                <div className="timeline-visual">
                   <div className="timeline-line" />
                   {[0,3,7].map((day, i) => (
                     <div key={i} className="timeline-point" style={{ left: `${(i/2) * 100}%` }}>
                        <div className="point-dot" style={{ background: i === 0 ? 'var(--color-error)' : i === 1 ? '#f97316' : '#3b82f6' }} />
                        <div className="point-info">
                           <span className="point-day">{day === 0 ? 'Today' : `Day ${day}`}</span>
                           <span className="point-time">{day === 0 ? 'Immediate' : '10:00 AM'}</span>
                           <p className="point-desc">{results[i].subject.substring(0, 20)}...</p>
                        </div>
                     </div>
                   ))}
                </div>
              </div>

              {/* Preview Modal */}
              {isPreviewOpen && (
                <div className="modal-overlay" onClick={() => setIsPreviewOpen(false)}>
                  <div className="modal-content email-preview-modal slide-up" onClick={e => e.stopPropagation()}>
                    <div className="preview-chrome">
                       <div className="chrome-dots">
                          <div className="dot red" /> <div className="dot yellow" /> <div className="dot green" />
                       </div>
                       <div className="preview-address-bar">inbox / {results[activeTab].type}</div>
                       <button className="modal-close-icon" onClick={() => setIsPreviewOpen(false)}><X size={20}/></button>
                    </div>
                    <div className="preview-inbox-content">
                       <div className="inbox-header">
                          <div className="inbox-row"><strong>From:</strong> {formData.agentName} &lt;{formData.agentName.toLowerCase().replace(' ', '.')}@{formData.agencyName.toLowerCase().replace(' ', '')}.com&gt;</div>
                          <div className="inbox-row"><strong>To:</strong> {formData.leadName} &lt;{formData.leadName.toLowerCase()}@client.com&gt;</div>
                          <div className="inbox-row"><strong>Subject:</strong> {results[activeTab].subject}</div>
                       </div>
                       <div className="inbox-body-scrollable">
                          {results[activeTab].body}
                       </div>
                       <div className="inbox-footer">
                          <button className="btn-primary-sm" onClick={() => { copyToClipboard(results[activeTab].body, 'preview'); setIsPreviewOpen(false); }}>Copy & Close</button>
                       </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
             <div className="empty-state">
              <div className="watermark"><Target size={400} /></div>
              <MessageSquare size={80} className="empty-icon-animated" />
              <h2>Ready when you are</h2>
              <p>Setup the details on the left and hit generate to create your closing sequence.</p>
              
              <div className="quick-start-grid stagger-item" style={{ animationDelay: '200ms' }}>
                <div className="quick-start-item" style={{ borderLeft: '3px solid var(--color-accent)' }}>
                  <h4 style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem', color: 'var(--color-primary)' }}>
                    <Copy size={16} /> Use a Template
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Browse proven frameworks in the Library to jumpstart your drafts.</p>
                </div>
                <div className="quick-start-item" style={{ borderLeft: '3px solid var(--color-accent)' }}>
                  <h4 style={{ marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1rem', color: 'var(--color-primary)' }}>
                    <History size={16} /> Multi-Channel
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Generate 3 variations spanning 1 week to maintain momentum.</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Column 3: Insights & Side Content (Added Stuff) */}
      <aside className="insights-sidebar">
        <div className="insight-card">
          <h3 style={{ fontSize: '0.8rem', color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1.25rem', fontFamily: 'var(--font-body)', fontWeight: 700 }}>
            QUICK STRATEGY
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ background: 'rgba(201, 168, 76, 0.1)', minWidth: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)' }}>
                <Clock size={18} />
              </div>
              <div>
                <p style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.25rem' }}>Speed to Lead</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Meting out-performance is 3x higher if followed up in 2 hrs.</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ background: 'rgba(201, 168, 76, 0.1)', minWidth: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-accent)' }}>
                <Sparkles size={18} />
              </div>
              <div>
                <p style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.25rem' }}>AI Precision</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>The more personal details you add, the higher the conversion.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="insight-card" style={{ background: 'var(--color-primary)', border: 'none' }}>
           <h3 style={{ fontSize: '0.8rem', color: 'var(--color-accent)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1rem', fontFamily: 'var(--font-body)', fontWeight: 700 }}>
            DRAFT STATUS
          </h3>
          <div style={{ color: 'var(--color-bg)' }}>
            <p style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.5rem' }}>{loading ? 'Processing...' : results ? 'Ready to Send' : 'Awaiting Input'}</p>
            <div style={{ height: '6px', background: 'rgba(255,255,255,0.2)', borderRadius: '99px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: loading ? '60%' : results ? '100%' : '10%', background: 'var(--color-accent)', transition: 'width 0.5s ease' }} />
            </div>
          </div>
        </div>
        
        <div style={{ padding: '0 1rem' }}>
          <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', lineHeight: '1.5' }}>
            Need help? Check out our <a href="/tips" style={{ color: 'var(--color-accent)', textDecoration: 'none', fontWeight: 600 }}>Mastery Tips</a> for closing sequences.
          </p>
        </div>
      </aside>
    </main>
  );
}
