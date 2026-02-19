import { ReactNode } from 'react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface AsyncStateProps {
  isLoading: boolean;
  isError: boolean;
  error?: Error | null | unknown;
  onRetry?: () => void;
  loadingComponent?: ReactNode;
  children: ReactNode;
}

export function AsyncState({
  isLoading,
  isError,
  error,
  onRetry,
  loadingComponent,
  children,
}: AsyncStateProps) {
  if (isLoading) {
    return loadingComponent || <DefaultLoadingState />;
  }

  if (isError) {
    // Extract error message with better handling
    let errorMessage = 'Something went wrong. Please try again.';
    let errorDetails: string | null = null;

    if (error instanceof Error) {
      errorMessage = error.message;
      if (error.stack) {
        errorDetails = error.stack.split('\n')[0];
      }
    } else if (typeof error === 'string') {
      errorMessage = error;
    } else if (error && typeof error === 'object') {
      if ('message' in error && typeof (error as any).message === 'string') {
        errorMessage = (error as any).message;
      }
      // Try to get additional details
      try {
        const errorStr = JSON.stringify(error);
        if (errorStr && errorStr !== '{}') {
          errorDetails = errorStr;
        }
      } catch {
        // Ignore stringify errors
      }
    }

    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription className="space-y-2">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1 space-y-1">
              <p>{errorMessage}</p>
              {errorDetails && errorDetails !== errorMessage && (
                <p className="text-xs opacity-75 font-mono break-all">
                  {errorDetails}
                </p>
              )}
            </div>
            {onRetry && (
              <Button
                variant="outline"
                size="sm"
                onClick={onRetry}
                className="shrink-0"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Retry
              </Button>
            )}
          </div>
        </AlertDescription>
      </Alert>
    );
  }

  return <>{children}</>;
}

function DefaultLoadingState() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
      <Skeleton className="h-12 w-full" />
    </div>
  );
}
