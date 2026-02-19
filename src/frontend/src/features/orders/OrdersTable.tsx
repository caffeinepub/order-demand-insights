import { useOrders, useDeleteOrder } from './useOrders';
import { AsyncState } from '@/components/AsyncState';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Trash2 } from 'lucide-react';
import { formatDate, formatTime, formatAmount } from './ordersFormatters';
import { formatOrderType } from './orderTypeUtils';

export function OrdersTable() {
  const { data: orders, isLoading, isError, error, refetch } = useOrders();
  const deleteOrderMutation = useDeleteOrder();

  const handleDelete = async (orderId: bigint) => {
    await deleteOrderMutation.mutateAsync(orderId);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Orders</CardTitle>
        <CardDescription>View and manage your order history</CardDescription>
      </CardHeader>
      <CardContent>
        <AsyncState isLoading={isLoading} isError={isError} error={error} onRetry={refetch}>
          {!orders || orders.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No orders yet. Add your first order above.
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => {
                    const date = formatDate(order.timestamp);
                    const time = formatTime(order.timestamp);
                    return (
                      <TableRow key={order.id.toString()}>
                        <TableCell>{date}</TableCell>
                        <TableCell>{time}</TableCell>
                        <TableCell>{formatOrderType(order.orderType)}</TableCell>
                        <TableCell className="text-right">{formatAmount(order.amount)}</TableCell>
                        <TableCell className="text-right">
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-destructive hover:text-destructive"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Delete Order</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Are you sure you want to delete this order? This action cannot be undone.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                  onClick={() => handleDelete(order.id)}
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                >
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </AsyncState>
      </CardContent>
    </Card>
  );
}
