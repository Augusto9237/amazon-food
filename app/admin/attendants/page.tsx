import { ListAllAttendants } from "@/components/list-all-attendants";
import { ModalFormAttendants } from "@/components/modal-form-attendants";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getUsers } from "@/lib/firebase/firestore-admin";
import { Search } from "lucide-react";

export default async function Page(){
    const attendants = await getUsers({ role: "attendant" });

    return(
        <main className="p-5 w-full max-md:max-w-[100vw] overflow-hidden">
            <Card className="p-5 space-y-4">
                <div className="flex items-center justify-between p-0 gap-4">
                    <div className="flex w-full lg:max-w-screen-md relative">
                        <Input placeholder="Pesquisar Atendente>" />
                        <Button size="icon" className="absolute right-0">
                            <Search size={18} />
                        </Button>
                    </div>
                    <ModalFormAttendants/>
                </div>
                <ListAllAttendants initialAttendants={attendants}/>
            </Card>
    </main>
    )
}