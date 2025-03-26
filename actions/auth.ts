'use server'

import { signIn, signOut } from "@/auth"
import { revalidatePath } from "next/cache"
import { cookies } from "next/headers"

export async function loginGoogle() {
    await signIn('google')
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function loginAction(_prevState: any, formData: FormData) {
    const email = formData.get('email') as string
    const password = formData.get('password') as string

    try {
        await signIn('credentials', { email: email, password: password, redirect: false });
        revalidatePath('/login')
        return { success: true }
    } catch (error) {
        console.log(error)
        return { success: false, error: 'Erro ao fazer login! Tente novamente' }
    }
}

export async function logoutAction() {
    (await cookies()).delete('role_token')
    await signOut({ redirect: true, redirectTo: '/login' })
}