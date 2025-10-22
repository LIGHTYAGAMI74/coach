// lib/checkUser.js
import { currentUser } from "@clerk/nextjs/server";
import { db } from "./prisma";

export const checkUser = async () => {
  const user = await currentUser();

  console.log("checkUser called. Current Clerk user object:", user); // Log the full user object
  console.log("Clerk user ID:", user?.id);

  if (!user) {
    console.log("No Clerk user found (user is null). Returning null.");
    return null;
  }

  try {
    console.log(`Attempting to find user with clerkUserId: ${user.id}`);
    const loggedInUser = await db.user.findUnique({
      where: {
        clerkUserId: user.id,
      },
    });

    if (loggedInUser) {
      console.log("User found in DB (loggedInUser):", loggedInUser);
      return loggedInUser;
    }

    console.log("User NOT found in DB. Proceeding to create new user...");
    const name = `${user.firstName || ''} ${user.lastName || ''}`.trim();
    const email = user.emailAddresses[0]?.emailAddress;

    console.log("New user data for creation:", {
      clerkUserId: user.id,
      name: name || 'User',
      imageUrl: user.imageUrl,
      email: email,
    });

    const newUser = await db.user.create({
      data: {
        clerkUserId: user.id,
        name: name || 'User',
        imageUrl: user.imageUrl,
        email: email,
      },
    });
    console.log("New user successfully created in DB:", newUser);
    return newUser;
  } catch (error) {
    console.error("***** CRITICAL ERROR during DB operation in checkUser *****");
    console.error("Error message:", error.message);
    console.error("Full error object:", error); // Log the full error object for detailed stack trace
    return null;
  }
};