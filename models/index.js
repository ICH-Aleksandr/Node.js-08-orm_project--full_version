import User from "./User.js";
import Post from "./Post.js";

// One-to-One
// один пост принадлежит одному юзеру: (belongs - принадлежит)
// User.hasOne(Post, { foreignKey: "userId", as: "post" });
// Post.belongsTo(User, { foreignKey: "userId", as: "user" });

// One-to-Many
// у юзера может быть много постов
User.hasMany(Post, { foreignKey: "userId", as: "posts" });
Post.belongsTo(User, { foreignKey: "userId", as: "user" });

// Many-to-Many
// User.belongsToMany(Post, {
//   foreignKey: "userId",
//   as: "posts",
//   through: "usersposts",
// });

// Post.belongsToMany(User, {
//   foreignKey: "postId",
//   as: "users",
//   through: "usersposts",
// });

export { User, Post };
