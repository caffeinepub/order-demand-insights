import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';

type TypeFilterValue = 'all' | 'sales' | 'fashion';

interface TypeFilterControlsProps {
  value: TypeFilterValue;
  onChange: (value: TypeFilterValue) => void;
}

export function TypeFilterControls({ value, onChange }: TypeFilterControlsProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="type-filter">Order Type</Label>
      <Select
        value={value}
        onValueChange={(val) => onChange(val as TypeFilterValue)}
      >
        <SelectTrigger id="type-filter" className="w-full sm:w-[180px]">
          <SelectValue placeholder="All Types" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Types</SelectItem>
          <SelectItem value="sales">Services</SelectItem>
          <SelectItem value="fashion">Fashion Items</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
