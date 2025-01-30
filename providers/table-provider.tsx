'use client'
import { DocumentData } from 'firebase-admin/firestore';
import { createContext, useContext } from 'react';

interface TableContextProps {
    table: DocumentData
}

// Criando o Contexto para a constante table
const TableContext = createContext< TableContextProps['table'] | null>(null);

export function useTable() {
    return useContext(TableContext);
}

interface TableProviderProps {
    children: React.ReactNode;
    table: DocumentData;
}

// Provedor do Contexto para fornecer o valor da constante table
export function TableProvider({ children, table }: TableProviderProps) {
    return (
        <TableContext.Provider value={table}>
            {children}
        </TableContext.Provider>
    );
}
