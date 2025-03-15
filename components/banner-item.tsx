'use client'
import { ContextCostumer } from "@/providers/context-customers";
import { DocumentData } from "firebase-admin/firestore"
import Link from "next/link"
import { useContext } from "react";

interface BannerItemProps {
    banner: DocumentData;
}
export function BannerItem({ banner}: BannerItemProps) {
    const { tableData } = useContext(ContextCostumer);
    
    return (
        <Link href={`${tableData?.id}/${banner.link}`} className="relative">
            <img src={banner.image} alt={banner.name} className="rounded-md w-full h-full max-sm:max-h-[120px]w max-lg:max-h-[300px] lg:max-h-[480px]" />
            <div className="absolute left-0 bottom-0 right-0 h-1/2 p-5 bg-gradient-to-b bg-linear-to-t from-zinc-50/0 to-zinc-900/50 flex flex-col justify-end rounded-md">
                <span className="text-background font-semibold">{banner.title}</span>
                <p className="text-background text-sm">{banner.subtitle}</p>
            </div>
        </Link>
    )
}