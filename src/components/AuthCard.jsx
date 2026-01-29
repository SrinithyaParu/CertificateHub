import React from 'react';

const AuthCard = ({ children, title, subtitle, footer }) => {
  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-logo">CH</div>
          <div className="auth-title">{title}</div>
        </div>

        {subtitle && <p className="auth-subtitle">{subtitle}</p>}

        <div className="auth-body">{children}</div>

        {footer && <div className="auth-footer">{footer}</div>}
      </div>
    </div>
  );
};

export default AuthCard;
