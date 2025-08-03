const Post = require("../models/Post");

exports.createPost = async (req, res) => {
  try {
    const { caption } = req.body;
    const media = req.file ? req.file.filename : null;
    const mediaType = req.file ? req.file.mimetype.startsWith("image") ? "image" : "video" : null;

    const post = new Post({
      user: req.userId,
      caption,
      media,
      mediaType,
    });

    await post.save();
    res.status(201).json({ msg: "Post created", post });
  } catch (err) {
    res.status(500).json({ msg: "Failed to create post", error: err.message });
  }
};
// Like or Unlike a post
exports.toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ msg: "Post not found" });

    const index = post.likes.indexOf(req.userId);
    if (index === -1) {
      post.likes.push(req.userId);
      await post.save();
      return res.json({ msg: "Post liked" });
    } else {
      post.likes.splice(index, 1);
      await post.save();
      return res.json({ msg: "Post unliked" });
    }
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};

// Add a comment to a post
exports.addComment = async (req, res) => {
  try {
    const { text } = req.body;
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ msg: "Post not found" });

    post.comments.push({ user: req.userId, text });
    await post.save();
    res.json({ msg: "Comment added", post });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
};


exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().populate("user", "name avatar").sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching posts" });
  }
};
