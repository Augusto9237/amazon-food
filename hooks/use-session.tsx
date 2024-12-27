'use client';
import { useState, useEffect} from 'react';
import Cookies from 'js-cookie';
import {
    onAuthStateChanged
} from "@/lib/firebase/auth";// Certifique-se de que o Firebase Authentication está importado
import { firebaseConfig } from '@/lib/firebase/config';
import { useRouter } from 'next/navigation';
import { User } from 'firebase/auth';

interface HeaderProps {
    initialUser: User | null
}

export function useUserSession(initialUser: HeaderProps['initialUser']) {
    const [user, setUser] = useState(initialUser);
    const router = useRouter();

    // Salva o usuário nos cookies
    const saveUserToCookies = (authUser: User | null) => {
        if (authUser) {
            Cookies.set('user', JSON.stringify(authUser), { expires: 7 }); // Define o cookie com validade de 7 dias
        } else {
            Cookies.remove('user'); // Remove o cookie se o usuário não estiver logado
        }
    };

    // Recupera o usuário dos cookies (para caso precise no lado do cliente)
    const getUserFromCookies = () => {
        const cookieUser = Cookies.get('user');
        return cookieUser ? JSON.parse(cookieUser) : null;
    };

    useEffect(() => {
        if ("serviceWorker" in navigator) {
            const serializedFirebaseConfig = encodeURIComponent(JSON.stringify(firebaseConfig));
            const serviceWorkerUrl = `/auth-service-worker.js?firebaseConfig=${serializedFirebaseConfig}`

            navigator.serviceWorker
                .register(serviceWorkerUrl)
                .then((registration) => console.log("scope is: ", registration.scope));
        }
    }, []);

    // Sincroniza o estado local do usuário com o Firebase Authentication
    useEffect(() => {
        const unsubscribe = onAuthStateChanged((authUser: User | null) => {
            setUser(authUser);
            saveUserToCookies(authUser); // Salva o usuário nos cookies ao mudar o estado de autenticação
        });

        return () => unsubscribe(); // Limpa o listener quando o componente desmonta
    }, []);

    // Atualiza o estado do usuário quando ele muda, comparando com o que está armazenado
    useEffect(() => {
        const cookieUser = getUserFromCookies();
        if (cookieUser && !user) {
            setUser(cookieUser);  // Sincroniza o estado com os dados dos cookies se o usuário não estiver no estado
        }
    }, []);

    // Detecta mudanças no usuário e atualiza a página se o email mudar
    useEffect(() => {
        onAuthStateChanged((authUser: { email: string | null | undefined }) => {
            if (user === undefined) return;

            // Se o usuário atual mudou, atualiza a página para refletir a nova sessão
            if (user?.email !== authUser?.email) {
                router.refresh();
            }
        });
    }, [user, router]);

    return user;
}
