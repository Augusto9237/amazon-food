import { auth } from "@/auth"
import { LoginForm } from "@/components/login-form"

export default async function LoginPage() {
  const authsession = await auth()
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-center bg-cover bg-[url('/background.jpg')] p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-3xl">
        <LoginForm authsession={authsession}/>
      </div>
    </div>
  )
}
