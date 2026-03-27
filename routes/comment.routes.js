const router = require("express").Router();
const comment = require("../controllers/comment.controller");

router.post("/", comment.createComment);
router.get("/post/:id", comment.getPostComments);
router.delete("/:id", comment.deleteComment);

module.exports = router;