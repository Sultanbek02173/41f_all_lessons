import React, { useState } from 'react';
import './footer.css';
import footerLogo from '../../img/logoCorp.svg';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState({ name: '', email: '', text: '' });
  const [subscribed, setSubscribed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.name && message.email && message.text) {
      setSubmitted(true);
      setMessage({ name: '', email: '', text: '' });
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <footer id="contact" className="main-footer-section">
      <div className="footer-overlay-bg"></div>
      
      <div className="container footer-content-wrap">
        <div className="footer-top-grid">
          {/* Column 1: Info & Brand */}
          <div className="footer-col brand-col">
            <img src={footerLogo} alt="Konstruct Logo" className="footer-logo" />
            <p className="brand-desc">
              An award-winning construction management firm based in San Francisco, building sustainable futures since 2011.
            </p>
            <div className="contact-details">
              <p><strong>Address:</strong> 100 Pine Street, San Francisco, CA 94111</p>
              <p><strong>Phone:</strong> +1 (415) 555-0199</p>
              <p><strong>Email:</strong> info@konstruct.com</p>
            </div>
          </div>

          {/* Column 2: Newsletter */}
          <div className="footer-col newsletter-col">
            <h3>NEWSLETTER</h3>
            <p>Subscribe to our newsletter to receive the latest updates, industry news, and project showcases.</p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input 
                type="email" 
                placeholder="Your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit">SUBSCRIBE</button>
            </form>
            {subscribed && <p className="success-msg">Successfully subscribed!</p>}
          </div>

          {/* Column 3: Contact Form */}
          <div className="footer-col form-col">
            <h3>GET IN TOUCH</h3>
            <form onSubmit={handleSendMessage} className="contact-form">
              <div className="form-group-row">
                <input 
                  type="text" 
                  placeholder="Name" 
                  value={message.name}
                  onChange={(e) => setMessage({ ...message, name: e.target.value })}
                  required 
                />
                <input 
                  type="email" 
                  placeholder="Email" 
                  value={message.email}
                  onChange={(e) => setMessage({ ...message, email: e.target.value })}
                  required 
                />
              </div>
              <textarea 
                placeholder="Message" 
                rows="4"
                value={message.text}
                onChange={(e) => setMessage({ ...message, text: e.target.value })}
                required
              ></textarea>
              <button type="submit" className="send-btn">SEND MESSAGE</button>
            </form>
            {submitted && <p className="success-msg">Message sent successfully!</p>}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p className="copyright">&copy; {new Date().getFullYear()} Konstruct. All rights reserved.</p>
          <div className="social-links">
            <a href="#facebook" aria-label="Facebook">FB</a>
            <a href="#twitter" aria-label="Twitter">TW</a>
            <a href="#instagram" aria-label="Instagram">IG</a>
            <a href="#linkedin" aria-label="LinkedIn">LN</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
