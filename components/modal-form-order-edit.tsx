"use client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Pencil } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Input } from "@/components/ui/input";
import { Key, useState } from "react";
import { updateCategory } from "@/lib/firebase/firestore";
import toast from "react-hot-toast";
import { DocumentData } from "firebase/firestore";
import { formaterCurrency } from "@/utils/formater-currency";
import { Separator } from "./ui/separator";

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Username must be at least 2 characters.",
  }),
  image: z.string().url().optional(),
});

export function ModalOrderEdit({
  initialOrder,
}: {
  initialOrder: DocumentData;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [order, setOrder] = useState(initialOrder);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      setIsOpen(false);

      toast.success("Categoria editada com sucesso!");
    } catch (error) {
      console.error(error);
      toast.error("Erro ao editar categoria, tenta novamente!");
    }
  }

  function handleCancel() {
    setIsOpen(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={() => setIsOpen((open) => !open)}>
      <DialogTrigger asChild>
        <Button size="icon" variant="outline">
          <Pencil />
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-center">Editar Pedido</DialogTitle>
          <div className="font-semibold text-sm text-secondary-foreground">
            Nº Pedido: <span className="font-normal">{order.numberOrder}</span>
          </div>
          <div className="font-semibold text-sm text-secondary-foreground">
            Cliente: <span className="font-normal">{order.customerName}</span>
          </div>
          <div className="font-semibold text-sm text-secondary-foreground">
            Mesa: <span className="font-normal">{order.customerName}</span>
          </div>
          <div className="font-semibold text-sm text-secondary-foreground">
            Atendente: <span className="font-normal">{order.customerName}</span>
          </div>
          <Separator />
        </DialogHeader>

        <div className="text-sm text-secondary-foreground">
          <div className="grid grid-cols-5 text-xs">
            <span>Qtd</span>
            <span className="col-span-2">Produto</span>
            <span>Valor</span>
            <span className="text-right">Subtotal</span>
          </div>
          {order.items.map((item: DocumentData, i: Key) => (
            <div key={i} className="grid grid-cols-5">
              <Input
                className="h-5 w-12 p-0 pl-1 bg-transparent border-none shadow-none"
                type="number"
                defaultValue={item.quantity}
              />
              <span className="col-span-2">{item.product.name}</span>
              <span>{formaterCurrency(Number(item.product.price))}</span>
              <span className="text-right">
                {formaterCurrency(
                  Number(item.quantity) * Number(item.product.price)
                )}
              </span>
            </div>
          ))}
        </div>
        <Separator />
        <div>
          <div className="text-xs">
            <div className="flex justify-between border-b border-inherit py-2">
              Subtotal: <span>{formaterCurrency(Number(order.subtotal))}</span>
            </div>
            <div className="relative flex justify-between border-b border-inherit py-2">
              Taxa de serviço:
              <span>{formaterCurrency(Number(order.rate))}</span>
              <Input
                className="absolute h-5 w-12 p-0 pl-1 bg-transparent border-none shadow-none"
                type="number"
                defaultValue={order.rate}
              />
            </div>
            <div className="flex justify-between text-sm py-2 text-secondary-foreground">
              Total:
              <span className="font-semibold">
                {formaterCurrency(Number(order.total))}
              </span>
            </div>
          </div>
        </div>
        <div className="flex w-full justify-center">
          <Button>Imprimir</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
