"use client";

import { useOrders } from "@/context/OrderContext";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function OrdersPage() {
  const { orders } = useOrders();

  if (orders.length === 0) {
    return (
      <div className="max-w-3xl mx-auto py-12 px-6 text-center">
        <h1 className="text-2xl font-bold text-[var(--color-primary)] mb-4">
          My Orders
        </h1>
        <p className="text-gray-600">You have not placed any orders yet.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold text-[var(--color-primary)] mb-8">
        My Orders
      </h1>

      <div className="grid gap-6">
        {orders.map((order) => (
          <Card key={order.id} className="shadow-md">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">
                Order #{order.id}
              </CardTitle>
              <Badge className="bg-yellow-400 text-black">Pending</Badge>
            </CardHeader>

            <CardContent>
              <div className="text-sm text-gray-600 mb-3">
                Placed on:{" "}
                <span className="font-medium text-gray-800">
                  {new Date(order.date).toLocaleString()}
                </span>
              </div>

              <ul className="text-gray-700 text-sm mb-4 list-disc pl-5">
                {order.items.map((item) => (
                  <li key={item.id}>
                    {item.name} × {item.qty}
                  </li>
                ))}
              </ul>

              <p className="font-bold text-[var(--color-secondary)] text-lg">
                Total: ₦{order.total.toLocaleString()}
              </p>

              <div className="mt-4 text-sm text-gray-600">
                <p>
                  <span className="font-medium">Name:</span>{" "}
                  {order.customer.name}
                </p>
                <p>
                  <span className="font-medium">Phone:</span>{" "}
                  {order.customer.phone}
                </p>
                <p>
                  <span className="font-medium">Address:</span>{" "}
                  {order.customer.address}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
