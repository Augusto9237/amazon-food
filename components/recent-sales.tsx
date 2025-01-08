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
import { useState } from "react"
import { formaterCurrency } from "@/utils/formater-currency"

interface RecentSalesProps {
  initialSales: DocumentData[]
}

export function RecentSales({ initialSales }: RecentSalesProps) {
  const [sales, setSales] = useState<DocumentData[]>(initialSales)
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
        {sales.map((sale, i) => (
          <TableRow key={i}>
            <TableCell className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={sale.customerPhoto} />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              {sale.customerName}
            </TableCell>
            <TableCell>{sale.numberOrder}</TableCell>
            <TableCell>{sale.items.length} itens</TableCell>
            <TableCell>{sale.status}</TableCell>
            <TableCell className="text-right font-semibold">{formaterCurrency(Number(sale.total))}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>

  )
}