import { DocumentData } from "firebase-admin/firestore"
import Link from "next/link"

interface BannerItemProps {
    banner: DocumentData
}
export function BannerItem({ banner }: BannerItemProps) {
    return (
        <Link href={banner.link}>
            <img src={banner.image} alt={banner.name} className="rounded-md w-full h-full max-sm:max-h-[120px]w max-lg:max-h-[300px] lg:max-h-[480px]" />
        </Link>
    )
}