const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");
const { createPost, getAllPosts,toggleLike,addComment } = require("../controllers/postController");


router.post("/", auth, upload.single("media"), createPost);
router.get("/", auth, getAllPosts);
router.put("/like/:id", auth, toggleLike);
router.post("/comment/:id", auth, addComment);
module.exports = router;
