import React from 'react';

const CardHeader = ({ name, jobTitle, avatarSrc }) => (
  <div className="card-header">
    <div className="card-cover"></div>
    <img className="card-avatar" src={avatarSrc} alt="avatar" />    
    <h1 className="card-fullname">{name}</h1>
    <h2 className="card-jobtitle">{jobTitle}</h2>
  </div>
);

export default CardHeader;
