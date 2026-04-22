import React from 'react';

const Stats = () => {
  return (
    <div className="bg-white py-14 border-b border-slate-200">
      <div className="container mx-auto px-6 flex flex-col lg:flex-row justify-between items-center text-center gap-10">
        {[
          { val: '15+', label: 'Years Experience' },
          { val: '5000+', label: 'Happy Customers' },
          { val: '120MW+', label: 'Power Generated' },
          { val: '100%', label: 'Quality Guarantee' }
        ].map((s, i) => (
          <div key={i} className="flex-1">
            <h2 className="text-primary text-5xl font-extrabold mb-2">{s.val}</h2>
            <p className="font-semibold text-slate-500 text-base">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stats;
