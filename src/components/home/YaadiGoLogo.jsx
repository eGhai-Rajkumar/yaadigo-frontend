import React from 'react';

// Custom YaadiGo Colors
const PRIMARY_GREEN = '#4CAF50'; 
const ACCENT_RED = '#E53935';    

export const YaadiGoLogo = ({ size = '2xl' }) => (
  <div className="flex items-center space-x-1">
    <span className={`text-${size} font-extrabold tracking-tight`} style={{ color: PRIMARY_GREEN }}>
      Yaadi
    </span>
    <span className={`text-${size} font-extrabold tracking-tight`} style={{ color: ACCENT_RED }}>
      Go
    </span>
  </div>
);