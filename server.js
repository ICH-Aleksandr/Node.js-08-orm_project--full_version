import express from "express";
import dotenv from "dotenv";
import sequelize from "./config/db.js";
import { User, Post } from "./models/index.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3333;

app.get("/", (req, res) => {
  res.send("Hello, Sequelize with Express!");
});

app.listen(port, async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection to the databasa established successfully.");
    console.log(`Server is running at http://127.0.0.1:${port}`);
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
});

async function createUser() {
  try {
    const newUser = await User.create({
      name: "Alice",
      email: "alice324@gmail.com",
    });
  } catch (error) {
    console.error("Failed to create user:", error);
  }
  // try {
  //   const newUser = await User.create({
  //     name: "Bob",
  //     email: "bob324@gmail.com",
  //   });
  // } catch (error) {
  //   console.error("Failed to create user:", error);
  // }
}
// createUser();

async function createPost(userId) {
  try {
    const user = await User.findByPk(userId);
    if (!user) {
      console.log("User not found");
      return;
    }
    const newPost = await Post.create({
      title: "hello",
      content: "This is first post of mine",
      userId: user.id,
    });
    console.log("Post created", newPost.toJSON());
  } catch (error) {
    console.error("Failed to create post:", error);
  }
}
// createPost(1);

async function getUserByEmail(email) {
  try {
    const user = await User.findOne({
      where: { email },
    });
    if (user) {
      console.log("User found:", user.toJSON());
    } else {
      console.log("User not found");
    }
  } catch (error) {
    console.error("Failed to find user by email:", error);
  }
}
// getUserByEmail("alice324@gmail.com");

async function getUsers() {
  try {
    const users = await User.findAll();
    console.log("All users");
    users.forEach((user) => console.log(user.toJSON()));
  } catch (error) {
    console.error("Error finding users:", error);
  }
}
// getUsers();

async function findUserData(userId) {
  try {
    const userData = await User.findOne({
      where: { id: userId },
      include: [
        {
          model: Post,
          as: "posts",
        },
      ],
    });
    if (userData) {
      console.log("User with posts:", JSON.stringify(userData));
    } else {
      console.log("User not found.");
    }
  } catch (error) {
    console.error("Error finding user with post:", error);
  }
}
// findUserData(1);

async function updateUser(newName, email) {
  try {
    const [updatedRowsCount] = await User.update(
      {
        name: newName,
      },
      { where: { email } },
    );
    if (updatedRowsCount > 0) {
      console.log("User updated successfully.");
    } else {
      console.log("No user found with the specified email.");
    }
  } catch (error) {
    console.error("Error updating user:", error);
  }
}

updateUser("Alina", "alice324@gmail.com");
//поменяли Alice на Alina по email
