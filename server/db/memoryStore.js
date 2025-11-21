// In-memory store for development without MongoDB
const inMemoryUsers = new Map();
const inMemoryTokens = new Set();

module.exports = {
    users: inMemoryUsers,
    blacklistedTokens: inMemoryTokens
};
