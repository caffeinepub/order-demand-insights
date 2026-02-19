import { useState } from 'react';
import { AppShell } from './components/layout/AppShell';
import { OrderEntryForm } from './features/orders/OrderEntryForm';
import { OrdersTable } from './features/orders/OrdersTable';
import { AnalyticsDashboard } from './features/analytics/AnalyticsDashboard';
import { OrdersAccessGate } from './features/orders/OrdersAccessGate';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ServicesView } from './features/services/ServicesView';

type Section = 'dashboard' | 'orders' | 'services';

function AppContent() {
  const [activeSection, setActiveSection] = useState<Section>('dashboard');

  const handleAddOrderClick = () => {
    setActiveSection('orders');
  };

  return (
    <ErrorBoundary>
      <AppShell activeSection={activeSection} onSectionChange={setActiveSection}>
        {activeSection === 'dashboard' && (
          <AnalyticsDashboard onAddOrderClick={handleAddOrderClick} />
        )}
        {activeSection === 'orders' && (
          <OrdersAccessGate>
            <div className="space-y-6">
              <OrderEntryForm />
              <OrdersTable />
            </div>
          </OrdersAccessGate>
        )}
        {activeSection === 'services' && <ServicesView />}
      </AppShell>
    </ErrorBoundary>
  );
}

export default AppContent;
