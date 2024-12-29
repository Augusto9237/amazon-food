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

import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar"
import { DocumentData } from "firebase-admin/firestore"
import { useEffect, useState } from "react"
import { Button } from "./ui/button";
import { SquareArrowOutUpRight } from "lucide-react"
import { getCategoriesSnapshot } from "@/lib/firebase/firestore"


interface OrdersAllListProps {
  initialCategories: DocumentData[]
}

const ModaViewCategory = ({ category }: { category: DocumentData }) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size='icon' variant="outline">
          <SquareArrowOutUpRight />
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-center">Categoria</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <div className="flex justify-center items-center">
            <Avatar className="h-28 w-28">
              <AvatarImage src={category.image} />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-secondary-foreground font-semibold">Nome</span>
            <span className="text-secondary-foreground">{category.name}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-secondary-foreground font-semibold">Uid</span>
            <span className="text-secondary-foreground">{category.id}</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}


export function CategoriesAllList({ initialCategories }: OrdersAllListProps) {
  const [categories, setCategories] = useState<DocumentData[]>(initialCategories)

  useEffect(() => {
    const unsubscribe = getCategoriesSnapshot((data: DocumentData[]) => {
      setCategories(data)
    });
    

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
          <TableHead >Imagem</TableHead>
          <TableHead >Nome</TableHead>
          <TableHead>Uid</TableHead>
          <TableHead className="text-center">•••</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {categories?.map((category) => (
          <TableRow key={category.id} className="hover:cursor-pointer">
            <TableCell className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={category.image} />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </TableCell>
            <TableCell>{category.name}</TableCell>
            <TableCell>{category.id} </TableCell>
            <TableCell className="justify-center text-center">
              <ModaViewCategory category={category} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>

  )
}