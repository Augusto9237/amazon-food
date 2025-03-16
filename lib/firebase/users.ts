import "server-only";
import { initializeApp, cert, getApps, ServiceAccount } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import serviceAccount from "../../beerapp-26109-firebase-adminsdk-xu35a-01c4893880.json";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let firebaseAdminApp: any;

function initializeAdminApp() {
    if (getApps().length) { // Verifique se já existe um app inicializado
        return getApps()[0]; // Retorna o app existente
    }

    try {
        firebaseAdminApp = initializeApp({
            credential: cert(serviceAccount as ServiceAccount), // Use cert(serviceAccount)
        });
        return firebaseAdminApp
    } catch (error) {
        console.error("Firebase Admin initialization error", error);
        return null; // ou lançar o erro
    }
}


export async function listAllUsers(nextPageToken?: string) {
  const adminApp = initializeAdminApp();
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