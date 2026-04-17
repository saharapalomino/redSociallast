window.Feed = function Feed({
  statusText,
  setStatusText,
  publishPost,
  posts,
  commentDraftByPost,
  setCommentDraftByPost,
  addComment,
  addLikePost,
  sharePost,
  replyDraftByComment,
  updateReplyDraft,
  addReply,
  toggleReplyBox,
  toggleLikeComment,
}) {
  const setCommentDraft = (postId, value) => {
    setCommentDraftByPost((prev) => ({ ...prev, [postId]: value }));
  };

  return (
    <div className="w3-col m7">
      <PostComposer statusText={statusText} setStatusText={setStatusText} publishPost={publishPost} />

      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          commentDraft={commentDraftByPost[post.id]}
          setCommentDraft={setCommentDraft}
          addComment={addComment}
          addLikePost={addLikePost}
          sharePost={sharePost}
          replyDraftByComment={replyDraftByComment}
          updateReplyDraft={updateReplyDraft}
          addReply={addReply}
          toggleReplyBox={toggleReplyBox}
          toggleLikeComment={toggleLikeComment}
        />
      ))}
    </div>
  );
};
