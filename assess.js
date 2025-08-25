import express from "express";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5000;

// In-memory array
let votes = [];

// POST /votes
app.post("/votes", (req, res) => {
  const { playerId, matchId } = req.body;

  if (!playerId || !matchId) {
    return res.status(400).json({ error: "playerId and matchId are required" });
  }

  const newVote = {
    id: votes.length + 1,
    playerId,
    matchId,
    timestamp: new Date()
  };

  votes.push(newVote);

  res.status(201).json(newVote);
});

// GET /results/:matchId
app.get("/results/:matchId", (req, res) => {
  const { matchId } = req.params;

  const matchVotes = votes.filter(v => v.matchId === matchId);

  if (matchVotes.length === 0) {
    return res.status(404).json({ message: "No votes found for this match" });
  }

  const results = {};
  matchVotes.forEach(v => {
    results[v.playerId] = (results[v.playerId] || 0) + 1;
  });

  res.status(200).json({
    matchId,
    totalVotes: matchVotes.length,
    results
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
