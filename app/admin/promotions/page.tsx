import { ListAllPromotionsBanner } from "@/components/list-all-promotions-banner";
import { ModalFormBanner } from "@/components/modal-form-banner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getBanners } from "@/lib/firebase/firestore";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import { getFirestore } from "@firebase/firestore";
import { Search } from "lucide-react";

export default async function page() {
    const { firebaseServerApp } = await getAuthenticatedAppForUser();
    const banners = await getBanners(getFirestore(firebaseServerApp));

    return (
        <main className="p-5">
            <Card className="p-5 space-y-4">
                <div className="flex items-center justify-between p-0 gap-4">
                    <div className="flex w-full lg:max-w-screen-md relative">
                        <Input placeholder="Pesquisar Promoção" />
                        <Button size="icon" className="absolute right-0">
                            <Search size={18} />
                        </Button>
                    </div>

                    <ModalFormBanner />
                </div>
                <ListAllPromotionsBanner initialBanners={banners} />
            </Card>
        </main>
    )
}
