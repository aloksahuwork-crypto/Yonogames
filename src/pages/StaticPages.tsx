import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AboutUs: React.FC = () => {
  const { pageContent, navigateTo } = useApp();
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-8 animate-fade-in">
      <div className="text-center space-y-2"><h1 className="font-space font-extrabold text-3xl sm:text-4xl" style={{ color: '#e0ffe8' }}>About LeoAiZone</h1><p className="text-sm font-bold uppercase tracking-wider" style={{ color: '#4a7a62' }}>Premium Gaming Discovery Platform</p></div>
      <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden" style={{ boxShadow: '0 4px 30px rgba(0,0,0,0.3)' }}>
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full blur-3xl pointer-events-none" style={{ backgroundColor: 'rgba(0,216,74,0.04)' }} />
        <div className="text-sm leading-relaxed space-y-4 relative z-10" style={{ color: '#8fb8a3' }}>{pageContent.aboutUs.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}</div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
        {[{ val: '100%', color: '#00d84a', label: 'Trusted Apps' }, { val: '24h', color: '#ffd700', label: 'Fast Withdrawals' }, { val: '5000+', color: '#00a86b', label: 'Daily Downloads' }].map((item, i) => (
          <div key={i} className="glass-panel rounded-2xl p-6"><h3 className="font-space font-bold text-2xl" style={{ color: item.color }}>{item.val}</h3><p className="text-xs mt-1" style={{ color: '#4a7a62' }}>{item.label}</p></div>
        ))}
      </div>
      <div className="text-center pt-4"><button onClick={() => navigateTo('home')} className="btn-gaming inline-flex items-center gap-1.5 text-xs"><span>Explore Games</span><ArrowRight className="h-4 w-4" /></button></div>
    </div>
  );
};

export const ContactUs: React.FC = () => {
  const { siteSettings } = useApp();
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [message, setMessage] = useState(''); const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };
  const inpCls = "w-full px-3 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-1";
  const inpStyle = { backgroundColor: 'rgba(0,59,47,0.3)', border: '1px solid rgba(0,216,74,0.1)', color: '#e0ffe8' };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 space-y-12 animate-fade-in">
      <div className="text-center space-y-2"><h1 className="font-space font-extrabold text-3xl sm:text-4xl" style={{ color: '#e0ffe8' }}>Contact Us</h1><p className="text-sm font-bold uppercase tracking-wider" style={{ color: '#4a7a62' }}>Get in touch</p></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-4">
          <div className="glass-panel rounded-2xl p-5 space-y-3">
            <h3 className="font-bold text-sm" style={{ color: '#b8e6c8' }}>Email</h3>
            <a href={`mailto:${siteSettings.contactEmail}`} className="flex items-center gap-2 text-xs font-bold" style={{ color: '#00d84a' }}><Mail className="h-4 w-4" /><span>{siteSettings.contactEmail}</span></a>
          </div>
          <div className="glass-panel rounded-2xl p-5 space-y-3">
            <h3 className="font-bold text-sm" style={{ color: '#b8e6c8' }}>Telegram</h3>
            <a href={siteSettings.telegramLink} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs font-bold" style={{ color: '#0088ff' }}><Send className="h-4 w-4" /><span>Join Telegram</span></a>
          </div>
        </div>
        <div className="md:col-span-2 p-6 sm:p-8 rounded-3xl glass-panel">
          {submitted ? (
            <div className="text-center py-12 space-y-4"><CheckCircle2 className="h-12 w-12 mx-auto" style={{ color: '#00d84a' }} /><h3 className="font-space font-bold text-lg" style={{ color: '#e0ffe8' }}>Message Sent!</h3><p className="text-xs max-w-sm mx-auto" style={{ color: '#6b9c82' }}>We'll respond within 24 hours.</p><button onClick={() => setSubmitted(false)} className="text-xs underline" style={{ color: '#00d84a' }}>Send another</button></div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5"><label className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#4a7a62' }}>Name</label><input type="text" required value={name} onChange={(e) => setName(e.target.value)} className={inpCls} style={inpStyle} /></div>
                <div className="space-y-1.5"><label className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#4a7a62' }}>Email</label><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inpCls} style={inpStyle} /></div>
              </div>
              <div className="space-y-1.5"><label className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#4a7a62' }}>Message</label><textarea rows={5} required value={message} onChange={(e) => setMessage(e.target.value)} className={inpCls} style={inpStyle} /></div>
              <button type="submit" className="btn-gaming w-full text-xs">Send Message</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export const PrivacyPolicy: React.FC = () => { const { pageContent } = useApp(); return <div className="max-w-4xl mx-auto px-4 py-12 space-y-6 animate-fade-in"><h1 className="font-space font-extrabold text-2xl sm:text-3xl pb-3 border-b" style={{ color: '#e0ffe8', borderColor: 'rgba(0,216,74,0.08)' }}>Privacy Policy</h1><div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4 text-sm leading-relaxed" style={{ color: '#8fb8a3' }}>{pageContent.privacyPolicy.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}</div></div>; };
export const Disclaimer: React.FC = () => { const { pageContent } = useApp(); return <div className="max-w-4xl mx-auto px-4 py-12 space-y-6 animate-fade-in"><h1 className="font-space font-extrabold text-2xl sm:text-3xl pb-3 border-b" style={{ color: '#e0ffe8', borderColor: 'rgba(0,216,74,0.08)' }}>Disclaimer</h1><div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4 text-sm leading-relaxed" style={{ color: '#8fb8a3' }}>{pageContent.disclaimer.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}</div></div>; };
export const TermsAndConditions: React.FC = () => { const { pageContent } = useApp(); return <div className="max-w-4xl mx-auto px-4 py-12 space-y-6 animate-fade-in"><h1 className="font-space font-extrabold text-2xl sm:text-3xl pb-3 border-b" style={{ color: '#e0ffe8', borderColor: 'rgba(0,216,74,0.08)' }}>Terms & Conditions</h1><div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-4 text-sm leading-relaxed" style={{ color: '#8fb8a3' }}>{pageContent.termsAndConditions.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}</div></div>; };

export const FAQ: React.FC = () => {
  const { pageContent } = useApp();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  return (
    <div className="max-w-3xl mx-auto px-4 py-12 space-y-8 animate-fade-in">
      <div className="text-center space-y-2"><h1 className="font-space font-extrabold text-3xl sm:text-4xl" style={{ color: '#e0ffe8' }}>FAQ</h1><p className="text-sm font-bold uppercase tracking-wider" style={{ color: '#4a7a62' }}>Common Questions</p></div>
      <div className="space-y-3">
        {pageContent.faqList.map((item, idx) => {
          const isOpen = activeIndex === idx;
          return (
            <div key={idx} className="glass-panel rounded-2xl overflow-hidden">
              <button onClick={() => setActiveIndex(isOpen ? null : idx)} className="w-full flex items-center justify-between p-5 text-left text-sm font-bold focus:outline-none transition-colors" style={{ color: '#b8e6c8' }}>
                <span>{item.question}</span>{isOpen ? <ChevronUp className="h-4 w-4" style={{ color: '#00d84a' }} /> : <ChevronDown className="h-4 w-4" style={{ color: '#6b9c82' }} />}
              </button>
              {isOpen && <div className="px-5 pb-5 pt-1 text-xs leading-relaxed border-t" style={{ color: '#6b9c82', borderColor: 'rgba(0,216,74,0.06)' }}>{item.answer}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
};
