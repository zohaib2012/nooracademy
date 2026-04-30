import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-icon">
                <span>ن</span>
              </div>
              <div>
                <p className="footer-logo-name">Noor-ul-Quran</p>
                <p className="footer-logo-sub">Online Academy</p>
              </div>
            </div>
            <p className="footer-desc">
              Providing high-quality online Quran education for kids, adults, and all ages with
              qualified male and female tutors.
            </p>
            <p className="footer-arabic">نُورٌ عَلَى نُورٍ</p>
            <p className="footer-arabic-trans">Light upon Light</p>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Courses */}
          <div className="footer-col">
            <h4>Our Courses</h4>
            <ul>
              <li><Link to="/courses">Nazra Quran</Link></li>
              <li><Link to="/courses">Hifz-ul-Quran</Link></li>
              <li><Link to="/courses">Tajweed Course</Link></li>
              <li><Link to="/courses">Islamic Studies</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul className="footer-contact-list">
              <li>
                <span className="footer-icon">📱</span>
                <a href="https://wa.me/923000000000" target="_blank" rel="noopener noreferrer">
                  +92-300-0000000
                </a>
              </li>
              <li>
                <span className="footer-icon">✉️</span>
                <a href="mailto:info@noorulquranacademy.com">
                  info@noorulquranacademy.com
                </a>
              </li>
              <li>
                <span className="footer-icon">🌐</span>
                <span>www.noorulquranacademy.com</span>
              </li>
            </ul>
            <div className="footer-platforms">
              <span title="WhatsApp">📱 WhatsApp</span>
              <span title="Zoom">🖥️ Zoom</span>
              <span title="Teams">💻 Teams</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} Noor-ul-Quran Online Academy. All rights reserved.</p>
          <p>Made with ❤️ for the love of the Holy Quran</p>
        </div>
      </div>
    </footer>
  );
}
