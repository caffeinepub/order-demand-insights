import { useState } from 'react';
import { useAddOrder } from './useOrders';
import { getAddOrderErrorMessage } from './getAddOrderErrorMessage';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Plus } from 'lucide-react';
import { OrderType } from '@/backend';

export function OrderEntryForm() {
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [time, setTime] = useState(() => {
    const now = new Date();
    return now.toTimeString().slice(0, 5);
  });
  const [amount, setAmount] = useState('');
  const [orderType, setOrderType] = useState<OrderType | ''>('');
  const [error, setError] = useState('');

  const addOrderMutation = useAddOrder();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      setError('Amount must be a positive number');
      return;
    }

    if (!orderType) {
      setError('Please select an order type');
      return;
    }

    const dateTime = new Date(`${date}T${time}`);
    const timestamp = BigInt(dateTime.getTime()) * BigInt(1_000_000);

    try {
      await addOrderMutation.mutateAsync({
        timestamp,
        amount: BigInt(Math.round(amountNum)),
        orderType: orderType as OrderType,
      });

      // Reset form on success
      setAmount('');
      setOrderType('');
      const now = new Date();
      setDate(now.toISOString().split('T')[0]);
      setTime(now.toTimeString().slice(0, 5));
    } catch (err) {
      setError(getAddOrderErrorMessage(err));
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add New Order</CardTitle>
        <CardDescription>Enter order details including Services and Fashion Items with amount and date/time</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="orderType">Order Type *</Label>
            <Select value={orderType} onValueChange={(value) => setOrderType(value as OrderType)}>
              <SelectTrigger id="orderType">
                <SelectValue placeholder="Select order type (Services or Fashion Items)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={OrderType.sales}>Services</SelectItem>
                <SelectItem value={OrderType.fashion}>Fashion Items</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date *</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Time *</Label>
              <Input
                id="time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">Order Amount (₹) *</Label>
            <Input
              id="amount"
              type="number"
              step="1"
              min="1"
              placeholder="Enter amount in rupees"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={addOrderMutation.isPending}
          >
            {addOrderMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Adding Order...
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 mr-2" />
                Add Order
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
