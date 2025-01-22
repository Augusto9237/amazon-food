"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { format } from "date-fns";

import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "@/components/ui/badge";
import { DocumentData } from "firebase-admin/firestore";
import { Key, useEffect, useState } from "react";
import { formaterCurrency } from "@/utils/formater-currency";
import { deleteOrder, getOrdersSnapshot } from "@/lib/firebase/firestore";
import { Separator } from "./ui/separator";
import { Button } from "./ui/button";
import { SquareArrowOutUpRight, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

interface OrdersAllListProps {
  initialOrders: DocumentData[];
}

const ModalViewOrder = ({ order, isOpen, setIsOpen }: { order: DocumentData, children: React.ReactNode, isOpen: boolean, setIsOpen: React.Dispatch<React.SetStateAction<boolean>> }) => {

  async function handleDeleteOrder(order: DocumentData) {
    try {
      await deleteOrder(order.id);
      toast.error("Pedido deletado com sucesso!");
      setIsOpen(false);
    } catch (error) {
      console.error(error);
    }
  }
  return (
    <Dialog key={order.id} open={isOpen} onOpenChange={() => setIsOpen(open => !open)}>
      <DialogTrigger asChild>
        <Button size="icon" variant="outline">
          <SquareArrowOutUpRight />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-center">
            Pedido Nº {order.numberOrder}
          </DialogTitle>
          <div className="font-semibold text-sm text-secondary-foreground">
            Cliente:{" "}
            <span className="font-normal">{order.customerName}</span>
          </div>
          <div className="font-semibold text-sm text-secondary-foreground">
            Mesa:{" "}
            <span className="font-normal">{order.customerName}</span>
          </div>
          <div className="font-semibold text-sm text-secondary-foreground">
            Atendente:{" "}
            <span className="font-normal">{order.customerName}</span>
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
              <span>x{item.quantity}</span>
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
              Subtotal:{" "}
              <span>{formaterCurrency(Number(order.subtotal))}</span>
            </div>
            <div className="flex justify-between border-b border-inherit py-2">
              Taxa de serviço:{" "}
              <span>{formaterCurrency(Number(order.rate))}</span>
            </div>
            <div className="flex justify-between text-sm py-2 text-secondary-foreground">
              Total:{" "}
              <span className="font-semibold">
                {formaterCurrency(Number(order.total))}
              </span>
            </div>
          </div>
        </div>
        <div className="flex w-full justify-center">
          <Button
            variant="outline"
            className="border-primary text-primary hover:text-white hover:bg-primary"
            onClick={() => handleDeleteOrder(order)}
          >
            <Trash2 />
            Cancelar Pedido
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export function OrdersAllList({ initialOrders }: OrdersAllListProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [orders, setOrders] = useState(initialOrders);

  useEffect(() => {
    const unsubscribe = getOrdersSnapshot((data: DocumentData) => {
      setOrders(data.results);
    });

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="font-semibold">Cliente</TableHead>
          <TableHead className="font-semibold">Data</TableHead>
          <TableHead className="font-semibold">Nº Pedido</TableHead>
          <TableHead className="font-semibold">Nº Mesa</TableHead>
          <TableHead className="font-semibold">Itens</TableHead>
          <TableHead className="font-semibold">Status</TableHead>
          <TableHead >Total</TableHead>
          <TableHead className="text-right pr-[4.5rem] font-semibold">
            •••
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          // <ModalViewOrder key={order.id} order={order} isOpen={isOpen} setIsOpen={setIsOpen}>
          <TableRow key={order.id} className="hover:cursor-pointer">
            <TableCell className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={order.customerPhoto} />
                <AvatarFallback>{order.customerName}</AvatarFallback>
              </Avatar>
              {order.customerName}
            </TableCell>
            <TableCell>{format(order.createdAt, "dd/MM/yyyy")}</TableCell>
            <TableCell>{order.numberOrder}</TableCell>
            <TableCell>{order.table}</TableCell>
            <TableCell>{order.items.length} itens</TableCell>
            <TableCell>
              <Badge
                variant={
                  (order.status === "onHold" && "secondary") ||
                  (order.status === "inPreparation" && "sent") ||
                  (order.status === "ready" && "success") ||
                  (order.status === "paid" && "finished") ||
                  "default"
                }
              >
                {(order.status === "onHold" && "Em espera") ||
                  (order.status === "inPreparation" && "Em preparação") ||
                  (order.status === "ready" && "Pronto") ||
                  (order.status === "paid" && "Pago") ||
                  (order.status === "finished" && "Finalizado")}
              </Badge>
            </TableCell>
            <TableCell>
              {formaterCurrency(Number(order.total))}
            </TableCell>
            <TableCell>
              <div className="flex justify-end w-full items-center gap-4">
                <ModalViewOrder key={order.id} order={order} isOpen={isOpen} setIsOpen={setIsOpen} />
                {/* <ModalFormEditProduct product={product} />
                  <Trash2Icon />
                </Button> */}
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
