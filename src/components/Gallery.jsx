import React from 'react';
import gallery1 from '../assets/gallery1.png';

const Gallery = ({ scrollTo }) => {
  return (
    <section className="py-24" id="gallery">
      <div className="container mx-auto px-6">
        <div className="section-head text-center">
          <span>Our Projects</span>
          <h2>Success Stories</h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-20 items-center bg-white p-12 lg:p-20 rounded-[40px] shadow-[0_30px_60px_-12px_rgba(0,0,0,0.05)] border border-slate-200">
          <div className="relative group">
            <img 
              src={gallery1} 
              alt="Project 1" 
              className="w-full rounded-3xl shadow-xl transition-transform group-hover:scale-[1.02]" 
            />
          </div>
          <div className="gallery-info">
            <h3 className="text-3xl lg:text-4xl font-bold mb-6">Residential Smart Project</h3>
            <p className="text-slate-500 text-lg mb-10">
              Implemented a 5kW system for a smart home in Delhi, saving over ₹60,000 annually. Complete rooftop optimization with high-performance Waaree panels.
            </p>
            <button className="btn btn-primary" onClick={() => scrollTo('contact')}>
              View Case Study
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
