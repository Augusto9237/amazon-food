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
import { useSearchParams } from "next/navigation";
import {
  ListX,
  Printer,
  SquareArrowOutUpRight,
  Trash2Icon,
} from "lucide-react";
import toast from "react-hot-toast";
import { ModalOrderEdit } from "./modal-form-order-edit";
import { Spinner } from "./spinner";

interface OrdersAllListProps {
  initialOrders: DocumentData[];
  attendants: DocumentData[];
}

const ModalViewOrder = ({ order }: { order: DocumentData }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog
      key={order.id}
      open={isOpen}
      onOpenChange={() => setIsOpen((open) => !open)}
    >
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
            Cliente: <span className="font-normal">{order.customerName}</span>
          </div>
          <div className="font-semibold text-sm text-secondary-foreground">
            Mesa: <span className="font-normal">{order.tableNumber}</span>
          </div>
          <div className="font-semibold text-sm text-secondary-foreground">
            Atendente: <span className="font-normal">{order.attendantName}</span>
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
              Subtotal: <span>{formaterCurrency(Number(order.subtotal))}</span>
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
          <Button>
            <Printer />
            Imprimir
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export function OrdersAllList({ initialOrders, attendants }: OrdersAllListProps) {
  const [orders, setOrders] = useState(initialOrders);
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const filter = searchParams.get("filter");
  const value = searchParams.get('value');
  const limit = searchParams.get('limit')

  useEffect(() => {
    const queryFilters = getQueryFilters(filter, value);
    const queryLimit = limit ? Number(limit) : 12;

    // Define o estado de loading como true no início da consulta
    setLoading(true);

    const unsubscribe = getOrdersSnapshot(
      (data: DocumentData) => {
        setOrders(data.results);
        setLoading(false);
      },
      queryFilters,
      queryLimit
    );

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
      setLoading(false);
    };
  }, [filter, value, limit]);

  function getQueryFilters(filter: string | null, value: string | null) {
    switch (filter) {
      case 'table':
        return { tableNumber: value };
      case 'status':
        return { statusOrder: value };
      case 'attendant':
        return { attendantId: value };
      default:
        return {};
    }
  }

  async function handleDeleteOrder(order: DocumentData) {
    try {
      await deleteOrder(order.id);
      toast.error("Pedido deletado com sucesso!");
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="font-semibold">Cliente</TableHead>
          <TableHead className="font-semibold">Atendente</TableHead>
          <TableHead className="font-semibold">Data</TableHead>
          <TableHead className="font-semibold">Nº Pedido</TableHead>
          <TableHead className="font-semibold">Nº Mesa</TableHead>
          <TableHead className="font-semibold">Itens</TableHead>
          <TableHead className="font-semibold">Total</TableHead>
          <TableHead className="font-semibold">Status</TableHead>
          <TableHead className="text-right pr-[4.5rem] font-semibold">
            •••
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody >
        {loading && (
          <TableRow>
            <TableCell colSpan={9}>
              <div className="flex gap-2 w-full items-center justify-center h-full min-h-[600px] text-secondary-foreground">
                <Spinner />
              </div>
            </TableCell>
          </TableRow>
        )}

        {!loading && orders.length > 0 && (
          <>
            {
              orders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={order.customerPhoto} />
                      <AvatarFallback>{order.customerName}</AvatarFallback>
                    </Avatar>
                    {order.customerName}
                  </TableCell>
                  <TableCell>
                    {
                      attendants.find(
                        (attendant: DocumentData) => attendant.id === order.attendantId
                      )?.name
                    }
                  </TableCell>
                  <TableCell className="w-28">
                    {order.createdAt !== undefined
                      ? format(order.createdAt, "dd/MM/yyyy")
                      : ""}
                  </TableCell>
                  <TableCell className="w-28">
                    {order.numberOrder}
                  </TableCell>
                  <TableCell>{order.tableNumber}</TableCell>
                  <TableCell>{order.items.length} itens</TableCell>
                  <TableCell>{formaterCurrency(Number(order.total))}</TableCell>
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
                      <p className="text-ellipsis whitespace-nowrap">
                        {(order.status === "onHold" && "Em espera") ||
                          (order.status === "inPreparation" && "Em preparação") ||
                          (order.status === "ready" && "Pronto") ||
                          (order.status === "paid" && "Pago") ||
                          (order.status === "finished" && "Finalizado")}
                      </p>
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end w-full items-center gap-4">
                      <ModalViewOrder key={order.id} order={order} />
                      <ModalOrderEdit initialOrder={order} />
                      <Button
                        size="icon"
                        variant="outline"
                        onClick={() => handleDeleteOrder(order)}
                      >
                        <Trash2Icon />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            }
          </>
        )}

        {orders.length === 0 && (
          <TableRow>
            <TableCell colSpan={9}>
              <div className="flex gap-2 w-full items-center justify-center h-full min-h-[600px] text-secondary-foreground">
                <ListX size={32} />
                <span className="font-semibold text-lg">
                  Nenhum pedido encontrado.
                </span>
              </div>
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
