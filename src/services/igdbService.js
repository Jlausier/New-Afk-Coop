const axios = require("axios");

let token = null;
let expiration = 0;

async function refreshToken() {
  if (Date.now() < expiration) return token;

  const res = await axios.post(
    "https://id.twitch.tv/oauth2/token",
    null,
    {
      params: {
        client_id: process.env.IGDB_CLIENT_ID,
        client_secret: process.env.IGDB_CLIENT_SECRET,
        grant_type: "client_credentials",
      },
    }
  );

  token = res.data.access_token;
  expiration = Date.now() + res.data.expires_in * 1000;

  return token;
}

exports.getGameGenresThemes = async (names) => {
  const auth = await refreshToken();

  const body = `
    fields genres, themes;
    where name = (${names.map(n => `"${n}"`).join(",")});
  `;

  const res = await axios.post(
    "https://api.igdb.com/v4/games",
    body,
    {
      headers: {
        "Client-ID": process.env.IGDB_CLIENT_ID,
        Authorization: `Bearer ${auth}`,
      },
    }
  );

  return res.data;
};
