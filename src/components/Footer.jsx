import React from 'react';
import { ExternalLink, Mail, User } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        
        <div className="footer-details">
          <div className="author-info">
            <span className="author-item">
              <User size={16} /> Name: <strong>Riya Yadav</strong>
            </span>
            <span className="author-item">
              <Mail size={16} /> Email: <a href="mailto:riyastdnew.com@gmail.com">riyastdnew.com@gmail.com</a>
            </span>
          </div>
        </div>

        <div className="footer-cta">
          <a 
            href="https://digitalheroesco.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="digital-heroes-btn"
          >
            Built for Digital Heroes
            <ExternalLink size={16} />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
