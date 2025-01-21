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

import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { DocumentData } from "firebase-admin/firestore";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { SquareArrowOutUpRight, Trash2Icon } from "lucide-react";
import { deleteBanner, getBannersSnapshot } from "@/lib/firebase/firestore";
import { ModalFormBannerEdit } from "./modal-form-banner-edit";
import toast from "react-hot-toast";

interface ListAllPromotionsBannerProps {
  initialBanners: DocumentData[];
}

const ModalViewBanner = ({ banner }: { banner: DocumentData }) => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="icon" variant="outline">
          <SquareArrowOutUpRight />
        </Button>
      </DialogTrigger>

      <DialogContent className="min-h-fit">
        <DialogHeader>
          <DialogTitle className="text-center">Banner Promocional</DialogTitle>
        </DialogHeader>

        <img
          src={banner.image}
          alt={banner.name}
          className="rounded-lg h-full max-h-[260px] w-full"
        />

        <div className="space-y-4 mt-4">
          <div className="flex flex-col">
            <span className="text-sm text-secondary-foreground font-semibold">
              ID
            </span>
            <span className="text-secondary-foreground">{banner.id}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-secondary-foreground font-semibold">
              Nome
            </span>
            <span className="text-secondary-foreground">{banner.name}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm text-secondary-foreground font-semibold">
              Subtitulo
            </span>
            <span className="text-secondary-foreground">{banner.link}</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export function ListAllPromotionsBanner({
  initialBanners,
}: ListAllPromotionsBannerProps) {
  const [banners, setBanners] = useState<DocumentData[]>(initialBanners);

  useEffect(() => {
    const unsubscribe = getBannersSnapshot((data: DocumentData[]) => {
      setBanners(data);
    });

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  async function handleDeleteBanner(banner: DocumentData) {
    try {
      await deleteBanner(banner.id);
      toast.error("Produto deletado com sucesso!");
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="font-semibold">Imagem</TableHead>
          <TableHead className="font-semibold">Título</TableHead>
          <TableHead className="font-semibold">Subtítulo</TableHead>
          <TableHead className="font-semibold">Link</TableHead>
          <TableHead className="text-right pr-[4.5rem] font-semibold">
            •••
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {banners?.map((banner) => {
          return (
            <TableRow key={banner.id} className="hover:cursor-pointer">
              <TableCell className="flex items-center gap-2">
                <Avatar className="rounded-md w-20">
                  <AvatarImage src={banner.image} />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
              </TableCell>
              <TableCell>{banner.title}</TableCell>
              <TableCell>{banner.subtitle}</TableCell>
              <TableCell>{banner.link}</TableCell>
              <TableCell>
                <div className="flex justify-end w-full items-center gap-4">
                  <ModalViewBanner banner={banner} />
                  <ModalFormBannerEdit banner={banner} />
                  <Button
                    size="icon"
                    variant="outline"
                    onClick={() => handleDeleteBanner(banner)}
                  >
                    <Trash2Icon />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
