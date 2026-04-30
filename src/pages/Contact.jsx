import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', course: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="container">
          <h1>Contact <span>Us</span></h1>
          <p>Get in touch to start your free trial or ask any questions</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-section">
        <div className="container contact-grid">

          {/* Info Cards */}
          <div className="contact-info">
            <h2>Get In Touch</h2>
            <p className="info-desc">
              We'd love to hear from you. Reach out via WhatsApp, email, or fill out the form
              and we'll get back to you within 24 hours.
            </p>

            <div className="info-cards">
              <a
                href="https://wa.me/923000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="info-card whatsapp"
              >
                <span className="info-card-icon">📱</span>
                <div>
                  <strong>WhatsApp</strong>
                  <span>+92-300-0000000</span>
                  <em>Click to chat directly</em>
                </div>
              </a>

              <a href="mailto:info@noorulquranacademy.com" className="info-card email">
                <span className="info-card-icon">✉️</span>
                <div>
                  <strong>Email</strong>
                  <span>info@noorulquranacademy.com</span>
                  <em>We reply within 24 hours</em>
                </div>
              </a>

              <div className="info-card website">
                <span className="info-card-icon">🌐</span>
                <div>
                  <strong>Website</strong>
                  <span>www.noorulquranacademy.com</span>
                  <em>Open 7 days a week</em>
                </div>
              </div>
            </div>

            {/* Trial Info */}
            <div className="trial-info-box">
              <h3>🎁 2 Days FREE Trial</h3>
              <p>Try our classes before enrolling — completely free, no payment required.</p>
              <ul>
                <li>✓ Choose your preferred tutor gender</li>
                <li>✓ Select your convenient time</li>
                <li>✓ Classes via WhatsApp, Zoom or Teams</li>
              </ul>
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap">
            {submitted ? (
              <div className="form-success">
                <div className="success-icon">✅</div>
                <h3>JazakAllah Khair!</h3>
                <p>
                  Your message has been received. We will contact you within 24 hours
                  to confirm your free trial class.
                </p>
                <button className="btn-primary" onClick={() => setSubmitted(false)}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <h2>Book Free Trial</h2>
                <p className="form-sub">Fill in your details and we'll set up your free class</p>

                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="phone">WhatsApp Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="+92-300-0000000"
                      value={form.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="course">Select Course *</label>
                  <select
                    id="course"
                    name="course"
                    value={form.course}
                    onChange={handleChange}
                    required
                  >
                    <option value="">-- Choose a course --</option>
                    <option value="nazra">Nazra Quran (Basic Reading)</option>
                    <option value="hifz">Hifz-ul-Quran (Memorization)</option>
                    <option value="tajweed">Tajweed Course</option>
                    <option value="islamic">Islamic Studies</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message / Questions</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your learning goals, student's age, preferred timings..."
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn-primary submit-btn">
                  Book My Free Trial 🎁
                </button>

                <p className="form-note">
                  * We respect your privacy. Your information will never be shared.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="contact-platforms">
        <div className="container">
          <h2 className="section-title">Available On <span>All Platforms</span></h2>
          <div className="section-divider" />
          <div className="platform-row">
            <div className="plat-item">📱 <span>WhatsApp</span></div>
            <div className="plat-item">🖥️ <span>Zoom</span></div>
            <div className="plat-item">💻 <span>Microsoft Teams</span></div>
          </div>
        </div>
      </section>
    </main>
  );
}
