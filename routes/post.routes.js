const router = require("express").Router();
const post = require("../controllers/post.controller");
const like = require("../controllers/like.controller");

router.post("/", post.createPost);
router.get("/", post.getPosts);
router.get("/:id", post.getPost);
router.put("/:id", post.updatePost);
router.delete("/:id", post.deletePost);

router.post("/:id/like", like.likePost);
router.delete("/:id/like", like.unlikePost);

module.exports = router;