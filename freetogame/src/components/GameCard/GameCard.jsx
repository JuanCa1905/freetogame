import React, { memo } from 'react';
import { Link } from 'react-router-dom';
import { Monitor, Globe, PlusCircle } from 'lucide-react';
import Badge from '../Badge/Badge';
import './GameCard.css';

// Using React.memo to prevent unnecessary re-renders in large lists
const GameCard = memo(({ game }) => {
  const isBrowser = game.platform.toLowerCase().includes('browser');
  const Icon = isBrowser ? Globe : Monitor;

  return (
    <div className="game-card glass-panel animate-fade-in">
      <div className="game-card-image-wrap">
        <img 
          src={game.thumbnail} 
          alt={game.title} 
          className="game-card-image" 
          loading="lazy" 
        />
        <div className="game-card-overlay">
           <Link to={`/game/${game.id}`} className="view-details-btn">
             <PlusCircle size={24} />
             <span>VIEW DETAILS</span>
           </Link>
        </div>
        <div className="platform-icon">
          <Icon size={16} />
        </div>
      </div>
      
      <div className="game-card-content">
        <div className="game-card-header">
          <h3 className="game-card-title">{game.title}</h3>
          <Badge variant="primary">FREE</Badge>
        </div>
        
        <p className="game-card-desc">{game.short_description}</p>
        
        <div className="game-card-footer">
          <Badge variant="secondary">{game.genre}</Badge>
          <span className="game-publisher">{game.publisher}</span>
        </div>
      </div>
    </div>
  );
});

GameCard.displayName = 'GameCard';
export default GameCard;
