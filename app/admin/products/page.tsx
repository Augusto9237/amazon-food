import { ModalFormProduct } from "@/components/modal-form-product";
import { ProductsAllList } from "@/components/products-all-list";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getProducts } from "@/lib/firebase/firestore-admin";
import { Search } from "lucide-react";

export default async function page() {
    const products = await getProducts();

    return (
        <main className="p-5 w-full max-md:max-w-[100vw] overflow-hidden">
            <Card className="p-5 space-y-4">
                <div className="flex items-center justify-between p-0 gap-4">
                    <div className="flex w-full lg:max-w-screen-md relative">
                        <Input placeholder="Pesquisar Produto" />
                        <Button size="icon" className="absolute right-0">
                            <Search size={18} />
                        </Button>
                    </div>
                    <ModalFormProduct/>
                </div>
                <ProductsAllList initialProducts={products} />
            </Card>
        </main>
    )
}
