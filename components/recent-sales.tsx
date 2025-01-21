'use client'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { DocumentData } from "firebase/firestore"
import { formaterCurrency } from "@/utils/formater-currency"
import { getOrdersSnapshot } from "@/lib/firebase/firestore"
import { Badge } from "./ui/badge"
import { useEffect, useState } from "react"

export function RecentSales() {
  const [orders, setOrders] = useState<DocumentData[]>([]);
  useEffect(() => {
    const unsubscribe = getOrdersSnapshot((data: DocumentData) => {
      setOrders(data.results);
    }, { today: true });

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
          <TableHead >Cliente</TableHead>
          <TableHead >Nº Pedido</TableHead>
          <TableHead>Itens</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order, i) => (
          <TableRow key={i}>
            <TableCell className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={order.customerPhoto} />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              {order.customerName}
            </TableCell>
            <TableCell>{order.numberOrder}</TableCell>
            <TableCell>{order.items.length} itens</TableCell>
            <TableCell>
              <Badge variant={order.status === 'onHold' && 'secondary' || order.status === 'inPreparation' && 'sent' || order.status === 'ready' && 'success' || order.status === 'paid' && 'finished' || 'default'}>
                {order.status === 'onHold' && 'Em espera' || order.status === 'inPreparation' && 'Em preparação' || order.status === 'ready' && 'Pronto' || order.status === 'paid' && 'Pago' || order.status === 'finished' && 'Finalizado'}
              </Badge>
            </TableCell>
            <TableCell className="text-right font-semibold">{formaterCurrency(Number(order.total))}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>

  )
}