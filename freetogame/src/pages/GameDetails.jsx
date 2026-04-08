import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Monitor, ExternalLink, Globe } from 'lucide-react';
import { useGameDetail } from '../hooks/useGameDetail';
import Badge from '../components/Badge/Badge';
import Loader from '../components/Loader/Loader';
import ErrorAlert from '../components/ErrorAlert/ErrorAlert';
import './GameDetails.css';

const GameDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { game, loading, error } = useGameDetail(id);
  const [activeImage, setActiveImage] = useState(0);

  if (loading) return <Loader fullScreen />;
  
  if (error) {
    return (
      <div className="container section-padding" style={{ paddingTop: '120px' }}>
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ChevronLeft size={20} /> Back
        </button>
        <ErrorAlert message={error} />
      </div>
    );
  }

  if (!game) return null;

  const isBrowser = game.platform.toLowerCase().includes('browser');
  const PlatformIcon = isBrowser ? Globe : Monitor;

  return (
    <div className="game-details-page animate-fade-in">
      {/* Hero Header with Background */}
      <div 
        className="game-hero" 
        style={{ backgroundImage: `url(${game.thumbnail})` }}
      >
        <div className="game-hero-overlay"></div>
        <div className="container game-hero-content">
           <button className="back-btn" onClick={() => navigate(-1)}>
             <ChevronLeft size={20} /> Back
           </button>
           <div className="game-hero-main">
              <img src={game.thumbnail} alt={game.title} className="game-main-thumb" />
              <div className="game-hero-info">
                 <h1 className="game-title">{game.title}</h1>
                 <div className="game-badges">
                    <Badge variant="primary">FREE</Badge>
                    <Badge variant="secondary"><PlatformIcon size={12} style={{marginRight: '4px'}}/> {game.platform}</Badge>
                    <Badge variant="success">{game.genre}</Badge>
                 </div>
                 <p className="game-developer">Developed by {game.developer}</p>
                 <a 
                   href={game.game_url} 
                   target="_blank" 
                   rel="noopener noreferrer" 
                   className="play-now-btn"
                 >
                   PLAY NOW <ExternalLink size={18} />
                 </a>
              </div>
           </div>
        </div>
      </div>

      <div className="container section-padding game-layout">
        {/* Main Content Area */}
        <div className="game-content-main glass-panel">
           <h2 className="section-title">About {game.title}</h2>
           <div 
             className="game-description"
             dangerouslySetInnerHTML={{ __html: game.description.replace(/\n\r?/g, '<br />') }} 
           />

           {game.screenshots && game.screenshots.length > 0 && (
             <div className="game-screenshots-section">
               <h3 className="subsection-title">Screenshots</h3>
               <div className="main-screenshot-container">
                  <img 
                    src={game.screenshots[activeImage].image} 
                    alt={`${game.title} screenshot ${activeImage + 1}`} 
                    className="main-screenshot animate-fade-in" 
                    key={activeImage}
                  />
               </div>
               <div className="screenshot-thumbnails">
                 {game.screenshots.map((shot, index) => (
                   <img 
                     key={shot.id} 
                     src={shot.image} 
                     alt={`Thumbnail ${index + 1}`} 
                     className={`thumb-img ${index === activeImage ? 'active' : ''}`}
                     onClick={() => setActiveImage(index)}
                   />
                 ))}
               </div>
             </div>
           )}
        </div>

        {/* Sidebar Info Area */}
        <div className="game-sidebar">
          <div className="sidebar-widget glass-panel">
             <h3 className="subsection-title">Additional Info</h3>
             <ul className="info-list">
               <li>
                 <span className="info-label">Publisher</span>
                 <span className="info-value">{game.publisher}</span>
               </li>
               <li>
                 <span className="info-label">Release Date</span>
                 <span className="info-value">{new Date(game.release_date).toLocaleDateString()}</span>
               </li>
               <li>
                 <span className="info-label">Status</span>
                 <span className="info-value">{game.status}</span>
               </li>
             </ul>
          </div>

          {!isBrowser && game.minimum_system_requirements && (
            <div className="sidebar-widget glass-panel">
               <h3 className="subsection-title">Minimum Requirements</h3>
               <ul className="info-list requirements-list">
                 <li>
                   <span className="info-label">OS</span>
                   <span className="info-value">{game.minimum_system_requirements.os || '?'}</span>
                 </li>
                 <li>
                   <span className="info-label">Processor</span>
                   <span className="info-value">{game.minimum_system_requirements.processor || '?'}</span>
                 </li>
                 <li>
                   <span className="info-label">Memory</span>
                   <span className="info-value">{game.minimum_system_requirements.memory || '?'}</span>
                 </li>
                 <li>
                   <span className="info-label">Graphics</span>
                   <span className="info-value">{game.minimum_system_requirements.graphics || '?'}</span>
                 </li>
                 <li>
                   <span className="info-label">Storage</span>
                   <span className="info-value">{game.minimum_system_requirements.storage || '?'}</span>
                 </li>
               </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GameDetails;
