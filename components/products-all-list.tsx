"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";

import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { DocumentData } from "firebase-admin/firestore";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { SquareArrowOutUpRight, Trash2Icon } from "lucide-react";
import {
  deleteProduct,
  getProductsSnapshot,
  updateAvailableProduct,
} from "@/lib/firebase/firestore";
import toast from "react-hot-toast";
import { formaterCurrency } from "@/utils/formater-currency";
import { ModalFormEditProduct } from "./modal-form-product-edit";

interface OrdersAllListProps {
  initialProducts: DocumentData[];
}

const ModalViewProduct = ({ product }: { product: DocumentData }) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="icon" variant="outline">
          <SquareArrowOutUpRight />
        </Button>
      </DialogTrigger>

      <DialogContent className="min-h-fit">
        <DialogHeader>
          <DialogTitle className="text-center">Produto</DialogTitle>
        </DialogHeader>

        <img
          src={product.image}
          alt={product.name}
          className="rounded-lg h-[300px] w-full"
        />

        <div className="space-y-4 mt-4">
          <div className="flex flex-col">
            <span className="text-sm text-secondary-foreground font-semibold">
              ID
            </span>
            <span className="text-secondary-foreground">{product.id}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-secondary-foreground font-semibold">
              Nome
            </span>
            <span className="text-secondary-foreground">{product.name}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-secondary-foreground font-semibold">
              Subtitulo
            </span>
            <span className="text-secondary-foreground">
              {product.subtitle}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-secondary-foreground font-semibold">
              Descrição
            </span>
            <span className="text-secondary-foreground">
              {product.description}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-secondary-foreground font-semibold">
              Ingredientes
            </span>
            <span className="text-secondary-foreground">
              {product.ingredients.map((item: string, i: number) => (
                <span key={i}>
                  {item}
                  {i < product.ingredients.length - 1 ? ", " : ""}
                </span>
              ))}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-secondary-foreground font-semibold">
              Preço
            </span>
            <span className="text-secondary-foreground">
              {formaterCurrency(Number(product.price))}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-secondary-foreground font-semibold">
              Desconto
            </span>
            <span className="text-secondary-foreground">{0}</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export function ProductsAllList({ initialProducts }: OrdersAllListProps) {
  const [products, setProducts] = useState<DocumentData[]>(initialProducts);

  useEffect(() => {
    const unsubscribe = getProductsSnapshot((data: DocumentData[]) => {
      setProducts(data);
    });

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  async function handleDeleteProduct(product: DocumentData) {
    try {
      await deleteProduct(product.id);
      toast.error("Produto deletado com sucesso!");
    } catch (error) {
      console.error(error);
    }
  }

  async function handleUpdateProductAvailable(
    product: DocumentData,
    checked: boolean
  ) {
    try {
      await updateAvailableProduct(product.id, checked);
      if (checked) {
        toast.success(`O produto ${product.name} está disponivel`);
      } else {
        toast.error(`O produto ${product.name} está indisponivel`);
      }
    } catch (error) {
      console.error("Erro ao atualizar o status da mesa:", error);
    }
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="font-semibold">Imagem</TableHead>
          <TableHead className="font-semibold">Nome</TableHead>
          <TableHead className="font-semibold">Subtitulo</TableHead>
          <TableHead className="font-semibold">Descrição</TableHead>
          <TableHead className="font-semibold">Ingredientes</TableHead>
          <TableHead className="font-semibold">Preço</TableHead>
          <TableHead className="font-semibold">Desconto</TableHead>
          <TableHead className="font-semibold">Disponivel</TableHead>
          <TableHead className="text-right pr-[4.5rem] font-semibold">
            •••
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products?.map((product) => (
          <TableRow key={product.id} className="hover:cursor-pointer">
            <TableCell className="flex items-center gap-2">
              <Avatar className="rounded-md w-14">
                <AvatarImage src={product.image} />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </TableCell>
            <TableCell>{product.name}</TableCell>
            <TableCell className="text-nowrap truncate max-lg:max-w-[120px] lg:max-w-[200px]">
              {product.subtitle}
            </TableCell>
            <TableCell className="text-nowrap truncate max-lg:max-w-[120px] lg:max-w-[200px]">
              {product.description}
            </TableCell>
            <TableCell className="text-nowrap truncate max-lg:max-w-[120px] lg:max-w-[200px]">
              {product.ingredients.map((item: string, i: number) => (
                <span key={i}>
                  {item}
                  {i < product.ingredients.length - 1 ? ", " : ""}
                </span>
              ))}
            </TableCell>
            <TableCell>{formaterCurrency(Number(product.price))}</TableCell>
            <TableCell>{product.discount}%</TableCell>
            <TableCell>
              <Switch
                defaultChecked={product.available}
                onCheckedChange={(checked) =>
                  handleUpdateProductAvailable(product, checked)
                }
              />
            </TableCell>

            <TableCell>
              <div className="flex justify-end w-full items-center gap-4">
                <ModalViewProduct product={product} />
                <ModalFormEditProduct product={product} />
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => handleDeleteProduct(product)}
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
