'use client'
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
import { useRouter } from "next/navigation"

const formSchema = z.object({
  email: z.string().min(2, {
    message: "Digite um e-mail válido.",
  }),
  password: z.string().min(2, {
    message: "Digite uma senha.",
  })
})

export function LoginForm() {
  const [state, formAction, isPending] = useActionState(loginAction, null);
  const router = useRouter()

  useEffect(() => {
    const handleError = () => {
      toast.error(state?.error || "Algo deu errado");
    };

    const handleSuccess = () => {
      toast.success("Login realizado com sucesso!");
      setTimeout(() => {
        router.refresh()
      }, 1500)

    };

    if (state?.success === false) {
      handleError();
    } else if (state?.success === true) {
      handleSuccess();
    }
  }, [state, isPending, router]);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  return (
    <div className="flex flex-col gap-6">
      <Card className="overflow-hidden">
        <CardContent className="grid md:grid-cols-2 p-5">
          <h1 className='md:hidden text-2xl font-semibold text-secondary-foreground gap-2 mx-auto mb-5'>
            Amazon
            <span className='font-bold text-primary'>
              Food
            </span>
          </h1>
          <FormComponent {...form}>
            <Form action={formAction} className="md:p-8">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col items-center text-center">
                  <h1 className="text-lg font-bold">Bem-vindo</h1>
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
          <div className="max-md:hidden flex bg-muted justify-center items-center">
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
