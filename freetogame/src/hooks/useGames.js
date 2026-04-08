import { useState, useEffect, useCallback } from 'react';
import { GameService } from '../api/services';

export const useGames = (params = {}) => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Stringify params safely to avoid infinite useEffect loops
  const paramsStr = JSON.stringify(params);

  useEffect(() => {
    const controller = new AbortController();
    let isMounted = true;

    const fetchGames = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await GameService.getGames(JSON.parse(paramsStr), controller.signal);
        
        // Sometimes the API returns 404 text but status parsing fails,
        // so we check if response has an 'status' of 0 (e.g. invalid endpoint or nothing found)
        if (data && data.status === 0) {
           setError(data.status_message || 'No games found.');
           if (isMounted) setGames([]);
        } else {
           if (isMounted) setGames(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (err.name !== 'AbortError' && isMounted) {
          setError(err.message || 'Error fetching games');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchGames();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [paramsStr]);

  return { games, loading, error };
};
