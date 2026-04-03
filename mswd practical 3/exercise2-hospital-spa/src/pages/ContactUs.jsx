import { useState } from 'react';

const ContactUs = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', dept: '', message: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div>
      <div className="page-hero">
        <div className="hero-badge">📞 Get in Touch</div>
        <h1 className="page-title">Contact <span className="gradient-text">Us</span></h1>
        <p className="page-subtitle">
          We're here to help. Reach out for appointments, information, or any assistance.
        </p>
      </div>

      <div className="contact-grid">
        {/* Form */}
        <div>
          <div className="section-header">
            <div className="section-title">Send a Message</div>
            <div className="section-sub">We typically respond within 2 working hours</div>
          </div>

          {submitted && (
            <div style={{
              background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)',
              borderRadius: '12px', padding: '1rem 1.25rem', marginBottom: '1.5rem',
              display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#10b981',
            }}>
              ✅ Message sent successfully! We'll be in touch soon.
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input className="form-input" name="name" placeholder="Dr. Patient Name"
                value={form.name} onChange={handleChange} required />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input className="form-input" type="email" name="email" placeholder="you@email.com"
                  value={form.email} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <input className="form-input" type="tel" name="phone" placeholder="+1 (555) 000-0000"
                  value={form.phone} onChange={handleChange} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Department</label>
              <select className="form-select" name="dept" value={form.dept} onChange={handleChange}>
                <option value="">Select Department</option>
                <option>General Inquiry</option>
                <option>Ophthalmology</option>
                <option>Orthopedic</option>
                <option>Neurology</option>
                <option>Cardiology</option>
                <option>Pediatrics</option>
                <option>Emergency</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Message</label>
              <textarea className="form-textarea" name="message" placeholder="How can we help you?"
                value={form.message} onChange={handleChange} required />
            </div>
            <button type="submit" className="submit-btn">
              📨 Send Message
            </button>
          </form>
        </div>

        {/* Info */}
        <div>
          <div className="section-header">
            <div className="section-title">Hospital Information</div>
            <div className="section-sub">Multiple ways to reach us</div>
          </div>

          {[
            { icon: '📍', label: 'Address', value: '123 Healthcare Blvd, Medical City, MC 45678', grad: 'g-blue' },
            { icon: '📞', label: 'Main Phone', value: '+1 (800) MEDICARE · Available 24/7', grad: 'g-teal' },
            { icon: '🚨', label: 'Emergency', value: '+1 (911) — Emergency Line', grad: 'g-rose' },
            { icon: '📧', label: 'Email', value: 'info@medicare.hospital', grad: 'g-green' },
            { icon: '🕐', label: 'OPD Hours', value: 'Mon–Sat: 8:00 AM – 8:00 PM', grad: 'g-indigo' },
            { icon: '🏥', label: 'Emergency Dept.', value: 'Open 24 hours, 7 days a week', grad: 'g-amber' },
          ].map((info) => (
            <div key={info.label} className="contact-info-card">
              <div className={`contact-info-icon ${info.grad}`}>{info.icon}</div>
              <div>
                <div className="contact-info-label">{info.label}</div>
                <div className="contact-info-value">{info.value}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
