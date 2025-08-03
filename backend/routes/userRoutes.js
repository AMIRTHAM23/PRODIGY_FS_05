const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const {
  followUser,
  unfollowUser,
  getFollowers,
  getFollowing,
  getNotifications,
} = require("../controllers/userController");

router.post("/follow/:id", auth, followUser);
router.post("/unfollow/:id", auth, unfollowUser);
router.get("/followers", auth, getFollowers);
router.get("/following", auth, getFollowing);
router.get("/notifications", auth, getNotifications);

module.exports = router;
