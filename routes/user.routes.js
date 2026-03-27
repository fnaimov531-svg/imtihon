const router = require("express").Router();
const user = require("../controllers/user.controller");

router.post("/", user.createUser);
router.get("/", user.getUsers);
router.get("/:id", user.getUser);

module.exports = router;