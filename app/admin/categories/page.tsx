import { CategoriesAllList } from "@/components/categories-all-list";
import { ModalFormCategory } from "@/components/modal-form-category";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getCategories } from "@/lib/firebase/firestore-admin";
import { Search } from "lucide-react";

export default async function page() {
    const categories = await getCategories();

    return (
        <main className="p-5 w-full max-md:max-w-[100vw] overflow-hidden">
            <Card className="p-5 space-y-4">
                <div className="flex items-center justify-between p-0 gap-4">
                    <div className="flex w-full lg:max-w-screen-md relative">
                        <Input placeholder="Pesquisar pedido" />
                        <Button size="icon" className="absolute right-0">
                            <Search size={18} />
                        </Button>
                    </div>
                    <ModalFormCategory />
                </div>
                <CategoriesAllList initialCategories={categories} />
            </Card>
        </main>
    )
}
