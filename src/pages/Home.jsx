import { Link } from 'react-router-dom';
import './Home.css';

const courses = [
  {
    icon: 'ب',
    color: '#1b6b3a',
    title: 'Nazra Quran',
    subtitle: 'Basic Quran Reading',
    desc: 'Learn to read the Holy Quran with correct pronunciation. Ideal for complete beginners — kids and adults.',
    points: ['Correct letter recognition', 'Harakat & vowel marks', 'Fluent Quran reading'],
  },
  {
    icon: '📖',
    color: '#0a3d1f',
    title: 'Hifz-ul-Quran',
    subtitle: 'Quran Memorization',
    desc: 'Memorize the Holy Quran under the guidance of qualified Huffaz with structured daily revision.',
    points: ['Structured memorization plan', 'Daily revision & Sabaq', 'Tajweed while memorizing'],
  },
  {
    icon: 'ت',
    color: '#c9a227',
    title: 'Tajweed Course',
    subtitle: 'Correct Pronunciation',
    desc: 'Master the rules of Tajweed to recite the Quran beautifully and accurately as the Prophet ﷺ recited.',
    points: ['Makhaarij of letters', 'Rules of Tajweed', 'Beautiful recitation'],
  },
  {
    icon: '🕌',
    color: '#2e7d52',
    title: 'Islamic Studies',
    subtitle: 'Deen Knowledge',
    desc: 'Comprehensive Islamic education covering essential pillars of faith, worship, and daily Muslim life.',
    points: ['Duas & Sunnah', 'Hadith & Seerah', 'Aqeedah & Fiqh'],
  },
];

const whyUs = [
  { icon: '👥', title: 'One-to-One Live Classes', desc: 'Personal attention with dedicated teacher for each student.' },
  { icon: '⏰', title: 'Flexible Timing', desc: 'Classes at your preferred time, 7 days a week.' },
  { icon: '💰', title: 'Affordable Fees', desc: 'Quality education at budget-friendly rates for all families.' },
  { icon: '🎁', title: 'Free Trial Classes', desc: '2 days free trial — no commitment, no payment required.' },
  { icon: '📊', title: 'Weekly Progress Reports', desc: 'Parents receive regular updates on student performance.' },
  { icon: '🕌', title: 'Islamic Environment', desc: 'Safe, respectful, and encouraging Islamic learning atmosphere.' },
  { icon: '👩‍🏫', title: 'Male & Female Tutors', desc: 'Choose your preferred teacher gender for comfort.' },
  { icon: '📜', title: 'Certificate Provided', desc: 'Receive a certificate upon completion of each course.' },
];

const ageGroups = [
  { emoji: '👶', label: 'Kids', age: '4+ Years', desc: 'Fun & easy learning with special child-friendly methods.' },
  { emoji: '🧑', label: 'Teenagers', age: '13–18 Years', desc: 'Build strong foundation during crucial years.' },
  { emoji: '🧔', label: 'Adults', age: '18+ Years', desc: 'Learn at your own pace, any level welcome.' },
  { emoji: '👴', label: 'Elderly', age: 'All Ages', desc: "It's never too late to connect with the Quran." },
];

const countries = [
  { flag: '🇵🇰', name: 'Pakistan' },
  { flag: '🇬🇧', name: 'UK' },
  { flag: '🇺🇸', name: 'USA' },
  { flag: '🇨🇦', name: 'Canada' },
  { flag: '🇦🇪', name: 'UAE' },
  { flag: '🇸🇦', name: 'Saudi Arabia' },
  { flag: '🇦🇺', name: 'Australia' },
  { flag: '🌍', name: 'Worldwide' },
];

const platforms = [
  { icon: '📱', name: 'WhatsApp', desc: 'Simple & familiar' },
  { icon: '🖥️', name: 'Zoom', desc: 'HD video classes' },
  { icon: '💻', name: 'Microsoft Teams', desc: 'Professional setup' },
];

