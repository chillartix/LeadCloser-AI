import React from 'react';
import { useNavigate } from 'react-router-dom';
import { jsPDF } from 'jspdf';
import { 
  History, 
  Trash2, 
  MailOpen, 
  Clock, 
  AlertCircle, 
  Users, 
  FileText, 
  Download,
  CheckCircle2,
  Phone,
  Building2,
  MapPin
} from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function Dashboard() {
  const [history, setHistory] = useLocalStorage('email-history', []);
  const [demoRequests, setDemoRequests] = useLocalStorage('demo-requests', []);
  const [savedLeads, setSavedLeads] = useLocalStorage('saved-leads', []);
  const navigate = useNavigate();

  const clearHistory = () => {
    if (window.confirm("Are you sure you want to clear your generation history?")) {
      setHistory([]);
    }
  };

  const exportAllLeads = () => {
    const doc = new jsPDF();
    doc.setFontSize(22);
    doc.text("LeadCloser AI - Master Lead Export", 20, 20);
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 20, 30);

    let yPos = 50;
    savedLeads.forEach((lead, i) => {
      doc.setFontSize(14);
      doc.text(`${i + 1}. Lead: ${lead.leadName} (${lead.propertyInterest})`, 20, yPos);
      doc.setFontSize(11);
      yPos += 10;
      doc.text(`Score: ${lead.leadScore}/100 | Date: ${lead.dateSaved}`, 20, yPos);
      yPos += 15;
      if (yPos > 260) { doc.addPage(); yPos = 20; }
    });

    doc.save("Master_Lead_Export.pdf");
  };

  const openHistoryItem = (item) => {
    navigate('/app', { 
      state: { 
        results: item.emails,
        formData: {
          leadName: item.leadName,
          urgencyLevel: item.urgencyLevel,
          meetingSource: 'Open House',
          propertyInterest: '',
          leadSituation: 'First-time buyer',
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
      {/* EARLY ACCESS REQUESTS (Top Priority) */}
      <div className="panel" style={{ marginBottom: '4rem' }}>
        <div className="panel-header" style={{ borderBottom: 'none' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Users size={26} className="logo-icon" />
              <div>
                 <h2>Early Access Requests</h2>
                 <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Agents waiting for personal onboarding.</p>
              </div>
           </div>
        </div>
        
        {demoRequests.length > 0 ? (
          <div className="table-responsive" style={{ padding: '0 2rem 2rem' }}>
            <table className="demo-table">
              <thead>
                <tr>
                  <th>Agent</th>
                  <th>Agency / City</th>
                  <th>Contact</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {demoRequests.map((req) => (
                  <tr key={req.id}>
                    <td><strong>{req.firstName} {req.lastName}</strong></td>
                    <td><div style={{ display:'flex', flexDirection:'column'}}><span style={{fontSize:'0.9rem'}}><Building2 size={12}/> {req.agency}</span><span style={{fontSize:'0.8rem', color:'var(--color-text-muted)'}}><MapPin size={10}/> {req.city}</span></div></td>
                    <td><div style={{ display:'flex', flexDirection:'column'}}><span style={{fontSize:'0.9rem'}}><Phone size={12}/> {req.phone}</span><span style={{fontSize:'0.8rem'}}>{req.email}</span></div></td>
                    <td><span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)'}}>{req.date.split(',')[0]}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
            No demo requests yet. Apply marketing to the Landing Page to start onboarding!
          </div>
        )}
      </div>

      {/* SAVED LEADS */}
      <div className="panel" style={{ marginBottom: '4rem' }}>
        <div className="panel-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: 'none' }}>
           <div>
              <h2><FileText size={26} className="logo-icon" /> Saved Lead Intelligence</h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Consolidated reports for your most promising leads.</p>
           </div>
           {savedLeads.length > 0 && (
             <button className="btn-secondary" onClick={exportAllLeads}>
               <Download size={16} /> Export All Master PDF
             </button>
           )}
        </div>

        {savedLeads.length > 0 ? (
          <div className="dashboard-grid" style={{ padding: '0 2rem 2rem' }}>
             {savedLeads.map((lead) => (
               <div key={lead.id} className="history-card">
                  <div className="history-header">
                    <span className="badge" style={{ backgroundColor: lead.leadScore >= 80 ? 'var(--color-error)' : '#f97316' }}>Score: {lead.leadScore}</span>
                    <span className="history-date">{lead.dateSaved.split(',')[0]}</span>
                  </div>
                  <h3>{lead.leadName}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>Interest: {lead.propertyInterest}</p>
                  <button className="btn-outline-xs" onClick={() => navigate('/app', { state: { results: lead.results, formData: lead } })}>View Full Results</button>
               </div>
             ))}
          </div>
        ) : (
          <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
            No saved leads yet. Save a lead in the Generator to see it here.
          </div>
        )}
      </div>

      {/* RECENT GENERATIONS */}
      <div className="panel" style={{ marginBottom: '3rem' }}>
        <div className="panel-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: 'none' }}>
          <h2><History size={26} className="logo-icon" /> Generation History</h2>
          {history.length > 0 && (
            <button className="btn-secondary" onClick={clearHistory} style={{ color: 'var(--color-error)' }}>
              <Trash2 size={16} /> Clear History
            </button>
          )}
        </div>
      </div>

      {history.length > 0 ? (
        <div className="dashboard-grid">
          {history.map((item) => (
            <div key={item.id} className="history-card stagger-item" onClick={() => openHistoryItem(item)} style={{ borderTop: '4px solid var(--color-accent)' }}>
              <div className="history-header">
                <span className="badge" style={{ backgroundColor: item.urgencyLevel.includes('Hot') ? 'var(--color-error)' : item.urgencyLevel.includes('Warm') ? 'var(--color-accent)' : 'var(--color-border)' }}>
                  {item.urgencyLevel.split(' - ')[0]}
                </span>
                <span className="history-date"><Clock size={12} style={{display:'inline', marginRight:'0.25rem'}}/> {item.date}</span>
              </div>
              <h3 style={{ margin: '1rem 0', display: 'flex', alignItems: 'center', gap: '0.75rem', fontFamily: 'var(--font-body)', fontSize: '1.25rem', color: 'var(--color-text-main)' }}>
                <MailOpen size={20} className="logo-icon" /> Lead: {item.leadName}
              </h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', margin: 0 }}>
                {item.emails.length} Follow-up variations generated
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state panel" style={{ maxWidth: '600px', margin: '4rem auto', padding: '4rem' }}>
          <AlertCircle size={64} className="empty-icon-animated" />
          <h2>No History Found</h2>
          <p>You haven't generated any emails yet. Head to the generator to create your first follow-up sequence!</p>
          <button className="btn-primary" style={{ marginTop: '2rem', width: 'auto', padding: '1rem 2.5rem' }} onClick={() => navigate('/app')}>
            Go to Generator
          </button>
        </div>
      )}
    </div>
  );
}
