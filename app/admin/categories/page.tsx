import { CategoriesAllList } from "@/components/categories-all-list";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getCategories } from "@/lib/firebase/firestore";
import { getAuthenticatedAppForUser } from "@/lib/firebase/serverApp";
import { getFirestore } from "firebase/firestore";
import { Search } from "lucide-react";


export default async function page() {
    const { firebaseServerApp } = await getAuthenticatedAppForUser();
    const categories = await getCategories(getFirestore(firebaseServerApp));

    return (
        <main className="p-5 space-y-4">
            <Card className="p-5">
                <div className="flex items-center justify-between p-0 gap-4">
                    <div className="flex w-full lg:max-w-screen-md relative">
                        <Input placeholder="Pesquisar pedido" />
                        <Button size="icon" className="absolute right-0">
                            <Search size={18} />
                        </Button>
                    </div>
                    <Select>
                        <SelectTrigger className="w-[120px]">
                            <SelectValue placeholder="Filtrar por" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="light">Cliente</SelectItem>
                            <SelectItem value="dark">Mesa</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <CategoriesAllList initialCategories={categories}/>
            </Card>
        </main>
    )
}
