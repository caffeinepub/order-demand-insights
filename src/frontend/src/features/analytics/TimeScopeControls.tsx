import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { guardTimeScope } from './timeScopeGuards';
import type { TimeScope } from './analyticsTypes';

interface TimeScopeControlsProps {
  value: TimeScope;
  onChange: (value: TimeScope) => void;
  disabled?: boolean;
}

export function TimeScopeControls({ value, onChange, disabled = false }: TimeScopeControlsProps) {
  // Guard the incoming value at component boundary
  const guardedValue = guardTimeScope(value, 'TimeScopeControls.value');

  const handleValueChange = (newValue: string) => {
    if (disabled) return;
    
    // Guard and validate the new value before calling onChange
    const guarded = guardTimeScope(newValue, 'TimeScopeControls.onChange');
    onChange(guarded);
  };

  // When disabled (custom range active), render a static non-interactive presentation
  if (disabled) {
    return (
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-medium text-muted-foreground">Time Period</h3>
        <div className="inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground opacity-50 w-full">
          <div className="grid w-full grid-cols-3 gap-1">
            <div className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all ${guardedValue === 'today' ? 'bg-background text-foreground shadow-sm' : ''}`}>
              Today
            </div>
            <div className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all ${guardedValue === 'week' ? 'bg-background text-foreground shadow-sm' : ''}`}>
              This Week
            </div>
            <div className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all ${guardedValue === 'month' ? 'bg-background text-foreground shadow-sm' : ''}`}>
              This Month
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Interactive mode: use shadcn-ui Tabs component
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-sm font-medium text-muted-foreground">Time Period</h3>
      <Tabs
        value={guardedValue}
        onValueChange={handleValueChange}
      >
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="today">
            Today
          </TabsTrigger>
          <TabsTrigger value="week">
            This Week
          </TabsTrigger>
          <TabsTrigger value="month">
            This Month
          </TabsTrigger>
        </TabsList>
      </Tabs>
    </div>
  );
}
