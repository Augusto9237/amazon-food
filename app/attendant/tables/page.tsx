import { headers } from "next/headers";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getTables} from "@/lib/firebase/firestore-admin";
import { Search } from "lucide-react";
import { auth } from "@/auth";
import { TablesAllListAttendant } from "@/components/tables-all-list-attendant";

export default async function page() {
    const session = await auth()
    const headersList = headers();
    const host = (await headersList).get("host");
    const protocol = (await headersList).get("x-forwarded-proto") || "http";
    const currentUrl = `${protocol}://${host}`;

    const tables = await getTables({ attendantId: session?.user?.id });

    return (
        <main className="p-5 w-full max-md:max-w-[100vw] overflow-hidden">
            <Card className="p-5 space-y-4">
                <div className="flex items-center justify-between p-0 gap-4">
                    <div className="flex w-full lg:max-w-screen-md relative">
                        <Input placeholder="Pesquisar Mesa" />
                        <Button size="icon" className="absolute right-0">
                            <Search size={18} />
                        </Button>
                    </div>
                </div>
                <TablesAllListAttendant
                currentUrl={currentUrl}
                initialTables={tables}
                />
            </Card>
        </main>
    );
}
