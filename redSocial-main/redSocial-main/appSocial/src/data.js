const STORAGE_KEY = "apphotel_posts_v1";

const DEFAULT_POSTS = [
  {
    id: 1,
    name: "John Doe",
    avatar: "https://www.w3schools.com/w3images/avatar2.png",
    time: "1 min",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    images: [
      "https://www.w3schools.com/w3images/lights.jpg",
      "https://www.w3schools.com/w3images/nature.jpg",
    ],
    likes: 1,
    likedByMe: false,
    comments: [],
  },
  {
    id: 2,
    name: "Jane Doe",
    avatar: "https://www.w3schools.com/w3images/avatar5.png",
    time: "16 min",
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    images: [],
    likes: 0,
    likedByMe: false,
    comments: [],
  },
  {
    id: 3,
    name: "Angie Jane",
    avatar: "https://www.w3schools.com/w3images/avatar6.png",
    time: "32 min",
    text: "Have you seen this? Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    images: ["https://www.w3schools.com/w3images/nature.jpg"],
    likes: 0,
    likedByMe: false,
    comments: [],
  },
];

const normalizePosts = (posts) =>
  Array.isArray(posts)
    ? posts.map((post) => ({
        ...post,
        likes: Number.isFinite(post.likes) ? post.likes : 0,
        shares: Number.isFinite(post.shares) ? post.shares : 0,
        likedByMe: Boolean(post.likedByMe),
        comments: Array.isArray(post.comments)
          ? post.comments.map((comment) => ({
              ...comment,
              likes: Number.isFinite(comment.likes) ? comment.likes : 0,
              likedByMe: Boolean(comment.likedByMe),
              showReplyBox: Boolean(comment.showReplyBox),
              replies: Array.isArray(comment.replies) ? comment.replies : [],
            }))
          : [],
      }))
    : DEFAULT_POSTS;

window.AppData = {
  STORAGE_KEY,
  DEFAULT_POSTS,
  normalizePosts,
};
