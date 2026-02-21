import React from 'react';
import { Order } from '../backend';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download } from 'lucide-react';

interface OrdersTableProps {
  orders: Order[];
}

export function OrdersTable({ orders }: OrdersTableProps) {
  const getSizeLabel = (size: string): string => {
    switch (size) {
      case 'small':
        return '100ml';
      case 'medium':
        return '350ml';
      case 'large':
        return '500ml';
      default:
        return size;
    }
  };

  const formatDate = (timestamp: bigint): string => {
    const date = new Date(Number(timestamp) / 1000000); // Convert nanoseconds to milliseconds
    return date.toLocaleString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const exportToCSV = () => {
    const headers = [
      'Order ID',
      'Customer Name',
      'Email',
      'Phone',
      'Items',
      'Total Amount',
      'Shipping Cost',
      'BOGO Status',
      'Order Date',
      'Address',
    ];

    const rows = orders.map(order => {
      const items = order.orderedProducts
        .map(item => `${getSizeLabel(item.productSize)}:${item.quantity}`)
        .join('; ');

      return [
        order.orderId.toString(),
        order.customerName,
        '', // Email not in current schema
        order.contactNumber,
        items,
        `₹${Number(order.totalPrice)}`,
        `₹${Number(order.shippingCost)}`,
        order.isPromotion ? 'Yes' : 'No',
        formatDate(order.timestamp),
        order.customerAddress,
      ];
    });

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
    link.setAttribute('href', url);
    link.setAttribute('download', `kesh-amrit-orders-${timestamp}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Sort orders by date (newest first)
  const sortedOrders = [...orders].sort((a, b) => 
    Number(b.timestamp) - Number(a.timestamp)
  );

  if (orders.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="inline-block mb-4">
          <img 
            src="/assets/generated/lotus-icon.dim_150x150.png" 
            alt="No orders" 
            className="w-20 h-20 opacity-40"
          />
        </div>
        <p className="text-brown-light text-lg font-display">
          No orders yet
        </p>
        <p className="text-muted-foreground text-sm mt-2">
          Orders will appear here once customers start placing them
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button
          onClick={exportToCSV}
          variant="outline"
          size="sm"
          className="border-gold/30 hover:bg-gold/10"
        >
          <Download className="h-4 w-4 mr-2" />
          Export to CSV
        </Button>
      </div>

      <div className="rounded-lg border border-gold/20 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-cream-dark hover:bg-cream-dark border-b border-gold/20">
                <TableHead className="font-semibold text-brown-dark">Order ID</TableHead>
                <TableHead className="font-semibold text-brown-dark">Customer</TableHead>
                <TableHead className="font-semibold text-brown-dark">Phone</TableHead>
                <TableHead className="font-semibold text-brown-dark">Items</TableHead>
                <TableHead className="font-semibold text-brown-dark">Total</TableHead>
                <TableHead className="font-semibold text-brown-dark">Shipping</TableHead>
                <TableHead className="font-semibold text-brown-dark">BOGO</TableHead>
                <TableHead className="font-semibold text-brown-dark">Date</TableHead>
                <TableHead className="font-semibold text-brown-dark">Address</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sortedOrders.map((order) => (
                <TableRow 
                  key={order.orderId.toString()} 
                  className="hover:bg-cream/50 border-b border-gold/10"
                >
                  <TableCell className="font-medium text-brown-dark">
                    #{order.orderId.toString()}
                  </TableCell>
                  <TableCell className="text-brown">
                    {order.customerName}
                  </TableCell>
                  <TableCell className="text-brown text-sm">
                    {order.contactNumber}
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      {order.orderedProducts.map((item, idx) => (
                        <div key={idx} className="text-sm text-brown">
                          <span className="font-medium">{getSizeLabel(item.productSize)}</span>
                          <span className="text-muted-foreground"> × {item.quantity.toString()}</span>
                        </div>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="font-semibold text-brown-dark">
                    ₹{Number(order.totalPrice).toLocaleString()}
                  </TableCell>
                  <TableCell className="text-brown">
                    ₹{Number(order.shippingCost)}
                  </TableCell>
                  <TableCell>
                    {order.isPromotion ? (
                      <Badge className="bg-gold/20 text-brown-dark border-gold/30 hover:bg-gold/30">
                        Yes
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="border-brown/20 text-brown-light">
                        No
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-sm text-brown whitespace-nowrap">
                    {formatDate(order.timestamp)}
                  </TableCell>
                  <TableCell className="text-sm text-brown max-w-xs">
                    <div className="truncate" title={order.customerAddress}>
                      {order.customerAddress}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
