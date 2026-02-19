import { ReactNode } from 'react';
import { useInternetIdentity } from '@/hooks/useInternetIdentity';
import { useOrders } from './useOrders';
import { isUnauthorizedError } from './isUnauthorizedError';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ShieldAlert, LogIn } from 'lucide-react';

interface OrdersAccessGateProps {
  children: ReactNode;
}

export function OrdersAccessGate({ children }: OrdersAccessGateProps) {
  const { identity, login, isLoggingIn, isInitializing } = useInternetIdentity();
  const { isError, error } = useOrders();

  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  // Check if the error is authorization-related
  const hasAuthError = isError && isUnauthorizedError(error);

  // Wait for initialization to complete before showing unauthenticated state
  // This prevents flashing the login prompt during initial auth restoration
  if (isInitializing) {
    return null;
  }

  // Show auth guidance if not authenticated or if there's an auth error
  if (!isAuthenticated || hasAuthError) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-full bg-primary/10">
                <ShieldAlert className="w-6 h-6 text-primary" />
              </div>
              <div>
                <CardTitle>Sign In Required</CardTitle>
                <CardDescription>
                  You need to sign in to access and manage orders
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <AlertTitle>Why sign in?</AlertTitle>
              <AlertDescription>
                Signing in allows you to securely add, view, and manage your order data.
                Your data is protected and only accessible to you.
              </AlertDescription>
            </Alert>

            <Button
              onClick={login}
              disabled={isLoggingIn}
              className="w-full"
              size="lg"
            >
              <LogIn className="w-4 h-4 mr-2" />
              {isLoggingIn ? 'Signing in...' : 'Sign In with Internet Identity'}
            </Button>

            <p className="text-sm text-muted-foreground text-center">
              Internet Identity is a secure, privacy-preserving authentication system
              that doesn't require passwords or personal information.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <>{children}</>;
}