export default function Home() {
  return (
    <main className="home">
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-bg-pattern" aria-hidden="true" />
        <div className="container hero-content">
          <div className="hero-badge">🌟 Trusted by 500+ Students Worldwide</div>
          <h1 className="hero-title">
            <span className="hero-arabic">بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ</span>
            Learn Quran Online
            <br />
            <span className="hero-highlight">Anytime | Anywhere</span>
          </h1>
          <p className="hero-desc">
            Noor-ul-Quran Online Academy offers Nazra, Hifz, Tajweed &amp; Islamic Studies
            for all ages with qualified male &amp; female tutors.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn-primary hero-btn">
              Start Free Trial
            </Link>
            <Link to="/courses" className="btn-outline hero-btn">
              View Courses
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <strong>500+</strong>
              <span>Students</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <strong>50+</strong>
              <span>Tutors</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <strong>6+</strong>
              <span>Countries</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <strong>5★</strong>
              <span>Rating</span>
            </div>
          </div>
        </div>
        <div className="hero-scroll-indicator" aria-hidden="true">
          <span />
        </div>
      </section>

      {/* ── About Strip ── */}
      <section className="about-strip">
        <div className="container">
          <div className="strip-grid">
            <div className="strip-item">
              <span className="strip-icon">📖</span>
              <p>Learn Quran from your home with <strong>comfort and ease</strong></p>
            </div>
            <div className="strip-item">
              <span className="strip-icon">👩‍🏫</span>
              <p>Qualified <strong>Male &amp; Female</strong> tutors available</p>
            </div>
            <div className="strip-item">
              <span className="strip-icon">🎁</span>
              <p><strong>2 Days FREE</strong> trial — no commitment required</p>
            </div>
            <div className="strip-item">
              <span className="strip-icon">🌍</span>
              <p>Students from <strong>Pakistan, UK, USA, Canada &amp; more</strong></p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Courses ── */}
      <section className="courses-section">
        <div className="container">
          <h2 className="section-title">Our <span>Courses</span></h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            Comprehensive Quran and Islamic education tailored to every student's level and age
          </p>
          <div className="courses-grid">
            {courses.map((course) => (
              <div key={course.title} className="course-card">
                <div className="course-icon" style={{ background: course.color }}>
                  <span>{course.icon}</span>
                </div>
                <h3>{course.title}</h3>
                <p className="course-subtitle-text">{course.subtitle}</p>
                <p className="course-desc">{course.desc}</p>
                <ul className="course-points">
                  {course.points.map((p) => (
                    <li key={p}><span className="check">✓</span>{p}</li>
                  ))}
                </ul>
                <Link to="/courses" className="course-link">Learn More →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Free Trial Banner ── */}
      <section className="trial-banner">
        <div className="container trial-content">
          <div className="trial-badge">🎁 Limited Time Offer</div>
          <h2>2 Days FREE Trial Classes</h2>
          <p>Try our classes before joining — absolutely free! No credit card required.</p>
          <div className="trial-actions">
            <Link to="/contact" className="btn-gold">Book Your Free Trial</Link>
            <a
              href="https://wa.me/923000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              📱 WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="why-section">
        <div className="container">
          <h2 className="section-title">Why <span>Choose Us?</span></h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            We are committed to providing the best Quranic education experience
          </p>
          <div className="why-grid">
            {whyUs.map((item) => (
              <div key={item.title} className="why-card">
                <div className="why-icon">{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Tutors ── */}
      <section className="tutors-section">
        <div className="container">
          <div className="tutors-inner">
            <div className="tutors-text">
              <h2 className="section-title left-align">Our <span>Tutors</span></h2>
              <div className="section-divider left-align" />
              <p className="tutors-desc">
                Our team of experienced and qualified teachers are dedicated to providing
                the best learning experience for every student.
              </p>
              <ul className="tutors-list">
                <li><span className="check-green">✓</span> Qualified Male &amp; Female Teachers</li>
                <li><span className="check-green">✓</span> Hafiz-ul-Quran &amp; Tajweed Specialists</li>
                <li><span className="check-green">✓</span> Experienced with kids &amp; adults</li>
                <li><span className="check-green">✓</span> Background-checked &amp; verified</li>
                <li><span className="check-green">✓</span> Friendly, patient &amp; encouraging</li>
                <li><span className="check-green">✓</span> Special teaching methods for all levels</li>
              </ul>
              <Link to="/contact" className="btn-primary" style={{ marginTop: '24px', display: 'inline-block' }}>
                Meet Our Team
              </Link>
            </div>
            <div className="tutors-visual">
              <div className="tutors-card">
                <div className="tutor-avatar male">
                  <span>👨‍🏫</span>
                </div>
                <div className="tutor-info">
                  <strong>Male Tutors</strong>
                  <span>Available for male students &amp; families</span>
                </div>
              </div>
              <div className="tutors-card">
                <div className="tutor-avatar female">
                  <span>👩‍🏫</span>
                </div>
                <div className="tutor-info">
                  <strong>Female Tutors</strong>
                  <span>Available for female students &amp; kids</span>
                </div>
              </div>
              <div className="tutor-quote">
                <span className="quote-mark">"</span>
                <p>The best of you are those who learn the Quran and teach it.</p>
                <cite>— Prophet Muhammad ﷺ</cite>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Classes For All Ages ── */}
      <section className="ages-section">
        <div className="container">
          <h2 className="section-title">Classes <span>For All Ages</span></h2>
          <div className="section-divider" />
          <p className="section-subtitle">We teach students of every age group with methods tailored to their needs</p>
          <div className="ages-grid">
            {ageGroups.map((group) => (
              <div key={group.label} className="age-card">
                <div className="age-emoji">{group.emoji}</div>
                <h3>{group.label}</h3>
                <div className="age-badge">{group.age}</div>
                <p>{group.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── International Students ── */}
      <section className="international-section">
        <div className="container">
          <h2 className="section-title">International <span>Students</span></h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            We welcome students from all over the world. Class timings adjusted for your timezone.
          </p>
          <div className="countries-grid">
            {countries.map((c) => (
              <div key={c.name} className="country-card">
                <span className="country-flag">{c.flag}</span>
                <span className="country-name">{c.name}</span>
              </div>
            ))}
          </div>
          <p className="timezone-note">
            🕐 Class timings adjusted according to your country's timezone
          </p>
        </div>
      </section>

      {/* ── Online Platforms ── */}
      <section className="platforms-section">
        <div className="container">
          <h2 className="section-title">Online Class <span>Platforms</span></h2>
          <div className="section-divider" />
          <p className="section-subtitle">Classes available on the most popular and easy-to-use platforms</p>
          <div className="platforms-grid">
            {platforms.map((p) => (
              <div key={p.name} className="platform-card">
                <span className="platform-icon">{p.icon}</span>
                <h4>{p.name}</h4>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
          <p className="platforms-note">✨ Easy and flexible for all students worldwide</p>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="final-cta">
        <div className="container final-cta-content">
          <h2>Start Your Quranic Journey Today</h2>
          <p>
            Enroll now and begin learning the Holy Quran from the comfort of your home.
            Book your <strong>FREE 2-day trial</strong> and experience the difference.
          </p>
          <div className="final-cta-actions">
            <Link to="/contact" className="btn-gold">Enroll Now — It's Free</Link>
            <Link to="/courses" className="btn-outline">Explore Courses</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
