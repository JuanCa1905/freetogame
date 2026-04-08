import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import './ErrorAlert.css';

const ErrorAlert = ({ message, onRetry }) => {
  return (
    <div className="error-alert animate-fade-in glass-panel">
      <div className="error-icon-container">
        <AlertTriangle size={32} className="error-icon" />
      </div>
      <div className="error-content">
        <h3 className="error-title">CONNECTION ERROR</h3>
        <p className="error-message">{message}</p>
        
        {onRetry && (
          <button className="error-retry-btn" onClick={onRetry}>
            <RefreshCw size={16} />
            RETRY CONNECTION
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorAlert;
