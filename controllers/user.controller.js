const db = require("../config/db");

exports.createUser = async (req, res) => {
  try {
    const { name, email } = req.body;

    const result = await db.query(
      "INSERT INTO users(name, email) VALUES($1, $2) RETURNING *",
      [name, email]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(400).json({ error: "Email already exists or invalid data" });
  }
};

exports.getUsers = async (req, res) => {
  const result = await db.query("SELECT * FROM users");
  res.json(result.rows);
};

exports.getUser = async (req, res) => {
  const { id } = req.params;
  const result = await db.query("SELECT * FROM users WHERE id=$1", [id]);
  
  if (result.rows.length === 0) {
    return res.status(404).json({ error: "User not found" });
  }

  res.json(result.rows[0]);
};