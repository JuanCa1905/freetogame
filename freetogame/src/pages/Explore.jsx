import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search } from 'lucide-react';
import { useGames } from '../hooks/useGames';
import GameCard from '../components/GameCard/GameCard';
import Loader from '../components/Loader/Loader';
import ErrorAlert from '../components/ErrorAlert/ErrorAlert';
import './Explore.css';

const CATEGORIES = ['mmorpg', 'shooter', 'strategy', 'moba', 'racing', 'sports', 'social', 'sandbox'];
const PLATFORMS = ['all', 'pc', 'browser'];
const SORT_BYS = ['release-date', 'popularity', 'alphabetical', 'relevance'];

const Explore = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [filters, setFilters] = useState({
    platform: searchParams.get('platform') || 'all',
    category: searchParams.get('category') || '',
    'sort-by': searchParams.get('sort-by') || 'popularity'
  });

  // Prepare parameters API call
  const apiParams = {
    platform: filters.platform,
    category: filters.category,
    'sort-by': filters['sort-by']
  };
  
  const { games, loading, error } = useGames(apiParams);

  // Sync state with URL manually when filters state changes
  useEffect(() => {
    const newParams = new URLSearchParams();
    if (filters.platform !== 'all') newParams.set('platform', filters.platform);
    if (filters.category) newParams.set('category', filters.category);
    if (filters['sort-by'] !== 'popularity') newParams.set('sort-by', filters['sort-by']);
    
    setSearchParams(newParams, { replace: true });
  }, [filters, setSearchParams]);

  const handleFilterChange = useCallback((e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  }, []);

  return (
    <div className="explore-page animate-fade-in container section-padding">
      <div className="explore-header">
        <h1 className="explore-title">
          <Search className="explore-icon" /> EXPLORE GAMES
        </h1>
        <p className="explore-subtitle">Find your next favorite game using our advanced filters.</p>
      </div>

      <div className="filters-panel glass-panel">
        <div className="filter-header">
          <Filter size={18} />
          <span>FILTERS</span>
        </div>
        
        <div className="filter-controls">
          <div className="filter-group">
            <label htmlFor="platform">Platform</label>
            <select name="platform" id="platform" value={filters.platform} onChange={handleFilterChange}>
              {PLATFORMS.map(p => <option key={p} value={p}>{p.toUpperCase()}</option>)}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="category">Genre</label>
            <select name="category" id="category" value={filters.category} onChange={handleFilterChange}>
              <option value="">All Genres</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c.toUpperCase()}</option>)}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="sort-by">Sort By</label>
            <select name="sort-by" id="sort-by" value={filters['sort-by']} onChange={handleFilterChange}>
              {SORT_BYS.map(s => <option key={s} value={s}>{s.replace('-', ' ').toUpperCase()}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="explore-content">
        {loading ? (
          <Loader />
        ) : error ? (
          <ErrorAlert message={error} />
        ) : games.length > 0 ? (
          <>
            <div className="results-count">Showing {games.length} games</div>
            <div className="grid-auto-fit">
              {games.map(game => (
                <GameCard key={game.id} game={game} />
              ))}
            </div>
          </>
        ) : (
          <div className="no-results glass-panel">
            <h3>NO GAMES FOUND</h3>
            <p className="text-secondary">Try adjusting your filters to find what you're looking for.</p>
            <button 
              className="reset-btn"
              onClick={() => setFilters({ platform: 'all', category: '', 'sort-by': 'popularity' })}
            >
              RESET FILTERS
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Explore;
