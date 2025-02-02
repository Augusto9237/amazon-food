import { DocumentData } from "firebase/firestore";

export function serializeOrders(orders: DocumentData[]) {
    return orders.map((order) => ({
        id: order.id,
        table: order.table,
        subtotal: order.subtotal,
        createdAt: order.createdAt,
        total: order.total,
        customerEmail: order.customerEmail,
        status: order.status,
        tableId: order.tableId,
        tableNumber: order.tableNumber,
        attendantId: order.attendantId,
        attendantName: order.attendantName,
        customerPhoto: order.customerPhoto,
        customerName: order.customerName,
        items: order.items,
        rate: order.rate,
        numberOrder: order.numberOrder
    }));
}