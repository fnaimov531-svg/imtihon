const db = require("../config/db");

exports.createPost = async (req, res) => {
  const { title, content, user_id } = req.body;
  const result = await db.query(
    "INSERT INTO posts(title, content, user_id) VALUES($1,$2,$3) RETURNING *",
    [title, content, user_id]
  );
  res.json(result.rows[0]);
};

exports.getPosts = async (req, res) => {
  const { page = 1, limit = 10, search, author, sortBy = "id", sortOrder = "asc" } = req.query;

  let query = "SELECT * FROM posts WHERE 1=1";
  let values = [];

  if (search) {
    values.push(`%${search}%`);
    query +=  AND title ILIKE $${values.length};
  }

  if (author) {
    values.push(author);
    query +=  AND user_id=$${values.length};
  }

  query +=  ORDER BY ${sortBy} ${sortOrder};
  values.push(limit, (page - 1) * limit);
  query +=  LIMIT $${values.length - 1} OFFSET $${values.length};

  const result = await db.query(query, values);
  res.json(result.rows);
};

exports.getPost = async (req, res) => {
  const result = await db.query("SELECT * FROM posts WHERE id=$1", [req.params.id]);
  if (result.rows.length === 0) return res.status(404).json({ error: "Post not found" });
  res.json(result.rows[0]);
};

exports.updatePost = async (req, res) => {
  const { title, content } = req.body;
  const result = await db.query(
    "UPDATE posts SET title=$1, content=$2 WHERE id=$3 RETURNING *",
    [title, content, req.params.id]
  );
  res.json(result.rows[0]);
};

exports.deletePost = async (req, res) => {
  await db.query("DELETE FROM posts WHERE id=$1", [req.params.id]);
  res.json({ message: "Deleted" });
};