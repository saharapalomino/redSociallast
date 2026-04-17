const { useEffect, useRef, useState } = React;

function App() {
  const { STORAGE_KEY, DEFAULT_POSTS, normalizePosts } = window.AppData;

  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [openSections, setOpenSections] = useState({
    Demo1: false,
    Demo2: false,
    Demo3: false,
  });
  const [statusText, setStatusText] = useState("Status: Feeling Blue");
  const [posts, setPosts] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_POSTS;
      return normalizePosts(JSON.parse(raw));
    } catch {
      return DEFAULT_POSTS;
    }
  });
  const [commentDraftByPost, setCommentDraftByPost] = useState({});
  const [replyDraftByComment, setReplyDraftByComment] = useState({});

  const nextIdRef = useRef(
    Math.max(
      0,
      ...posts.map((post) => Number(post.id) || 0),
      ...posts.flatMap((post) => (post.comments || []).map((comment) => Number(comment.id) || 0)),
      ...posts.flatMap((post) =>
        (post.comments || []).flatMap((comment) =>
          (comment.replies || []).map((reply) => Number(reply.id) || 0)
        )
      )
    ) + 1
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }, [posts, STORAGE_KEY]);

  const toggleSection = (id) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const publishPost = () => {
    const text = statusText.trim();
    if (!text) return;

    const newPost = {
      id: nextIdRef.current++,
      name: "Tu",
      avatar: "https://www.w3schools.com/w3images/avatar3.png",
      time: "Ahora",
      text,
      images: [],
      likes: 0,
      shares: 0,
      likedByMe: false,
      comments: [],
    };
    setPosts((prev) => [newPost, ...prev]);
    setStatusText("");
  };

  const addLikePost = (postId) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        const likedByMe = !post.likedByMe;
        return {
          ...post,
          likedByMe,
          likes: likedByMe ? post.likes + 1 : Math.max(0, post.likes - 1),
        };
      })
    );
  };

  const sharePost = (postId) => {
    setPosts((prev) =>
      prev.map((post) => (post.id === postId ? { ...post, shares: (post.shares || 0) + 1 } : post))
    );
  };

  const addComment = (postId) => {
    const text = (commentDraftByPost[postId] || "").trim();
    if (!text) return;
    const newComment = {
      id: nextIdRef.current++,
      author: "Tu",
      text,
      likes: 0,
      likedByMe: false,
      showReplyBox: false,
      replies: [],
    };
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, comments: [...post.comments, newComment] } : post
      )
    );
    setCommentDraftByPost((prev) => ({ ...prev, [postId]: "" }));
  };

  const toggleLikeComment = (postId, commentId) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          comments: post.comments.map((comment) => {
            if (comment.id !== commentId) return comment;
            const likedByMe = !comment.likedByMe;
            return {
              ...comment,
              likedByMe,
              likes: likedByMe ? comment.likes + 1 : Math.max(0, comment.likes - 1),
            };
          }),
        };
      })
    );
  };

  const toggleReplyBox = (postId, commentId) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          comments: post.comments.map((comment) =>
            comment.id === commentId
              ? { ...comment, showReplyBox: !comment.showReplyBox }
              : comment
          ),
        };
      })
    );
  };

  const updateReplyDraft = (postId, commentId, value) => {
    setReplyDraftByComment((prev) => ({ ...prev, [`${postId}:${commentId}`]: value }));
  };

  const addReply = (postId, commentId) => {
    const key = `${postId}:${commentId}`;
    const text = (replyDraftByComment[key] || "").trim();
    if (!text) return;

    const reply = {
      id: nextIdRef.current++,
      author: "Tu",
      text,
    };

    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId) return post;
        return {
          ...post,
          comments: post.comments.map((comment) =>
            comment.id === commentId
              ? { ...comment, replies: [...comment.replies, reply], showReplyBox: false }
              : comment
          ),
        };
      })
    );

    setReplyDraftByComment((prev) => ({ ...prev, [key]: "" }));
  };

  return (
    <>
      <TopNav isMobileNavOpen={isMobileNavOpen} setIsMobileNavOpen={setIsMobileNavOpen} />

      <div className="w3-container w3-content" style={{ maxWidth: "1532px", marginTop: "16px" }}>
        <div className="w3-row">
          <LeftSidebar openSections={openSections} toggleSection={toggleSection} />
          <Feed
            statusText={statusText}
            setStatusText={setStatusText}
            publishPost={publishPost}
            posts={posts}
            commentDraftByPost={commentDraftByPost}
            setCommentDraftByPost={setCommentDraftByPost}
            addComment={addComment}
            addLikePost={addLikePost}
            sharePost={sharePost}
            replyDraftByComment={replyDraftByComment}
            updateReplyDraft={updateReplyDraft}
            addReply={addReply}
            toggleReplyBox={toggleReplyBox}
            toggleLikeComment={toggleLikeComment}
          />
          <RightSidebar />
        </div>
      </div>

      <AppFooter />
    </>
  );
}

window.App = App;
