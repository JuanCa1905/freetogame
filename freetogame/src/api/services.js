import { apiClient } from './client';

export const GameService = {
  /**
   * Fetches the list of games.
   * Supports parameters: platform, category, sort-by
   */
  getGames: async (params = {}, signal) => {
    // If params has platform and category, use the 'filter' endpoint.
    // However, freetogame api is: /games?platform=pc&category=shooter&sort-by=release-date
    // The query string is handled by apiClient.
    
    // Note: FreeToGame 'filter' endpoint requires a tag list.
    // If multiple categories are provided we'd use /filter?tag=3d.mmorpg, etc.
    // For single category, /games?category=shooter is enough.
    
    return await apiClient('/games', { params, signal });
  },

  /**
   * Fetches specific game details by ID.
   */
  getGameDetails: async (id, signal) => {
    return await apiClient('/game', { params: { id }, signal });
  }
};
