'use client'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { DocumentData } from "firebase-admin/firestore"
import { useState } from "react"
import toast from "react-hot-toast";

interface ListAllAttendantsProps {
  initialAttendants: DocumentData[]
}

export function ListAllAttendants({ initialAttendants }: ListAllAttendantsProps) {
  const [attendants, setTables] = useState(initialAttendants)

  // useEffect(() => {
  //   const unsubscribe = getTablesSnapshot((data: DocumentData[]) => {
  //     setTables(data);
  //   });

  //   return () => {
  //     if (unsubscribe) {
  //       unsubscribe();
  //     }
  //   };
  // }, []);


  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="font-semibold">Id</TableHead>
          <TableHead className="font-semibold">Nome</TableHead>
          <TableHead className="font-semibold">E-mail</TableHead>
          <TableHead className="font-semibold">Senha</TableHead>
          <TableHead className="text-right pr-[4.5rem] font-semibold">•••</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {attendants?.map((attendant) => (
          <TableRow key={attendant.id}>
            <TableCell className="w-44">{attendant.id}</TableCell>
            <TableCell>{attendant.name}</TableCell>
            <TableCell>{attendant.email}</TableCell>
            <TableCell>{attendant.password}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

