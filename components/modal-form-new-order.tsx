'use client'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

import { Input } from "@/components/ui/input"
import { useContext, useEffect, useState } from "react";
import { getTablesSnapshot } from "@/lib/firebase/firestore";
import toast from "react-hot-toast";
import { DocumentData } from "firebase-admin/firestore";
import { ContextPdv } from "@/providers/context-pdv";
import { useSession } from "next-auth/react";
import clsx from "clsx";

const formSchema = z.object({
    tableId: z.string().min(0, {
        message: "Selecione um atendente.",
    }),
    customerName: z.string().min(0, {
        message: "Digite o nome do cliente.",
    }),
    customerEmail: z.string().email(),
})

export function ModalFormNewOrder() {
    const { data: session } = useSession()
    const { setIsLoadingCart } = useContext(ContextPdv)
    const [isOpen, setIsOpen] = useState(false);
    const [tables, setTables] = useState<DocumentData[]>([]);

    useEffect(() => {
        if (!session?.user?.id) return;

        const setupTableSubscription = () => {
            const filters = session?.user?.role === 'admin'
                ? {}
                : { attendantId: session?.user?.id ?? '' };

            return getTablesSnapshot((data: DocumentData[]) => {
                setTables(data);
            }, filters);
        };

        const unsubscribe = setupTableSubscription();

        return () => {
            if (unsubscribe) {
                unsubscribe();
            }
        };
    }, [session?.user?.id, session?.user?.role]);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            tableId: "",
            customerName: "",
            customerEmail: "email.default@email.com",
        },
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        try {
            localStorage.setItem('NewOrderPDV', JSON.stringify(values));
            form.reset();
            setIsLoadingCart(true)
            setIsOpen(false)
            toast.success('Pedido iniciado com sucesso!');
        } catch (error) {
            console.error(error);
            toast.error('Erro ao criar categoria, tenta novamente!');
        }

    }

    function handleCancel() {
        setIsOpen(false)
        form.reset()
    }

    return (
        <Dialog open={isOpen} onOpenChange={() => setIsOpen(open => !open)}>
            <DialogTrigger asChild className="max-[1180px]:absolute max-[1180px]:bottom-5 max-[1180px]:right-5">
                <Button className='max-[1180px]:rounded-full max-[1180px]:h-12'>
                    <Plus />
                    <span className="max-[1180px]:hidden">Novo Pedido</span>
                </Button>
            </DialogTrigger>

            <DialogContent>
                <DialogHeader>
                    <DialogTitle className="text-center">Novo Pedido</DialogTitle>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <FormField
                            control={form.control}
                            name='tableId'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Mesa</FormLabel>
                                    <RadioGroup
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                        className="grid grid-cols-6 sm:grid-cols-8"
                                    >
                                        {tables.map((table) => (
                                            <FormItem className="relative w-12 h-12 text-center flex justify-center" key={table.id}>
                                                <FormControl>
                                                    <RadioGroupItem value={table.id} />
                                                </FormControl>
                                                <p className={clsx("absolute  top-1 font-semibold mx-auto text-center", table.id === field.value && "text-background", table.id !== field.value && "text-primary")}>{table.number}</p>
                                            </FormItem>
                                        ))}
                                    </RadioGroup>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name='customerName'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nome do Cliente</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Digite o nome do cliente" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name='customerEmail'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>E-mail do Cliente</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Digite o e-mail do cliente" {...field} />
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
        </Dialog >
    )
}