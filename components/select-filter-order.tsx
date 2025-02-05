"use client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { DocumentData } from "firebase/firestore";
import { useRouter, useSearchParams } from "next/navigation";

interface SelectFilterOrderProps {
  tables: DocumentData[];
  attendants: DocumentData[];
}

export function SelectFilterOrder({
  tables,
  attendants,
}: SelectFilterOrderProps) {
  const { replace } = useRouter();
  const searchParams = useSearchParams();
  const filter = searchParams.get("filter");

  function handleSelectFilter(value: string) {
    const params = new URLSearchParams();
    if (value) {
      params.set("filter", value);
    }
    replace(`?${params.toString()}`);
  }

  return (
    <div className="flex gap-5">
      <Select
        onValueChange={(value) => handleSelectFilter(value)}
        defaultValue={filter ? filter : ""}
      >
        <SelectTrigger className="w-[120px]">
          <SelectValue placeholder="Filtrar por" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="attedant">Atendente</SelectItem>
          <SelectItem value="table">Mesa</SelectItem>
        </SelectContent>
      </Select>

      {filter === "table" && (
        <Select onValueChange={(value) => handleSelectFilter(value)}>
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Selecione a mesa" />
          </SelectTrigger>
          <SelectContent>
            {tables.map((table) => (
              <SelectItem key={table.id} value={table.id}>
                Nº {table.number}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
      {filter === "attedant" && (
        <Select onValueChange={(value) => handleSelectFilter(value)}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Selecione o atendente" />
          </SelectTrigger>
          <SelectContent>
            {attendants.map((attendant) => (
              <SelectItem key={attendant.id} value={attendant.id}>
                {attendant.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      )}
    </div>
  );
}
