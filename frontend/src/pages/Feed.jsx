import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import CreatePost from "../components/CreatePost";
import PostCard from "../components/PostCard";
import BottomNav from "../components/BottomNav";

const getInitials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("") || "U";

const Feed = () => {
  const { user } = useAuth();

  const [activeTab, setActiveTab] = useState("feed");
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");

  const fetchPosts = async (pageNum = 1, append = false) => {
    try {
      if (append) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }
      setError("");

      const res = await api.get(`/posts?page=${pageNum}&limit=5`);

      setPosts((prev) =>
        append ? [...prev, ...res.data.posts] : res.data.posts,
      );
      setPage(res.data.currentPage);
      setTotalPages(res.data.totalPages);
    } catch {
      setError("Failed to load posts. Please try again.");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    let ignore = false;

    const loadInitialPosts = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await api.get("/posts?page=1&limit=5");
        if (!ignore) {
          setPosts(res.data.posts);
          setPage(res.data.currentPage);
          setTotalPages(res.data.totalPages);
        }
      } catch {
        if (!ignore) {
          setError("Failed to load posts. Please try again.");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    loadInitialPosts();
    return () => {
      ignore = true;
    };
  }, []);

  const handlePostCreated = (newPost) => {
    setPosts((prev) => [newPost, ...prev]);
    setActiveTab("feed");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePostUpdated = (postId, updates) => {
    setPosts((prev) =>
      prev.map((post) =>
        post._id === postId ? { ...post, ...updates } : post,
      ),
    );
  };

  const handlePostDeleted = (postId) => {
    setPosts((prev) => prev.filter((post) => post._id !== postId));
  };

  const handleLoadMore = () => {
    if (page < totalPages) {
      fetchPosts(page + 1, true);
    }
  };

  const myPosts = user
    ? posts.filter((post) => post.user?._id === user._id)
    : [];

  const totalMyLikes = myPosts.reduce(
    (sum, post) => sum + (post.likes?.length || 0),
    0,
  );

  return (
    <>
      <main className="feed-container">
        {/* ===== FEED TAB ===== */}
        {activeTab === "feed" && (
          <>
            {!user && (
              <div className="guest-banner">
                <p>
                  <Link to="/login">Log in</Link> or{" "}
                  <Link to="/signup">create an account</Link> to share posts,
                  like, and comment.
                </p>
              </div>
            )}

            {error && <div className="error-message">{error}</div>}

            {loading ? (
              <p className="status-text">Loading posts...</p>
            ) : posts.length === 0 ? (
              <p className="status-text">No posts yet. Be the first to post!</p>
            ) : (
              <>
                <div className="posts-list">
                  {posts.map((post) => (
                    <PostCard
                      key={post._id}
                      post={post}
                      onPostUpdated={handlePostUpdated}
                      onPostDeleted={handlePostDeleted}
                    />
                  ))}
                </div>

                {page < totalPages && (
                  <div className="load-more-wrapper">
                    <button
                      onClick={handleLoadMore}
                      className="btn-outline"
                      disabled={loadingMore}
                    >
                      {loadingMore ? "Loading..." : "Load More Posts"}
                    </button>
                  </div>
                )}
              </>
            )}
          </>
        )}

        {/* ===== CREATE TAB ===== */}
        {activeTab === "create" && (
          <>
            {user ? (
              <CreatePost onPostCreated={handlePostCreated} />
            ) : (
              <div className="guest-banner">
                <p>
                  Please <Link to="/login">log in</Link> or{" "}
                  <Link to="/signup">create an account</Link> to share a post.
                </p>
              </div>
            )}
          </>
        )}

        {/* ===== PROFILE TAB ===== */}
        {activeTab === "profile" && (
          <>
            {user ? (
              <div className="profile-wrapper">
                <div className="profile-card-pro">
                  <div className="profile-cover" />

                  <div className="profile-body">
                    <div className="profile-avatar-ring">
                      <div className="profile-avatar-lg">
                        {getInitials(user.fullName)}
                      </div>
                    </div>

                    <h2 className="profile-name">{user.fullName}</h2>
                    {user.email && (
                      <p className="profile-email">{user.email}</p>
                    )}

                    <div className="profile-stats-bar">
                      <div className="profile-stat">
                        <span className="profile-stat-value">
                          {myPosts.length}
                        </span>
                        <span className="profile-stat-label">Posts</span>
                      </div>
                      <div className="profile-stat-divider" />
                      <div className="profile-stat">
                        <span className="profile-stat-value">
                          {totalMyLikes}
                        </span>
                        <span className="profile-stat-label">Likes</span>
                      </div>
                      <div className="profile-stat-divider" />
                      <div className="profile-stat">
                        <span className="profile-stat-value">
                          {myPosts.reduce(
                            (sum, p) => sum + (p.comments?.length || 0),
                            0,
                          )}
                        </span>
                        <span className="profile-stat-label">Comments</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="profile-section-header">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" />
                  </svg>
                  <span>POSTS</span>
                </div>

                {myPosts.length === 0 ? (
                  <div className="profile-empty">
                    <p>You haven&apos;t shared any posts yet.</p>
                    <button
                      type="button"
                      className="btn-publish"
                      style={{ maxWidth: "200px", margin: "12px auto 0" }}
                      onClick={() => setActiveTab("create")}
                    >
                      Create First Post
                    </button>
                  </div>
                ) : (
                  <div className="profile-grid">
                    {myPosts.map((post) => (
                      <div key={post._id} className="profile-grid-item">
                        {post.imageUrl ? (
                          <img src={post.imageUrl} alt={post.text || "Post"} />
                        ) : (
                          <div className="profile-grid-text">
                            {post.text?.slice(0, 60)}
                          </div>
                        )}
                        <div className="profile-grid-overlay">
                          <span>♥ {post.likes?.length || 0}</span>
                          <span>💬 {post.comments?.length || 0}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="guest-banner">
                <p>
                  <Link to="/login">Log in</Link> or{" "}
                  <Link to="/signup">create an account</Link> to view your
                  profile.
                </p>
              </div>
            )}
          </>
        )}
      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </>
  );
};

export default Feed;
