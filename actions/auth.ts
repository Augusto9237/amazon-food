'use server'

import { signIn } from "@/auth"

export async function loginGoogle() {
    await signIn('google')
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function loginAction(_prevState: any, formData: FormData) {
    try {
        const email = formData.get('email') as string
        const password = formData.get('password') as string
        await signIn('credentials', { email: email, password: password, redirect: false });
        return { success: true };
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (e: any) {
        if (e.type === 'CredentialsSignin') {
            return { success: false, error: 'Dados de login inválidos' }
        }
        console.error(e)
        return { success: false, error: 'Algo deu errado, tente novamente' }
    }
}