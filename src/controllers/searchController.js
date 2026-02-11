const APIManager = require("../services/apiManager");
const sanitize = require("../utils/sanitizer");

const manager = new APIManager();

exports.searchByGame = async (req, res) => {
  try {
    let { location, game } = req.body;

    location = sanitize(location);
    game = sanitize(game);

    if (!location || !game) {
      return res.status(400).json({
        error: "Location and game required",
      });
    }

    const data = await manager.getBusinessesFromGames(location, [game]);

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Search failed" });
  }
};
