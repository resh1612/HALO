module.exports = {
  secret: process.env.JWT_SECRET || "halo_secret",
  expiresIn: "1d",
};