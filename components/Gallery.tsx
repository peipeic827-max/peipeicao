
import React from 'react';

const images = [
  'https://picsum.photos/id/2/800/1000',
  'https://picsum.photos/id/3/800/1000',
  'https://picsum.photos/id/4/1000/800',
  'https://picsum.photos/id/5/800/1000',
  'https://picsum.photos/id/6/800/1000',
];

const Gallery: React.FC = () => {
  return (
    <section className="py-24 bg-slate-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <h2 className="text-4xl font-black text-center">Fit for Any <span className="text-gradient">Cockpit</span></h2>
      </div>
      
      <div className="flex gap-4 px-4 overflow-x-auto pb-8 snap-x no-scrollbar">
        {images.map((img, i) => (
          <div key={i} className="flex-none w-[300px] md:w-[450px] aspect-[4/5] rounded-[2rem] overflow-hidden snap-center group">
            <img 
              src={img} 
              alt="Gallery item" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
