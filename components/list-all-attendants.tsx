"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { DocumentData } from "firebase-admin/firestore";
import { useEffect, useState } from "react";
import { ModalFormAttendantsEdit } from "./modal-form-attendants-edit";
import { deleteUser, getUsersSnapshot } from "@/lib/firebase/firestore";
import { Button } from "./ui/button";
import { SquareArrowOutUpRight, Trash2Icon } from "lucide-react";

interface ListAllAttendantsProps {
  initialAttendants: DocumentData[];
}

export function ListAllAttendants({
  initialAttendants,
}: ListAllAttendantsProps) {
  const [attendants, setAttendants] = useState(initialAttendants);

  useEffect(() => {
    const unsubscribe = getUsersSnapshot(
      (data: DocumentData[]) => {
        setAttendants(data);
      },
      { role: "attendant" }
    );

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  async function handleDeleteAttendant(attendant: DocumentData) {
    try {
      await deleteUser(attendant.id);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="font-semibold">Id</TableHead>
          <TableHead className="font-semibold">Nome</TableHead>
          <TableHead className="font-semibold">E-mail</TableHead>
          <TableHead className="font-semibold">Senha</TableHead>
          <TableHead className="text-right pr-[4.5rem] font-semibold">
            •••
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {attendants?.map((attendant) => (
          <TableRow key={attendant.id}>
            <TableCell className="w-44">{attendant.id}</TableCell>
            <TableCell>{attendant.name}</TableCell>
            <TableCell>{attendant.email}</TableCell>
            <TableCell>{attendant.password}</TableCell>
            <TableCell>
              <div className="flex justify-end w-full items-center gap-4">
                <Button size="icon" variant="outline">
                  <SquareArrowOutUpRight />
                </Button>

                <ModalFormAttendantsEdit attendant={attendant} />

                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => handleDeleteAttendant(attendant)}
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
