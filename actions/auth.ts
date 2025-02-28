'use server'

import { signIn } from "@/auth"
export async function loginGoogle() {
    await signIn('google')
}

export async function loginAction(_prevState: any, formData: FormData) {
        const email = formData.get('email') as string
        const password = formData.get('password') as string
       const res = await signIn('credentials', { email: email, password: password, redirect: true, redirectTo: '/admin', getSession: true });
        
        return { success: true}
}