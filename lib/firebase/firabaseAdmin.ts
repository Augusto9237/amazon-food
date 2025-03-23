// utils/firebaseAdmin.js
import admin from 'firebase-admin';

let firebaseAdminInitialized = false;

const initializeFirebaseAdmin = () => {
    if (!firebaseAdminInitialized) {
        try {
            if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
                admin.initializeApp({
                    credential: admin.credential.cert(JSON.parse(process.env.GOOGLE_APPLICATION_CREDENTIALS)),
                });
                firebaseAdminInitialized = true;
                console.log('Firebase Admin SDK inicializado com sucesso usando GOOGLE_APPLICATION_CREDENTIALS!');
            } else {
                console.error("Variável de ambiente GOOGLE_APPLICATION_CREDENTIALS não configurada.");
                return null;
            }
        } catch (error) {
            console.error('Erro ao inicializar o Firebase Admin SDK:', error);
            return null;
        }
    }
    return admin;
};

export const getFirebaseAdmin = () => {
    return initializeFirebaseAdmin();
};