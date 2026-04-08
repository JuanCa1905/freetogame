import { useState, useEffect } from 'react';
import { GameService } from '../api/services';

export const useGameDetail = (id) => {
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();
    let isMounted = true;

    const fetchGame = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await GameService.getGameDetails(id, controller.signal);
        if (data && data.status === 0) {
          setError(data.status_message || 'Game not found.');
        } else {
          if (isMounted) setGame(data);
        }
      } catch (err) {
        if (err.name !== 'AbortError' && isMounted) {
          setError(err.message || 'Error fetching game details');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchGame();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [id]);

  return { game, loading, error };
};
