import React from 'react';

const CardSection = ({ id, isActive, children }) => (
  <div className={`card-section ${isActive ? 'is-active' : ''}`} id={id}>
    <div className="card-content">
      {children}
    </div>
  </div>
);

export default CardSection;
