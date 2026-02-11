module.exports = function sanitize(str) {
  if (!str) return "";
  return str.replace(/[<>;$]/g, "").trim();
};
