import { ReactNode, useState } from 'react';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { LayoutDashboard, ShoppingCart, Menu, Plus, Briefcase } from 'lucide-react';
import { cn } from '@/lib/utils';
import { LoginButton } from '@/components/auth/LoginButton';

type Section = 'dashboard' | 'orders' | 'services';

interface AppShellProps {
  children: ReactNode;
  activeSection: Section;
  onSectionChange: (section: Section) => void;
}

export function AppShell({ children, activeSection, onSectionChange }: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'unknown-app';

  const navItems = [
    { id: 'dashboard' as Section, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'orders' as Section, label: 'Orders', icon: ShoppingCart },
    { id: 'services' as Section, label: 'Services', icon: Briefcase },
  ];

  const NavContent = ({ mobile = false }: { mobile?: boolean }) => (
    <nav className="space-y-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;
        return (
          <Button
            key={item.id}
            variant={isActive ? 'secondary' : 'ghost'}
            className={cn(
              'w-full justify-start',
              isActive && 'bg-secondary'
            )}
            onClick={() => {
              onSectionChange(item.id);
              if (mobile) setMobileMenuOpen(false);
            }}
          >
            <Icon className="w-4 h-4 mr-2" />
            {item.label}
          </Button>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {/* Mobile menu trigger */}
              <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild className="lg:hidden">
                  <Button variant="ghost" size="icon">
                    <Menu className="w-5 h-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-64">
                  <div className="py-4">
                    <NavContent mobile />
                  </div>
                </SheetContent>
              </Sheet>

              <img
                src="/assets/generated/zenture-logo.dim_256x256.png"
                alt="Zenture Data Logo"
                className="w-10 h-10 rounded-lg"
              />
              <div>
                <h1 className="text-2xl font-bold tracking-tight">Zenture Data</h1>
                <p className="text-sm text-muted-foreground hidden sm:block">
                  Track and analyze your order patterns
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="default"
                size="sm"
                onClick={() => onSectionChange('orders')}
                className="hidden sm:flex"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Order
              </Button>
              <LoginButton />
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-64 border-r bg-card">
          <div className="p-4">
            <NavContent />
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 container mx-auto px-4 py-8">
          {children}
        </main>
      </div>

      <footer className="border-t bg-card mt-auto">
        <div className="container mx-auto px-4 py-6">
          <Separator className="mb-4" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} Zenture Data. All rights reserved.</p>
            <p>
              Built with ❤️ using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-foreground hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
