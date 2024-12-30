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
import { SquareArrowOutUpRight, Trash2Icon } from "lucide-react"
import { deleteCategory, getCategoriesSnapshot } from "@/lib/firebase/firestore"
import toast from "react-hot-toast"
import { ModalFormCategoryEdit } from "./modal-form-category-edit"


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

async function handleDeleteCategory(category: DocumentData) {
  try {
    await deleteCategory(category.id)
    toast.error('Categoria deletada com sucesso!');
  } catch (error) {
    console.error(error)
  }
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
          <TableHead className="font-semibold">Imagem</TableHead>
          <TableHead className="font-semibold">Nome</TableHead>
          <TableHead className="font-semibold">Uid</TableHead>
          <TableHead className="text-right pr-[4.5rem] font-semibold">•••</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {categories?.map((category) => (
          <TableRow key={category.id} className="hover:cursor-pointer">
            <TableCell className="flex items-center gap-2">
              <Avatar>
                <AvatarImage src={category.image} />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </TableCell>
            <TableCell>{category.name}</TableCell>
            <TableCell>{category.id} </TableCell>
            <TableCell>
              <div className="flex justify-end w-full items-center gap-4">
                <ModaViewCategory category={category} />
                <ModalFormCategoryEdit category={category} />
                <Button size='icon' variant="outline" onClick={() => handleDeleteCategory(category)}>
                  <Trash2Icon />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>

  )
}