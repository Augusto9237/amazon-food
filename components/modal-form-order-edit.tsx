"use client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  Pencil,
  Trash2,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Key, useEffect, useState } from "react";
import { DocumentData } from "firebase/firestore";
import { formaterCurrency } from "@/utils/formater-currency";
import { Separator } from "./ui/separator";
import { Card } from "./ui/card";
import toast from "react-hot-toast";
import { updateOrder } from "@/lib/firebase/firestore";

export function ModalOrderEdit({
  initialOrder,
}: {
  initialOrder: DocumentData;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [order, setOrder] = useState(initialOrder);
  const [isLoading, setIsLoading] = useState(false);
  const [percentage, setPercentage] = useState(10);

  useEffect(() => {
    const subtotal = order.items.reduce((acc: number, item: DocumentData) => {
      return acc + item.quantity * Number(item.product.price);
    }, 0);

    function calculatePercentage(number: number, percentage: number): number {
      if (number === null || percentage === null) {
        throw new Error("Cannot calculate percentage with null values");
      }
      if (isNaN(number) || isNaN(percentage)) {
        throw new Error("Cannot calculate percentage with non-numeric values");
      }
      return (percentage / 100) * number;
    }
    setOrder((prev) => {
      const newOrder = { ...prev };
      newOrder.subtotal = subtotal;
      newOrder.rate = calculatePercentage(subtotal, percentage);
      const total = subtotal + calculatePercentage(subtotal, percentage);
      newOrder.total = total;
      return newOrder;
    })
    setIsLoading(false);

  }, [order.items, percentage, isLoading]);


  function handleUpdateItemsOrder(index: Key, quantity: number) {
    const itemOrder = order.items.filter(
      (_: DocumentData, i: Key) => i === index
    );

    if (itemOrder) {
      setIsLoading(true);
      if (quantity === 0) {
        handleDeleteItemOrder(index);
      }
      else if (quantity > 0) {
        setIsLoading(true);
        setOrder((prev) => {
          const newOrder = { ...prev };
          newOrder.items[Number(index)].quantity = quantity;
          return newOrder;
        });
      }

    }
  }


  function handleDeleteItemOrder(index: Key) {
    const itemOrder = order.items.filter((_: DocumentData, i: Key) => i !== index);
    if (order.items.length > 1) {
      setOrder((prev) => {
        const newOrder = { ...prev };
        newOrder.items = itemOrder;
        return newOrder;
      })
    }
    else {
      toast.error('Não é possível remover todos os itens do pedido, caso deseje pode cancelar o pedido');
    }
  }

  async function handleSaveOrder() {
    try {
      await updateOrder(order.id, {
        items: order.items,
        subtotal: order.subtotal,
        rate: order.rate,
        total: order.total,
      });
      toast.success("Pedido atualizado com sucesso!");
      setIsOpen(false);
    } catch (error) {
      console.error(error);
    }
  }

  function handleCancel() {
    setIsOpen(false);
    setOrder(initialOrder);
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

        <div className="text-sm text-secondary-foreground space-y-2">
          {order.items.map((item: DocumentData, i: Key) => (
            <Card
              key={i}
              className="relative w-full bg-background  flex  items-center  p-1 rounded-sm border-none"
            >
              <img
                className="w-[72px] h-[72px] rounded-lg shadow-sm"
                src={item.product.image}
                alt={item.product.name}
              />

              <div className="flex flex-col flex-1 ml-3 items-start justify-between">
                <span className="text-secondary-foreground">
                  {item.product.name}
                </span>
                <span className="text-sm">{item.product.subtitle}</span>
                <div className="flex w-full justify-between items-center mt-2">
                  <h1 className="font-semibold text-secondary-foreground">
                    {formaterCurrency(Number(item.product.price))}
                  </h1>
                  <div className="flex justify-between items-center gap-2">
                    <Button
                      onClick={() =>
                        handleUpdateItemsOrder(i, item.quantity - 1)
                      }
                      className="bg-primary/30 w-7 h-7"
                    >
                      <ChevronLeftIcon size={16} />
                    </Button>
                    <span className="text-textColor-50">{item.quantity}</span>
                    <Button
                      onClick={() =>
                        handleUpdateItemsOrder(i, item.quantity + 1)
                      }
                      className="w-7 h-7"
                    >
                      <ChevronRightIcon size={16} />
                    </Button>
                  </div>
                  <Button
                    onClick={() => handleDeleteItemOrder(i)}
                    className="absolute top-1 right-1 h-7 w-7"
                    variant="outline"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>
            </Card>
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
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Input
                    className="h-5 w-8 p-0 pl-1 bg-transparent border-none shadow-none text-sm md:text-xs"
                    type="number"
                    defaultValue={percentage}
                    onChange={(e) => setPercentage(Number(e.target.value))}
                  />
                  <span className="absolute top-[2px] right-0">%</span>
                </div>
                =
                <span>{formaterCurrency(Number(order.rate))}</span>
              </div>
            </div>
            <div className="flex justify-between text-sm py-2 text-secondary-foreground">
              Total:
              <span className="font-semibold">
                {formaterCurrency(Number(order.total))}
              </span>
            </div>
          </div>
        </div>
        <div className="flex justify-center items-center gap-4">
          <Button onClick={handleSaveOrder}>Salvar</Button>
          <Button type="button" variant="secondary" onClick={handleCancel}>
            Cancelar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
