import React from 'react';
import { Mail, Phone, User, HeartPulse, Hospital, ShieldCheck } from 'lucide-react';

const AboutUs = () => {
  return (
    <div className="flex-col gap-xl" style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
      <div className="text-center" style={{ marginBottom: '24px' }}>
        <div style={{ display: 'inline-block', padding: '16px', background: 'var(--color-primary-light)', color: 'var(--color-primary-dark)', borderRadius: '50%', marginBottom: '16px' }}>
          <Hospital size={48} />
        </div>
        <h1 className="text-gradient" style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '16px' }}>About MedCore System</h1>
        <p className="text-muted text-lg">A premium, full-scale Hospital Management solution designed to streamline patient care, doctor scheduling, and administrative analytics.</p>
      </div>

      <div className="glass-panel hover-lift" style={{ padding: '40px', textAlign: 'center' }}>
        <h2 className="text-xl font-bold" style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <ShieldCheck color="var(--color-primary)" /> Meet the Creator
        </h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '2rem', fontWeight: 'bold' }}>
            AR
          </div>
          <div>
            <h3 className="text-xl font-bold" style={{ fontSize: '1.75rem' }}>Aman Rajput</h3>
            <span className="badge badge-primary" style={{ marginTop: '8px', display: 'inline-block' }}>Lead Developer & Architect</span>
          </div>

          <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', justifyContent: 'center', marginTop: '16px' }}>
            <div className="flex items-center gap-sm" style={{ padding: '12px 24px', background: 'var(--bg-surface)', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)' }}>
              <Mail color="var(--color-primary)" size={20} />
              <a href="mailto:aman2207753@gmail.com" className="font-medium hover:text-primary transition-colors">aman2207753@gmail.com</a>
            </div>
            
            <div className="flex items-center gap-sm" style={{ padding: '12px 24px', background: 'var(--bg-surface)', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)' }}>
              <Phone color="var(--color-primary)" size={20} />
              <a href="tel:9411867760" className="font-medium hover:text-primary transition-colors">9411867760</a>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-lg" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
        <div className="glass-panel" style={{ padding: '24px' }}>
          <HeartPulse size={32} color="var(--color-primary)" style={{ marginBottom: '16px' }} />
          <h3 className="font-bold text-lg mb-2">Our Mission</h3>
          <p className="text-muted">To democratize access to exceptional healthcare management tools, empowering doctors and providing patients with seamless care.</p>
        </div>
        <div className="glass-panel" style={{ padding: '24px' }}>
          <User size={32} color="var(--color-primary)" style={{ marginBottom: '16px' }} />
          <h3 className="font-bold text-lg mb-2">Patient-First Design</h3>
          <p className="text-muted">Built from the ground up to ensure patient data is securely managed while maximizing the user experience through modern interfaces.</p>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
