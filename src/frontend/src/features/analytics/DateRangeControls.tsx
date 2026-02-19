import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar, X } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface DateRangeControlsProps {
  onRangeChange: (from: Date | null, to: Date | null) => void;
  hasActiveRange: boolean;
}

export function DateRangeControls({ onRangeChange, hasActiveRange }: DateRangeControlsProps) {
  const [fromValue, setFromValue] = useState('');
  const [toValue, setToValue] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleApply = () => {
    if (!fromValue && !toValue) {
      setValidationError('Please select at least one date');
      return;
    }

    const fromDate = fromValue ? new Date(fromValue) : null;
    const toDate = toValue ? new Date(toValue) : null;

    if (fromDate && toDate && fromDate > toDate) {
      setValidationError('From date must be before or equal to To date');
      return;
    }

    setValidationError(null);
    onRangeChange(fromDate, toDate);
  };

  const handleClear = () => {
    setFromValue('');
    setToValue('');
    setValidationError(null);
    onRangeChange(null, null);
  };

  return (
    <div className="space-y-3 p-4 border rounded-lg bg-card">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-muted-foreground" />
          <h3 className="text-sm font-medium">Custom Date Range</h3>
        </div>
        {hasActiveRange && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClear}
            className="h-8 px-2"
          >
            <X className="w-4 h-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="from-date" className="text-sm">
            From
          </Label>
          <Input
            id="from-date"
            type="datetime-local"
            value={fromValue}
            onChange={(e) => {
              setFromValue(e.target.value);
              setValidationError(null);
            }}
            className="w-full"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="to-date" className="text-sm">
            To
          </Label>
          <Input
            id="to-date"
            type="datetime-local"
            value={toValue}
            onChange={(e) => {
              setToValue(e.target.value);
              setValidationError(null);
            }}
            className="w-full"
          />
        </div>
      </div>

      {validationError && (
        <Alert variant="destructive">
          <AlertDescription>{validationError}</AlertDescription>
        </Alert>
      )}

      <Button
        onClick={handleApply}
        className="w-full"
        disabled={!fromValue && !toValue}
      >
        Apply Date Range
      </Button>
    </div>
  );
}
