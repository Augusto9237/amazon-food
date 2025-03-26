'use client'
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import Form from "next/form"
import { loginAction } from "@/actions/auth"
import { useActionState, useEffect } from "react"
import toast from "react-hot-toast"
import {
  Form as FormComponent,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Spinner } from "./spinner"
import { redirect } from "next/navigation";
import { Session } from "next-auth"

const formSchema = z.object({
  email: z.string().min(2, {
    message: "Digite um e-mail válido.",
  }),
  password: z.string().min(2, {
    message: "Digite uma senha.",
  })
})

export function LoginForm({ authsession }: { authsession: Session | null }) {
  const [state, formAction, isPending] = useActionState(loginAction, null);

  console.log(authsession) 

  useEffect(() => {
    const handleError = () => {
      toast.error(state?.error || "Algo deu errado");
    };

    const handleSuccess = () => {
      toast.success("Login realizado com sucesso!");
      if (authsession?.user?.role === 'admin') {
        redirect("/admin");
      }
    };

    if (state?.success === false) {
      handleError();
    } else if (state?.success === true) {
      handleSuccess();
    }
  }, [state, authsession]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  return (
    <div className={cn("flex flex-col gap-6")}>
      <Card className="overflow-hidden">
        <CardContent className="grid p-0 md:grid-cols-2">
          <FormComponent {...form}>
            <Form action={formAction} className="p-6 md:p-8">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col items-center text-center">
                  <h1 className="text-2xl font-bold">Bem-vindo</h1>
                  <p className="text-balance text-muted-foreground text-sm">
                    Acesso restrito - somente colaboradores
                  </p>
                </div>
                <FormField
                  control={form.control}
                  name='email'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>E-mail</FormLabel>
                      <FormControl>
                        <Input placeholder="email@example.com" {...field} required type="email" name="email" disabled={isPending} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name='password'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Senha</FormLabel>
                      <FormControl>
                        <Input placeholder="Digite sua senha" {...field} required type='password' name="password" disabled={isPending} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isPending} variant={isPending === true ? 'outline' : 'default'}>
                  {isPending === true ? <Spinner /> : 'Entrar'}
                </Button>
              </div>
            </Form>
          </FormComponent>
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
