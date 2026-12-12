import { useState } from 'react';

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-indigo-600">Portfolio</h1>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-lg font-medium">
          <a href="#about" className="hover:text-indigo-600 transition">About</a>
          <a href="#skills" className="hover:text-indigo-600 transition">Skills</a>
          <a href="#projects" className="hover:text-indigo-600 transition">Projects</a>
          <a href="#contact" className="hover:text-indigo-600 transition">Contact</a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t px-6 py-6 flex flex-col gap-4 text-lg">
          <a href="#about" className="hover:text-indigo-600" onClick={() => setOpen(false)}>About</a>
          <a href="#skills" className="hover:text-indigo-600" onClick={() => setOpen(false)}>Skills</a>
          <a href="#projects" className="hover:text-indigo-600" onClick={() => setOpen(false)}>Projects</a>
          <a href="#contact" className="hover:text-indigo-600" onClick={() => setOpen(false)}>Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;