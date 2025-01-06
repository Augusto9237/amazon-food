'use client'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Button } from "./ui/button";
import { Pencil} from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useState } from "react";
import { updateBanner } from "@/lib/firebase/firestore";
import toast from "react-hot-toast";
import { DocumentData } from "firebase/firestore";


interface ModalFormBannerProps {
    banner: DocumentData;
}

const formSchema = z.object({
    name: z.string().min(2, {
        message: "Username must be at least 2 characters.",
    }),
    link: z.string().min(2, {
        message: "Username must be at least 2 characters.",
    }),
    image: z.string().url().optional(),
})

export function ModalFormBannerEdit({ banner }: ModalFormBannerProps) {
    const [isOpen, setIsOpen] = useState(false);
    
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: banner.name,
            image: banner.image,
            link: banner.link,
        },
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        try {
            await updateBanner( banner.id, values);
            form.reset();
            setIsOpen(false)

          toast.success('Promoção editada com sucesso!');
        } catch (error) {
            console.error(error);
            toast.error('Erro ao editar promoção, tenta novamente!');
        }

    }

    function handleCancel() {
        setIsOpen(false)
        form.reset()
    }

    return (
        <Dialog open={isOpen} onOpenChange={() => setIsOpen(open => !open)}>
            <DialogTrigger asChild>
                <Button size={'icon'} variant="outline">
                    <Pencil />
                </Button>
            </DialogTrigger>

            <DialogContent>
                <DialogHeader>
                    <DialogTitle className="text-center">Editar Promoção</DialogTitle>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nome</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Digite o nome" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="link"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Link</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Digite a URL da imagem" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="image"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Image</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Digite a URL da imagem" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="flex justify-center items-center gap-4">
                            <Button type="submit">Salvar</Button>
                            <Button type="button" variant="secondary" onClick={handleCancel}>Cancelar</Button>
                        </div>
                    </form>
                </Form>

            </DialogContent>
        </Dialog>
    )
}