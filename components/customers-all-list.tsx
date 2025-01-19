"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { DocumentData } from "firebase/firestore";
import { formaterCurrency } from "@/utils/formater-currency";
import { getOrdersSnapshot } from "@/lib/firebase/firestore";
import { useEffect, useState } from "react";

interface CustomersAllListProps {
  initialCustomers: DocumentData[];
}

export function CustomersAllList({ initialCustomers }: CustomersAllListProps) {
  const [customers, setCustomers] = useState<DocumentData[]>([]);
  const [orders, setOrders] = useState<DocumentData[]>([]);
  

  function getTotalByCustomerEmail(
    orders: DocumentData[],
    email: string
  ): number {
    // Filtra as orders que correspondem ao customerEmail fornecido
    const customerOrders = orders.filter(
      (order) => order.customerEmail === email
    );

    // Soma o total de cada order do cliente
    const total = customerOrders.reduce((acc, order) => acc + order.total, 0);

    return total;
  }

  useEffect(() => {
    const unsubscribe = getOrdersSnapshot((data: DocumentData) => {
      setOrders(data.results);
    });
    setCustomers(initialCustomers);

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [initialCustomers]);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="font-semibold">Foto</TableHead>
          <TableHead className="font-semibold">Nome</TableHead>
          <TableHead className="font-semibold">E-mail</TableHead>
          <TableHead className="text-right font-semibold">Consumo total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {customers.map((customer) => (
          <TableRow key={customer.uid}>
            <TableCell className="flex items-center gap-2 w-12">
              <Avatar className="h-8 w-8">
                <AvatarImage src={customer.photoURL} />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </TableCell>
            <TableCell>{customer.displayName}</TableCell>
            <TableCell>{customer.email}</TableCell>
            <TableCell className="text-right">
              {formaterCurrency(
                getTotalByCustomerEmail(orders, customer.email)
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
