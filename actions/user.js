// actions/user.js
'use server';

import { checkUser } from '@/lib/checkUser'; // Adjust the path to your checkUser.js file

export async function getOrCreateDbUser() {
  try {
    const userFromDb = await checkUser();
    return userFromDb;
  } catch (error) {
    console.error("Error in getOrCreateDbUser:", error);
    return null;
  }
}