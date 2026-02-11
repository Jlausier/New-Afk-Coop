const yelp = require("./yelpService");
const igdb = require("./igdbService");

class APIManager {
  async getBusinessesFromGames(location, names) {
    const games = await igdb.getGameGenresThemes(names);

    if (!games.length) throw new Error("Game not found");

    const genres = games.flatMap(g => g.genres || []);
    const themes = games.flatMap(g => g.themes || []);

    const categories = this.mapToYelp(genres, themes);

    return yelp.searchBusinesses(location, categories);
  }

  mapToYelp(genres, themes) {
    return ["arcades", "bars"]; // placeholder until Categories.js wired in
  }
}

module.exports = APIManager;
