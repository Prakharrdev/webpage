import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-white/6 bg-transparent p-6 text-center text-sm text-white/70">
      <div className="max-w-6xl mx-auto">© {new Date().getFullYear()} — Your Company. All rights reserved.</div>
    </footer>
  );
};

export default Footer;
