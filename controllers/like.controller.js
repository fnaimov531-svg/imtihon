const db = require("../config/db");

exports.likePost = async (req, res) => {
  const { user_id } = req.body;
  try {
    await db.query(
      "INSERT INTO likes(user_id, post_id) VALUES($1,$2)",
      [user_id, req.params.id]
    );
    res.json({ message: "Liked" });
  } catch {
    res.status(400).json({ error: "Already liked" });
  }
};

exports.unlikePost = async (req, res) => {
  const { user_id } = req.body;
  await db.query(
    "DELETE FROM likes WHERE user_id=$1 AND post_id=$2",
    [user_id, req.params.id]
  );
  res.json({ message: "Unliked" });
};