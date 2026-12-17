import { headers } from "next/headers";
import { ModalFormTable } from "@/components/modal-form-table";
import { TablesAllList } from "@/components/tables-all-list";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getTables, getUsers } from "@/lib/firebase/firestore-admin";
import { Search } from "lucide-react";

export default async function page() {
  const headersList = headers();
  const host = (await headersList).get("host");
  const protocol = (await headersList).get("x-forwarded-proto") || "http";
  const currentUrl = `${protocol}://${host}`;
 
  const tables = await getTables();
  const attendants = await getUsers({ role: "attendant" });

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
          <ModalFormTable />
        </div>
        <TablesAllList
          currentUrl={currentUrl}
          initialTables={tables}
          attendants={attendants}
        />
      </Card>
    </main>
  );
}
