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
import { useEffect, useState } from "react";

interface SelectFilterOrderProps {
  tables: DocumentData[];
  attendants: DocumentData[];
}
const status = [
  { id: "onHold", name: "Em espera" },
  { id: "inPreparation", name: "Em preparação" },
  { id: "ready", name: "Pronto" },
  { id: "paid", name: "Pago" },
  { id: "finished", name: "Finalizado" },
];

export function SelectFilterOrder({
  tables,
  attendants,
}: SelectFilterOrderProps) {
  const { replace } = useRouter();
  const searchParams = useSearchParams();
  const filter = searchParams.get("filter");
  const value = searchParams.get('value');
  const [limit, setLimit] = useState(12);

  useEffect(() => {
    const params = new URLSearchParams(); // Obtém os parâmetros existentes da URL

    if (filter) {
      params.set("filter", filter); // Mantém o parâmetro 'filter' se ele já existir
    }

    if (value) {
      params.set("value", value); // Mantém o parâmetro 'value' se ele já existir
    }

    if (limit) {
      params.set("limit", limit.toString()); // Adiciona ou atualiza o parâmetro 'limit'
    }

    replace(`?${params.toString()}`); // Substitui a URL com os novos parâmetros
  }, [limit, filter, value, replace]);


  function handleSelectFilter(value: string) {
    const params = new URLSearchParams();
    if (value) {
      params.set("filter", value);
    }
    replace(`?${params.toString()}`);
  }

  function handleSelectValue(value: string) {
    const params = new URLSearchParams();
    if (value) {
      params.set("value", value);
    }
    replace(`?filter=${filter}&${params.toString()}`);
  }

  function handleSelectLimit(value: string) {
    setLimit(Number(value));
  }

  return (
    <div className="flex w-full items-center justify-between">
      <div className="flex gap-5 items-center">
        <Select
          onValueChange={(value) => handleSelectFilter(value)}
          defaultValue={filter ? filter : ""}
        >
          <SelectTrigger className="w-[120px] max-sm:w-[100px]">
            <SelectValue placeholder="Filtrar por" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="attendant">Atendente</SelectItem>
            <SelectItem value="table">Mesa</SelectItem>
            <SelectItem value="status">Status</SelectItem>
          </SelectContent>
        </Select>

        {filter === "table" && (
          <Select onValueChange={(value) => handleSelectValue(value)}>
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
        {filter === "attendant" && (
          <Select onValueChange={(value) => handleSelectValue(value)}>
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
        {filter === "status" && (
          <Select onValueChange={(value) => handleSelectValue(value)}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Selecione o status" />
            </SelectTrigger>
            <SelectContent>
              {status.map((item) => (
                <SelectItem key={item.id} value={item.id}>
                  {item.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>

      <div>
        <Select onValueChange={(value) => handleSelectLimit(value)} defaultValue={limit.toString()} >
          <SelectTrigger className="w-[60px]">
            <SelectValue placeholder="12" />
          </SelectTrigger>
          <SelectContent className="w-[60px] min-w-[60px] max-w-[60px]">
            {[12, 24, 36, 48, 60].map((item) => (
              <SelectItem key={item} value={item.toString()} className="w-[60px] text-center justify-center">
                {item}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
