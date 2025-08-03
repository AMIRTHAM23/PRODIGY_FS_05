const User = require("../models/User");

// Follow user
exports.followUser = async (req, res) => {
  const targetId = req.params.id;
  const currentUserId = req.userId;

  if (targetId === currentUserId)
    return res.status(400).json({ msg: "You can't follow yourself" });

  try {
    const targetUser = await User.findById(targetId);
    const currentUser = await User.findById(currentUserId);

    if (!targetUser || !currentUser)
      return res.status(404).json({ msg: "User not found" });

    if (targetUser.followers.includes(currentUserId)) {
      return res.status(400).json({ msg: "Already following" });
    }

    targetUser.followers.push(currentUserId);
    currentUser.following.push(targetId);

    targetUser.notifications.push({
      type: "follow",
      from: currentUserId,
    });

    await targetUser.save();
    await currentUser.save();

    res.json({ msg: "Followed successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Error following user" });
  }
};

// Unfollow user
exports.unfollowUser = async (req, res) => {
  const targetId = req.params.id;
  const currentUserId = req.userId;

  try {
    const targetUser = await User.findById(targetId);
    const currentUser = await User.findById(currentUserId);

    targetUser.followers = targetUser.followers.filter(
      (id) => id.toString() !== currentUserId
    );
    currentUser.following = currentUser.following.filter(
      (id) => id.toString() !== targetId
    );

    await targetUser.save();
    await currentUser.save();

    res.json({ msg: "Unfollowed successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Error unfollowing user" });
  }
};

// Get list of followers
exports.getFollowers = async (req, res) => {
  const user = await User.findById(req.userId).populate("followers", "name email");
  res.json(user.followers);
};

// Get list of following
exports.getFollowing = async (req, res) => {
  const user = await User.findById(req.userId).populate("following", "name email");
  res.json(user.following);
};

// Get notifications
exports.getNotifications = async (req, res) => {
  const user = await User.findById(req.userId).populate("notifications.from", "name");
  res.json(user.notifications.reverse());
};
