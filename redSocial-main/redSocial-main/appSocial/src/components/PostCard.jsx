window.PostCard = function PostCard({
  post,
  commentDraft,
  setCommentDraft,
  addComment,
  addLikePost,
  sharePost,
  replyDraftByComment,
  updateReplyDraft,
  addReply,
  toggleReplyBox,
  toggleLikeComment,
}) {
  return (
    <div key={post.id} className="w3-container w3-card w3-white w3-round w3-margin">
      <br />
      <img
        src={post.avatar}
        alt={post.name}
        className="w3-left w3-circle w3-margin-right"
        style={{ width: "60px" }}
      />
      <span className="w3-right w3-opacity">{post.time}</span>
      <h4>{post.name}</h4>
      <br />
      <hr className="w3-clear" />
      <p>{post.text}</p>
      {post.images.length > 0 && (
        <div className="w3-row-padding" style={{ margin: "0 -16px" }}>
          {post.images.map((img) => (
            <div key={img} className={post.images.length > 1 ? "w3-half" : "w3-col m12"}>
              <img src={img} style={{ width: "100%" }} alt="Post" className="w3-margin-bottom" />
            </div>
          ))}
        </div>
      )}
      <p className="w3-small w3-text-grey">
        {post.likes} Me gusta · {post.comments.length} comentarios · {post.shares || 0} compartidos
      </p>
      <button
        type="button"
        className="w3-button w3-black w3-margin-bottom"
        onClick={() => addLikePost(post.id)}
      >
        <i className="fa fa-thumbs-up"></i> {post.likedByMe ? "Te gusta" : "Me gusta"}
      </button>
      <button type="button" className="w3-button w3-red w3-margin-bottom">
        <i className="fa fa-comment"></i> Comentar
      </button>
      <button
        type="button"
        className="w3-button w3-light-grey w3-margin-bottom"
        onClick={() => sharePost(post.id)}
      >
        <i className="fa fa-share"></i> Compartir
      </button>
      <div className="w3-margin-bottom" style={{ display: "flex", gap: "8px" }}>
        <input
          className="w3-input w3-border"
          placeholder="Escribe un comentario..."
          value={commentDraft || ""}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              addComment(post.id);
            }
          }}
          onChange={(event) => setCommentDraft(post.id, event.target.value)}
        />
        <button type="button" className="w3-button w3-blue" onClick={() => addComment(post.id)}>
          Enviar
        </button>
      </div>
      {post.comments.map((comment) => (
        <div key={comment.id} className="w3-light-grey w3-round w3-padding w3-margin-bottom">
          <strong>{comment.author}:</strong> {comment.text}
          <div className="w3-small w3-margin-top" style={{ display: "flex", gap: "10px" }}>
            <button
              type="button"
              className="w3-button w3-tiny w3-white"
              onClick={() => toggleLikeComment(post.id, comment.id)}
            >
              <i className="fa fa-thumbs-up"></i> {comment.likedByMe ? "Te gusta" : "Me gusta"} ({comment.likes})
            </button>
            <button
              type="button"
              className="w3-button w3-tiny w3-white"
              onClick={() => toggleReplyBox(post.id, comment.id)}
            >
              <i className="fa fa-reply"></i> Responder
            </button>
          </div>

          {comment.replies.length > 0 && (
            <div className="w3-margin-top">
              {comment.replies.map((reply) => (
                <div key={reply.id} className="w3-white w3-round w3-padding w3-margin-top">
                  <strong>{reply.author}:</strong> {reply.text}
                </div>
              ))}
            </div>
          )}

          {comment.showReplyBox && (
            <div className="w3-margin-top" style={{ display: "flex", gap: "8px" }}>
              <input
                className="w3-input w3-border"
                placeholder="Escribe una respuesta..."
                value={replyDraftByComment[`${post.id}:${comment.id}`] || ""}
                onChange={(event) => updateReplyDraft(post.id, comment.id, event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    addReply(post.id, comment.id);
                  }
                }}
              />
              <button
                type="button"
                className="w3-button w3-dark-grey"
                onClick={() => addReply(post.id, comment.id)}
              >
                Responder
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
