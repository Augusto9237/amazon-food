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
import { getOrders } from "@/lib/firebase/firestore";
import { Badge } from "./ui/badge";
import { useState } from "react";

interface CustomersAllListProps {
  initialCustomers: DocumentData[];
}

export function CustomersAllList({ initialCustomers }: CustomersAllListProps) {
  const [customers, setCustomers] = useState(initialCustomers);
  console.log(customers)

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Foto</TableHead>
          <TableHead>Nome</TableHead>
          <TableHead>E-mail</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {customers.map((customer, i) => (
          <TableRow key={customer.uid}>
            <TableCell className="flex items-center gap-2 w-12">
              <Avatar className="h-8 w-8">
                <AvatarImage src={customer.photoURL} />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </TableCell>
            <TableCell>{customer.displayName}</TableCell>
            <TableCell>{customer.email}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
