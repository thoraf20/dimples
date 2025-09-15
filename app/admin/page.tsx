"use client";

import { useOrders } from "@/context/OrderContext";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AdminPage() {
  const { orders, updateOrderStatus } = useOrders();

  if (orders.length === 0) {
    return (
      <div className="max-w-3xl mx-auto py-12 px-6 text-center">
        <h1 className="text-2xl font-bold text-[var(--color-primary)] mb-4">
          Admin Dashboard
        </h1>
        <p className="text-gray-600">No orders yet.</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold text-[var(--color-primary)] mb-8">
        Admin Dashboard
      </h1>

      <div className="grid gap-6">
        {orders.map((order) => (
          <Card key={order.id} className="shadow-md">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">
                Order #{order.id}
              </CardTitle>
              <Badge
                className={
                  order.status === "Pending"
                    ? "bg-yellow-400 text-black"
                    : "bg-green-500 text-white"
                }
              >
                {order.status}
              </Badge>
            </CardHeader>

            <CardContent>
              <p className="text-sm text-gray-600 mb-3">
                Placed on:{" "}
                <span className="font-medium">
                  {new Date(order.date).toLocaleString()}
                </span>
              </p>

              <ul className="text-sm mb-3 list-disc pl-5">
                {order.items.map((item) => (
                  <li key={item.id}>
                    {item.name} × {item.qty}
                  </li>
                ))}
              </ul>

              <p className="font-bold text-[var(--color-secondary)]">
                Total: ₦{order.total.toLocaleString()}
              </p>

              <div className="mt-4 text-sm">
                <p>
                  <span className="font-medium">Customer:</span>{" "}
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

              {order.status === "Pending" && (
                <Button
                  onClick={() => updateOrderStatus(order.id, "Delivered")}
                  className="mt-4"
                >
                  Mark as Delivered
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
