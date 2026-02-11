const axios = require("axios");

exports.searchBusinesses = async (location, categories) => {
  const res = await axios.get(
    "https://api.yelp.com/v3/businesses/search",
    {
      headers: {
        Authorization: `Bearer ${process.env.YELP_API_KEY}`,
      },
      params: {
        location,
        categories: categories.join(","),
        limit: 20,
      },
    }
  );

  return res.data.businesses;
};
