import { useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const MAX_CHARS = 500;

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "U";

const CreatePost = ({ onPostCreated }) => {
  const { user } = useAuth();
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    setError("");
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreview(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim() && !image) {
      setError("Write something or add a photo to post.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const formData = new FormData();
      formData.append("text", text.trim());
      if (image) {
        formData.append("image", image);
      }

      const res = await api.post("/posts", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setText("");
      setImage(null);
      setPreview(null);
      onPostCreated(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create post.");
    } finally {
      setSubmitting(false);
    }
  };

  const canPost = (text.trim().length > 0 || image) && !submitting;

  return (
    <form className="create-post-card" onSubmit={handleSubmit}>
      <div className="create-header">
        <div className="create-avatar">{getInitials(user?.fullName)}</div>
        <div>
          <h3 className="create-title">Create New Post</h3>
          <p className="create-subtitle">
            Share a photo or thought with the feed
          </p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="create-textarea-wrap">
        <textarea
          className="post-textarea"
          rows={4}
          maxLength={MAX_CHARS}
          placeholder="What's on your mind? Add #hashtags too..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <span className="char-counter">
          {text.length} / {MAX_CHARS}
        </span>
      </div>

      {preview ? (
        <div className="image-preview-box">
          <img src={preview} alt="Preview" className="image-preview" />
          <button
            type="button"
            onClick={handleRemoveImage}
            className="remove-image-btn"
            title="Remove photo"
          >
            ✕
          </button>
        </div>
      ) : (
        <label className="upload-dropzone">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            hidden
          />
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="dropzone-icon"
          >
            <rect x="3" y="3" width="18" height="18" rx="4" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
          <span className="dropzone-title">Click to upload a photo</span>
          <span className="dropzone-hint">PNG, JPG, or WEBP</span>
        </label>
      )}

      <div className="create-footer">
        <button type="submit" className="btn-publish" disabled={!canPost}>
          {submitting ? "Publishing..." : "Publish Post"}
        </button>
      </div>
    </form>
  );
};

export default CreatePost;
