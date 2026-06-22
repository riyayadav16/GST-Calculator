import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero container animate-fade-in">
      <div className="hero-content">
        <h1 className="hero-title">
          Calculate GST <span className="text-gradient">Instantly</span>
        </h1>
        <p className="hero-subtitle">
          The most accurate, fast, and easy-to-use GST calculator. 
          Instantly switch between GST Exclusive and Inclusive calculations.
        </p>
      </div>
    </section>
  );
};

export default Hero;
