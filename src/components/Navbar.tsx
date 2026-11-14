import React from 'react';

export const Navbar: React.FC = () => (
  <nav className="site-nav" aria-label="Main">
    <a className="logo" href="#top">
      <span className="mark">&gt;_</span> NOAH ADELEYE
    </a>
    <div className="links">
      <a href="#work">work</a>
      <a href="#toolbox">toolbox</a>
      <a href="#road">experience</a>
      <a href="#contact">contact</a>
      <a className="btn primary sm" href="#contact">
        say hi
      </a>
    </div>
  </nav>
);
