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
import { QRCodeSVG } from 'qrcode.react';
import { ModalFormTableEdit } from "./modal-form-table-edit";
import { toPng } from "html-to-image";
import { saveAs } from "file-saver";
import { useSession } from "next-auth/react";
import { Spinner } from "./spinner";

interface TablesAllListProps {
  initialTables: DocumentData[];
  currentUrl: string;
}

interface ModalQrCodeProps {
  table: DocumentData;
  currentUrl: string;
}

const ModalQrCode = ({ table, currentUrl }: ModalQrCodeProps) => {
  const [url, setUrl] = useState(`${currentUrl}/${table.id}`);


  useEffect(() => {
    setUrl(`${currentUrl}/${table.id}`);
  }, [table.id, currentUrl]);

  function handleDownload() {
    const qrCodeElem = document.getElementById("qr-code");

    if (qrCodeElem) {
      toPng(qrCodeElem, { skipFonts: true })
        .then((dataUrl) => {
          saveAs(dataUrl, `qr-code-mesa-${table.number}.png`);
        })
        .catch((err) => {
          console.log("Error generating QR code", err);
        });
    }
  }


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
        <div className="text-center space-y-4">
          <div id="qr-code" className="flex justify-center p-4">
            <QRCodeSVG
              value={url}
              size={256}
            />
          </div>
          <Button onClick={handleDownload}>
            <Download />
            Baixar
          </Button>
        </div>
      </DialogContent>
    </Dialog >
  );
};

export function TablesAllListAttendant({
  initialTables,
  currentUrl
}: TablesAllListProps) {
  const [tables, setTables] = useState(initialTables);
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);


    useEffect(() => {
      if (!session?.user?.id) return;
      const setupTableSubscription = () => {
        setLoading(true);
        const filters = session?.user?.role === 'admin' 
          ? {}
          : { attendantId: session?.user?.id ?? '' };

        return getTablesSnapshot((data: DocumentData[]) => {
          setTables(data);
          setLoading(false);
        }, filters);
      };

      const unsubscribe = setupTableSubscription();

      return () => {
        if (unsubscribe) {
          unsubscribe();
          setLoading(false);
        }
      };
    }, [session?.user?.id, session?.user?.role]);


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
        {loading && (
          <TableRow>
            <TableCell colSpan={5}>
              <div className="flex gap-2 w-full items-center justify-center h-full min-h-[600px] text-secondary-foreground">
                <Spinner />
              </div>
            </TableCell>
          </TableRow>
        )}
        {!loading && tables?.length > 0 && (
          <>
            {tables?.map((table) => (
              <TableRow key={table.id}>
                <TableCell className="w-48">{table.id}</TableCell>
                <TableCell>{table.number}</TableCell>
                <TableCell>
                  {session?.user?.name}
                </TableCell>
                <TableCell>
                  <Switch
                    checked={table.status}
                    onCheckedChange={(checked) =>
                      handleUpdateTableStatus(table.id, table, checked)
                    }
                  />
                </TableCell>
                <TableCell>
                  <div className="flex justify-end w-full items-center gap-4">
                    <ModalQrCode table={table} currentUrl={currentUrl} />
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
          </>
        )}
      </TableBody>
    </Table>
  );
}
