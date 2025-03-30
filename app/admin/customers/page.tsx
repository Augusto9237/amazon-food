import { CustomersAllList } from "@/components/customers-all-list";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getAllUsers } from "@/lib/firebase/users";
import { DocumentData } from "firebase/firestore";
import { Search } from "lucide-react";

export default async function Page() {
  const customers: DocumentData[] = await getAllUsers();

  function serializeUser (user: DocumentData) {
    return {
      uid: user.uid,
      email: user.email,
      emailVerified: user.emailVerified,
      displayName: user.displayName,
      photoURL: user.photoURL, // Se necessário
    };
  };

  const serializeUsersArray = (customers: DocumentData[]) => {
    return customers.map((user) => serializeUser(user));
  };

  const plainCustomers : DocumentData[] = serializeUsersArray(customers);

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
          {/* <Select>
                        <SelectTrigger className="w-[120px]">
                            <SelectValue placeholder="Filtrar por" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="light">Cliente</SelectItem>
                            <SelectItem value="dark">Mesa</SelectItem>
                        </SelectContent>
                    </Select> */}
        </div>
        <CustomersAllList initialCustomers={plainCustomers} />
      </Card>
    </main>
  );
}
