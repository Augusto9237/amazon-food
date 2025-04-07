'use client'
import { getOrdersSnapshot } from '@/lib/firebase/firestore';
import { formaterCurrency } from '@/utils/formater-currency';
import { DocumentData } from 'firebase/firestore';
import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react'
import { Skeleton } from './ui/skeleton';

interface TotalOrdersAttendantsProps {
    initialOrders: DocumentData[]
}
export default function TotalOrdersAttendants({ initialOrders }: TotalOrdersAttendantsProps) {
    const { data: session } = useSession();
    const [orders, setOrders] = useState<DocumentData[]>(initialOrders);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        setLoading(true);

        if (session?.user?.id) {
            getOrdersSnapshot(
                (data: DocumentData) => {
                    setOrders(data.results);
                    setLoading(false);
                },
                {
                    attendantId: session.user.id,
                }
            );
        }
        setLoading(false);
    }, [session]);

    const total = orders.reduce((total, order) => {
        return total + order.total
    }, 0)
    return (
        <>
            {
                loading && <Skeleton className="h-[18px] w-20" />
            }
            {!loading && (
                <h1 className="text-lg max-sm:text-sm max-md:text-base font-bold text-center text-nowrap">
                    Total: {formaterCurrency(Number(total))}
                </h1>)
            }
        </>
    )
}
