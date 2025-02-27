'use client'
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Form from "next/form"
import { loginAction } from "@/actions/auth"
import { useActionState, useEffect } from "react"
import toast from "react-hot-toast"

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [state, formAction, isPending] = useActionState(loginAction, null);
  console.log(isPending)
  useEffect(() => {
    if (state?.success === false) {
      toast.error(state?.error || "Algo deu errado");
    }
  }, [state]);

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden">
        <CardContent className="grid p-0 md:grid-cols-2">
          <Form action={formAction} className="p-6 md:p-8">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col items-center text-center">
                <h1 className="text-2xl font-bold">Bem-vindo</h1>
                <p className="text-balance text-muted-foreground text-sm">
                  Acesso restrito - somente colaboradores
                </p>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="grid gap-2 mb-5">
                <div className="flex items-center">
                  <Label htmlFor="password">Senha</Label>
                  <a
                    href="#"
                    className="ml-auto text-sm underline-offset-2 hover:underline"
                  >
                    Esqueceu sua senha?
                  </a>
                </div>
                <Input id="password" name="password" type="password" required />
              </div>
              <Button type="submit" className="w-full" disabled={isPending} variant={isPending === true ? 'outline' : 'default'}>
                Login
              </Button>
            </div>
          </Form>
          <div className="flex bg-muted justify-center items-center">
            <h1 className='text-xl font-semibold text-secondary-foreground gap-2'>
              Amazon
              <span className='font-bold text-primary'>
                Food
              </span>
            </h1>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
