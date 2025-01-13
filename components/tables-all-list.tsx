'use client'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Switch } from "@/components/ui/switch"

import { DocumentData } from "firebase-admin/firestore"
import { useEffect, useState } from "react"
import { getTablesSnapshot, updateTable } from "@/lib/firebase/firestore";
import toast from "react-hot-toast";

interface OrdersAllListProps {
  initialTables: DocumentData[]
}

export function TablesAllList({ initialTables }: OrdersAllListProps) {
  const [tables, setTables] = useState(initialTables)

  useEffect(() => {
    const unsubscribe = getTablesSnapshot((data: DocumentData[]) => {
      setTables(data);
    });

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  async function handleUpdateTableStatus(tableId: string, table: DocumentData, checked: boolean) {
    try {
      await updateTable(tableId, { ...table, status: checked });
      toast.success(`A mesa nº ${table.number} está ${checked ? 'livre' : 'ocupada'}`);
    } catch (error) {
      console.error("Erro ao atualizar o status da mesa:", error);
    }
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="font-semibold">Id</TableHead>
          <TableHead className="font-semibold">Nº Mesa</TableHead>
          <TableHead className="font-semibold">Atendente</TableHead>
          <TableHead className="font-semibold">Disponivel</TableHead>
          <TableHead className="text-right pr-[4.5rem] font-semibold">•••</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tables?.map((table) => (
          <Dialog key={table.id}>
            <DialogTrigger asChild>
              <TableRow>
                <TableCell>
                  {table.id}
                </TableCell>
                <TableCell>{table.number}</TableCell>
                <TableCell>{table.attendantId}</TableCell>
                <TableCell>
                  <Switch
                    defaultChecked={table.status}
                    onCheckedChange={(checked) => handleUpdateTableStatus(table.id, table, checked)}
                  />
                </TableCell>
                <TableCell>{table.attendantId}</TableCell>
              </TableRow>
            </DialogTrigger>
          </Dialog>
        ))}
      </TableBody>
    </Table>
  )
}

