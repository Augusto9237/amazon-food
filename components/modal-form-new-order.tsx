'use client'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { clsx } from "clsx"

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useContext, useEffect, useState } from "react";
import { getTablesSnapshot } from "@/lib/firebase/firestore";
import toast from "react-hot-toast";
import { DocumentData } from "firebase-admin/firestore";
import { ContextPdv } from "@/providers/context-pdv";
import { useIsMobile } from "@/hooks/use-mobile";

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
    const { setIsLoadingCart } = useContext(ContextPdv)
    const [isOpen, setIsOpen] = useState(false);
    const [tables, setTables] = useState<DocumentData[]>([]);
    const isMobile = useIsMobile()

    useEffect(() => {
        const unsubscribe = getTablesSnapshot((data: DocumentData[]) => {
            setTables(data);
        })

        return () => {
            if (unsubscribe) {
                unsubscribe();
            }
        };
    }, []);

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
            <DialogTrigger asChild className={clsx('', { 'absolute bottom-5 right-5': isMobile })}>
                <Button className={clsx('', { 'rounded-full h-12': isMobile })}>
                    <Plus />
                    {!isMobile && <span>Novo Pedido</span>}
                    {/* Inciar Pedido */}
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
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Selecione uma mesa" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {tables.map((table) => (
                                                <SelectItem key={table.id} value={table.id}>
                                                    <div className="flex gap-2 items-center">
                                                        {table.number}
                                                    </div>
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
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
        </Dialog>
    )
}