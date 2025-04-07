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
import { Input } from "@/components/ui/input"
import { useEffect, useState } from "react";
import { createTable, getUsersSnapshot } from "@/lib/firebase/firestore";
import toast from "react-hot-toast";
import { DocumentData } from "firebase-admin/firestore";

const formSchema = z.object({
    attendantId: z.string().min(0, {
        message: "Selecione um atendente.",
    }),
    number: z.string().min(0, {
        message: "Digite o nº da mesa.",
    }),
})

export function ModalFormTable() {
    const [isOpen, setIsOpen] = useState(false);
    const [attendants, setAttendants] = useState<DocumentData[]>([]);

    useEffect(() => {
        const unsubscribe = getUsersSnapshot((data: DocumentData[]) => {
            setAttendants(data);
        }, { role: 'attendant' });

        return () => {
            if (unsubscribe) {
                unsubscribe();
            }
        };
    }, []);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            attendantId: "",
            number: "",
        },
    })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        try {
            await createTable(values);
            form.reset();
            setIsOpen(false)

            toast.success('Mesa criada com sucesso!');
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
            <DialogTrigger asChild>
                <Button>
                    <Plus />
                    <div className="flex items-center gap-2">
                        <span className="hidden md:inline-block">
                            Adicionar
                        </span>
                        Mesa
                    </div>
                </Button>
            </DialogTrigger>

            <DialogContent>
                <DialogHeader>
                    <DialogTitle className="text-center">Adicionar Mesa</DialogTitle>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <FormField
                            control={form.control}
                            name='attendantId'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Atendente</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Selecione um atendente" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {attendants.map((attendant) => (
                                                <SelectItem key={attendant.id} value={attendant.id}>
                                                    <div className="flex gap-2 items-center">
                                                        {attendant.name}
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
                            name='number'
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nº da mesa</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Digite o nº da mesa" {...field} />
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