'use client'
import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Button } from "./ui/button";
import { Pencil, Plus, PlusIcon, Trash2 } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod"
import { useFieldArray, useForm } from "react-hook-form"
import { z } from "zod"

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { Input } from "@/components/ui/input"
import { getCategoriesSnapshot, updateProduct } from "@/lib/firebase/firestore";
import toast from "react-hot-toast";
import { DocumentData } from "firebase/firestore";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

const formSchema = z.object({
    name: z.string().min(2, {
        message: "Por favor! Digite pelo meno 2 caracteres.",
    }),
    subtitle: z.string().min(2, {
        message: "Por favor! Digite pelo meno 2 caracteres.",
    }),
    description: z.string().min(2, {
        message: "Por favor! Digite pelo meno 2 caracteres.",
    }),
    price: z.coerce.number().min(0, {
        message: "Por favor! Digite um valor.",
    }),
    discount: z.coerce.number().min(0, {
        message: "Por favor! Digite pelo meno 2 caracteres.",
    }),
    ingredients: z.array(z.object({
        item: z.string().min(2, {
            message: "Por favor! Digite pelo meno 2 caracteres.",
        })
    })).optional(),
    category: z.string().min(2, {
        message: "Por favor! Selecione uma Categoria",
    }),
    image: z.string().url().optional(),
})

export function ModalFormEditProduct({ product }: { product: DocumentData }) {
    const [isOpen, setIsOpen] = useState(false);
    const [categories, setCategories] = useState<DocumentData[]>([]);

    useEffect(() => {
        const unsubscribe = getCategoriesSnapshot((data: DocumentData[]) => {
            setCategories(data)
        });


        return () => {
            if (unsubscribe) {
                unsubscribe();
            }
        };
    }, []);


    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: product.name,
            subtitle: product.subtitle,
            description: product.description,
            price: product.price,
            discount: product.discount,
            ingredients: product.ingredients.map((str: string) => ({ item: str })),
            category: product.category,
            image: product.image
        },
    })

    const control = form.control;
    const { fields, append, remove } = useFieldArray({ control, name: 'ingredients' })

    async function onSubmit(values: z.infer<typeof formSchema>) {
        const ingredients: string[] = values.ingredients
            ? values.ingredients.map(i => i.item?.toString()) : [];

        try {
            await updateProduct(product.id, { ...values, ingredients: ingredients });
            form.reset();
            setIsOpen(false)

            toast.success('Produto editado com sucesso!');
        } catch (error) {
            console.error(error);
            toast.error('Erro ao editar Produto, tenta novamente!');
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
                    <DialogTitle className="text-center">Editar Produto</DialogTitle>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                        <FormField
                            control={form.control}
                            name="category"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Categoria</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Selecione uma categoria para o produto" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {categories.map(category => (
                                                <SelectItem key={category.id} value={category.id}>
                                                    <div className="flex gap-2 items-center">
                                                        <Avatar className="w-6 h-6">
                                                            <AvatarImage src={category.image} />
                                                            <AvatarFallback>CN</AvatarFallback>
                                                        </Avatar>
                                                        {category.name}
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
                            name="subtitle"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Subtitulo</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Digite o subtitulo" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Descrição</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Digite a descrição" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <div className="flex justify-between">
                            <FormField
                                control={form.control}
                                name="price"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Preço</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Digite o preço" {...field} type="number" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="discount"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Desconto</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Digite o desconto" {...field} type="number" />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormItem>
                            <FormLabel>Ingredientes</FormLabel>
                            <div className="space-y-2">
                                {fields.map((field, index) => (
                                    <div key={field.id} className="relative">
                                        <Input
                                            {...form.register(`ingredients.${index}.item`)}
                                            {...field}
                                        />
                                        <Button
                                            onClick={() => remove(index)}
                                            size="icon"
                                            variant="ghost"
                                            className="absolute top-0 right-0"
                                        >
                                            <Trash2 size={16} />
                                        </Button>
                                    </div>
                                ))}
                                <Button type="button" variant="outline" onClick={() => append({ item: '' })}>
                                    <PlusIcon />
                                    Adicionar Ingrediente
                                </Button>
                            </div>
                        </FormItem>

                        <FormField
                            control={form.control}
                            name="image"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Imagem</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Digite a URL da imagem" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="flex justify-center items-center gap-4">
                            <Button type="submit">Salvar</Button>
                            <Button type="button" variant='secondary' onClick={handleCancel}>Cancelar</Button>
                        </div>
                    </form>
                </Form>

            </DialogContent>
        </Dialog >

    )
}