import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
  import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
  
  export function OrdersAllList() {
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
          <TableRow>
            <TableCell className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              John Doe
            </TableCell>
            <TableCell>INV001</TableCell>
            <TableCell>5 itens</TableCell>
            <TableCell>Pronto</TableCell>
            <TableCell className="text-right">R$ 250,00</TableCell>
          </TableRow>
        </TableBody>
      </Table>
  
    )
  }