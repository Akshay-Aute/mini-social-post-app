import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "U";

const PostCard = ({ post, onPostUpdated, onPostDeleted }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const [showHeartBurst, setShowHeartBurst] = useState(false);

  const isOwner = user && post.user?._id === user._id;
  const isLiked =
    user && post.likes?.some((like) => (like._id || like) === user._id);

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const handleLike = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    try {
      const res = await api.put(`/posts/${post._id}/like`);
      onPostUpdated(post._id, { likes: res.data.likes });
    } catch (err) {
      console.error("Failed to toggle like:", err);
    }
  };

  const handleImageDoubleClick = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    setShowHeartBurst(true);
    setTimeout(() => setShowHeartBurst(false), 700);

    if (!isLiked) {
      await handleLike();
    }
  };

  const renderTextWithHashtags = (text) =>
    text.split(/(\s+)/).map((word, idx) =>
      word.startsWith("#") ? (
        <span key={idx} className="hashtag">
          {word}
        </span>
      ) : (
        word
      ),
    );

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate("/login");
      return;
    }

    if (!commentText.trim()) return;

    try {
      setSubmittingComment(true);
      const res = await api.post(`/posts/${post._id}/comments`, {
        text: commentText.trim(),
      });
      onPostUpdated(post._id, { comments: res.data.comments });
      setCommentText("");
    } catch (err) {
      console.error("Failed to add comment:", err);
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this post?")) return;

    try {
      await api.delete(`/posts/${post._id}`);
      onPostDeleted(post._id);
    } catch (err) {
      console.error("Failed to delete post:", err);
    }
  };

  return (
    <article className="post-card">
      <div className="post-header">
        <div className="post-author">
          {post.user?.avatar && !avatarError ? (
            <img
              src={post.user.avatar}
              alt={post.user?.fullName || "User"}
              className="avatar"
              onError={() => setAvatarError(true)}
            />
          ) : (
            <div className="avatar avatar-fallback">
              {getInitials(post.user?.fullName)}
            </div>
          )}
          <div>
            <h4 className="author-name">
              {post.user?.fullName || "Unknown User"}
            </h4>
            <span className="post-date">{formatDate(post.createdAt)}</span>
          </div>
        </div>

        {isOwner && (
          <button
            onClick={handleDelete}
            className="delete-post-btn"
            title="Delete post"
          >
            Delete
          </button>
        )}
      </div>

      {post.text && (
        <p className="post-text">{renderTextWithHashtags(post.text)}</p>
      )}

      {post.imageUrl && (
        <div
          className="post-image-wrapper"
          onDoubleClick={handleImageDoubleClick}
        >
          <img
            src={post.imageUrl}
            alt="Post attachment"
            className="post-image"
          />
          {showHeartBurst && <span className="heart-burst">♥</span>}
        </div>
      )}

      <div className="post-stats">
        <span>{post.likes?.length || 0} Likes</span>
        <span>{post.comments?.length || 0} Comments</span>
      </div>

      <div className="post-actions">
        <button
          onClick={handleLike}
          className={`action-btn ${isLiked ? "liked" : ""}`}
        >
          {isLiked ? "♥ Liked" : "♡ Like"}
        </button>

        <button
          onClick={() => setShowComments((prev) => !prev)}
          className="action-btn"
        >
          💬 Comment
        </button>
      </div>

      {showComments && (
        <div className="comments-section">
          <form onSubmit={handleCommentSubmit} className="comment-form">
            <input
              type="text"
              placeholder={user ? "Write a comment..." : "Log in to comment"}
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="comment-input"
            />
            <button
              type="submit"
              className="btn-primary-sm"
              disabled={submittingComment || !commentText.trim()}
            >
              Send
            </button>
          </form>

          <div className="comments-list">
            {post.comments?.length === 0 ? (
              <p className="no-comments">No comments yet. Be the first!</p>
            ) : (
              post.comments.map((comment) => (
                <div key={comment._id} className="comment-item">
                  <strong className="comment-author">
                    {comment.user?.fullName || "User"}:
                  </strong>{" "}
                  <span>{comment.text}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </article>
  );
};

export default PostCard;
