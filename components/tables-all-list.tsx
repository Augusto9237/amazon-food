"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { DocumentData } from "firebase-admin/firestore";
import { useEffect, useState } from "react";
import {
  deleteTable,
  getTablesSnapshot,
  updateTable,
} from "@/lib/firebase/firestore";
import toast from "react-hot-toast";
import { Button } from "./ui/button";
import { Download, QrCode, Trash2Icon } from "lucide-react";
import { ModalFormTableEdit } from "./modal-form-table-edit";

interface TablesAllListProps {
  initialTables: DocumentData[];
  attendants: DocumentData[];
  currentUrl: string;
}

const ModalQrCode = ({ table }: { table: DocumentData }) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="icon" variant="outline">
          <QrCode />
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-center">Qr Code</DialogTitle>
        </DialogHeader>
        <div className="flex justify-center text-center">
          <Button>
            <Download />
            Baixar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export function TablesAllList({
  initialTables,
  attendants,
}: TablesAllListProps) {
  const [tables, setTables] = useState(initialTables);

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

  async function handleUpdateTableStatus(
    tableId: string,
    table: DocumentData,
    checked: boolean
  ) {
    try {
      await updateTable(tableId, { ...table, status: checked });
      if (checked) {
        toast.success(`Mesa Nº${table.number} está disponivel!`);
      } else {
        toast.error(`Mesa Nº${table.number} está ocupada!`);
      }
    } catch (error) {
      console.error("Erro ao atualizar o status da mesa:", error);
    }
  }

  async function handleDeleteTable(table: DocumentData) {
    try {
      await deleteTable(table.id);
      toast.success(`Mesa Nº${table.number} foi excluída com sucesso!`);
    } catch (error) {
      console.error("Erro ao deletar a mesa:", error);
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
          <TableHead className="text-right pr-[4.5rem] font-semibold">
            •••
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tables?.map((table) => (
          <TableRow key={table.id}>
            <TableCell className="w-48">{table.id}</TableCell>
            <TableCell>{table.number}</TableCell>
            <TableCell>
              {
                attendants.find(
                  (attendant) => attendant.id === table.attendantId
                )?.name
              }
            </TableCell>
            <TableCell>
              <Switch
                defaultChecked={table.status}
                onCheckedChange={(checked) =>
                  handleUpdateTableStatus(table.id, table, checked)
                }
              />
            </TableCell>
            <TableCell>
              <div className="flex justify-end w-full items-center gap-4">
                <ModalQrCode table={table} />
                <ModalFormTableEdit table={table} />
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => handleDeleteTable(table)}
                >
                  <Trash2Icon />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
