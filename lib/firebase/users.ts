import "server-only";
import { getAuth } from "firebase-admin/auth";
import { getFirebaseAdmin } from "./firabaseAdmin";

export async function listAllUsers(nextPageToken?: string) {
  const adminApp = getFirebaseAdmin()?.app()
  if (!adminApp) return { users: [], nextPageToken: undefined };

  try {
    // List batch of users, 1000 at the time.
    const listUsersResult = await getAuth(adminApp).listUsers(1000, nextPageToken);
    const users = listUsersResult.users;
    const newNextPageToken = listUsersResult.pageToken;

    return { users, nextPageToken: newNextPageToken };
  } catch (error) {
    console.error("Error listing users:", error);
    return { users: [], nextPageToken: undefined }; // Retorna um array vazio em caso de erro.
  }
}

export async function getAllUsers() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let allUsers: any[] = [];
  let nextPageToken: string | undefined;

  do {
    const { users, nextPageToken: newNextPageToken } = await listAllUsers(nextPageToken);
    allUsers = allUsers.concat(users);
    nextPageToken = newNextPageToken;
  } while (nextPageToken);

  return allUsers;
}