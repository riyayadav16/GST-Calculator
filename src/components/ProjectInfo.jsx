import React from 'react';
import './ProjectInfo.css';

const ProjectInfo = () => {
  return (
    <section className="project-info container animate-fade-in" style={{animationDelay: '0.2s'}}>
      <div className="info-content glass-card">
        
        <div className="info-grid">
          <div className="info-column">
            <h2>About This Project</h2>
            <p>
              This is a modern, production-ready GST Calculator built as a professional portfolio piece. 
              It allows users to instantly calculate both GST Inclusive and Exclusive amounts with complete accuracy.
            </p>
            
            <h3 className="mt-4">What is GST?</h3>
            <p>
              Goods and Services Tax (GST) is an indirect tax used in India on the supply of goods and services. 
              It is a comprehensive, multistage, destination-based tax. This calculator simplifies the complex mathematics 
              involved in determining the exact tax portion of any transaction.
            </p>

            <h3 className="mt-4">How it Works</h3>
            <ul className="feature-list">
              <li><strong>Add GST (Exclusive):</strong> Enter the net amount and the calculator will add the GST percentage to give you the final gross amount.</li>
              <li><strong>Remove GST (Inclusive):</strong> Enter the gross amount and it will extract the original base amount before GST was applied.</li>
            </ul>
          </div>
          
          <div className="info-column highlights-column">
            <h3>Project Highlights</h3>
            <div className="highlight-tags">
              <span className="tag">React + Vite</span>
              <span className="tag">Vanilla CSS</span>
              <span className="tag">Glassmorphism UI</span>
              <span className="tag">Dark/Light Mode</span>
              <span className="tag">Mobile First</span>
              <span className="tag">Local Storage</span>
              <span className="tag">Web Share API</span>
            </div>
            
            <div className="benefits-card">
              <h4>Benefits of Using It</h4>
              <ul>
                <li>Instantly format Indian currency (INR)</li>
                <li>Live calculation without page reloads</li>
                <li>Copy results with one click</li>
                <li>Maintain recent calculation history</li>
              </ul>
            </div>

            <div className="screenshot-placeholder">
              <span>UI Showcase Area</span>
              <p>Professional SaaS-style design</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ProjectInfo;
