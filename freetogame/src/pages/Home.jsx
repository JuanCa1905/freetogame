import React, { useMemo } from 'react';
import { useGames } from '../hooks/useGames';
import GameCard from '../components/GameCard/GameCard';
import Loader from '../components/Loader/Loader';
import ErrorAlert from '../components/ErrorAlert/ErrorAlert';
import './Home.css';

const Home = () => {
  const { games, loading, error } = useGames({ 'sort-by': 'popularity' });

  // Limit to 12 popular games for the homepage
  const featuredGames = useMemo(() => games.slice(0, 12), [games]);

  if (loading) return <Loader fullScreen />;

  return (
    <div className="home-page animate-fade-in">
      <header className="hero-section text-center">
        <h1 className="hero-title">
          WELCOME TO<br/><span className="text-gradient">FREETOGAME</span>
        </h1>
        <p className="hero-subtitle">
          Discover the best free-to-play games available right now.
        </p>
      </header>

      <section className="container section-padding">
        {error ? (
          <ErrorAlert message={error} />
        ) : (
          <>
            <div className="section-header">
               <h2 className="section-title">Most Popular Right Now</h2>
            </div>
            {featuredGames.length > 0 ? (
               <div className="grid-auto-fit">
                 {featuredGames.map(game => (
                   <GameCard key={game.id} game={game} />
                 ))}
               </div>
            ) : (
               <p className="text-center text-secondary">No games available at the moment.</p>
            )}
          </>
        )}
      </section>
    </div>
  );
};

export default Home;
