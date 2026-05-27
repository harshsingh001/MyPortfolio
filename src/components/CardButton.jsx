import React from 'react';

const CardButton = ({ section, isActive, onClick, children }) => (
  <button 
    data-section={section}
    className={isActive ? 'is-active' : ''}
    onClick={onClick}
  >
    {children}
  </button>
);

export default CardButton;