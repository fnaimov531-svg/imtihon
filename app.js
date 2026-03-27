const express = require("express");
const app = express();

app.use(express.json());

app.use("/users", require("./routes/user.routes"));
app.use("/posts", require("./routes/post.routes"));
app.use("/comments", require("./routes/comment.routes"));

app.listen(3000, () => console.log("Server running..."));