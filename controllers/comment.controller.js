const db = require("../config/db");

exports.createComment = async (req, res) => {
  const { text, post_id, user_id } = req.body;
  const result = await db.query(
    "INSERT INTO comments(text, post_id, user_id) VALUES($1,$2,$3) RETURNING *",
    [text, post_id, user_id]
  );
  res.json(result.rows[0]);
};

exports.getPostComments = async (req, res) => {
  const result = await db.query("SELECT * FROM comments WHERE post_id=$1", [req.params.id]);
  res.json(result.rows);
};

exports.deleteComment = async (req, res) => {
  await db.query("DELETE FROM comments WHERE id=$1", [req.params.id]);
  res.json({ message: "Deleted" });
};