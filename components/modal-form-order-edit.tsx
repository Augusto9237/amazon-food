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
import { Key, useState } from "react";
import { DocumentData } from "firebase/firestore";
import { formaterCurrency } from "@/utils/formater-currency";
import { Separator } from "./ui/separator";
import { Card } from "./ui/card";

export function ModalOrderEdit({
  initialOrder,
}: {
  initialOrder: DocumentData;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [order, setOrder] = useState(initialOrder);

  function handleUpdateItemsOrder(index: Key, quantity: Number) {
    const itemOrder = order.items.filter(
      (_: DocumentData, i: Key) => i === index
    );

    if (itemOrder) {
      setOrder((prev) => {
        const newOrder = { ...prev };
        newOrder.items[Number(index)].quantity = quantity;
        return newOrder;
      });
    }
  }

  function handleDeleteItemOrder(i:Key){
    
  }

  function handleCancel() {
    setIsOpen(false);
    setOrder(initialOrder);
  }

  //   async function handleAddToOrder(product: DocumentData, quantity: number) {
  //     setOrder((prevState) => {
  //         const itemIndex = prevState.items.findIndex(
  //             (orderItem: DocumentData) => orderItem.product.id === product.id
  //         );

  //         if (itemIndex < 0) {
  //             const newItem = {
  //                 quantity: quantity,
  //                 product: {
  //                     id: product.id,
  //                     name: product.name,
  //                     subtitle: product.subtitle,
  //                     price: product.price,
  //                     image: product.image,
  //                     excludedIngredients: product.excludedIngredients
  //                 }
  //             };
  //             const newCartItems: DocumentData[] = [...prevState, newItem];
  //             localStorage.setItem('cartItems', JSON.stringify(newCartItems));
  //             return newCartItems;
  //         }

  //         const newCartItems : DocumentData[] = [...prevState];
  //         const item = newCartItems[itemIndex];

  //         newCartItems[itemIndex] = {
  //             ...item,
  //             quantity: item.quantity + quantity,
  //             product: {
  //                 ...item.product,
  //                 excludedIngredients: product.excludedIngredients
  //             },
  //         };

  //         localStorage.setItem('cartItems', JSON.stringify(newCartItems));
  //         return newCartItems;
  //     });
  // }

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
                    // onClick={() => handleDeleteCartItem()}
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
              <div className="flex items-center">
                <span>R$</span>
                <Input
                  className="h-5 w-[50px] -mr-[0.79rem] p-0 pl-1 bg-transparent border-none shadow-none md:text-xs"
                  type="number"
                  defaultValue={order.rate}
                />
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
          <Button>Salvar</Button>
          <Button type="button" variant="secondary" onClick={handleCancel}>
            Cancelar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
