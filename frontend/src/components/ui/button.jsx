import React from 'react';
export const Button = ({ variant, size, className = "", children, ...props }) => (
    <button className={`btn-primary ${className}`} style={size === 'icon' ? { width: '32px', height: '32px', padding: '0.2rem' } : {}} {...props}>
        {children}
    </button>
);
