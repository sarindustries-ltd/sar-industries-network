import React, { useState } from 'react';
import { Layout } from './components/ui/Layout';
import { Dashboard } from './components/views/Dashboard';
import { ProductManager } from './components/views/ProductManager';
import { TenantManager } from './components/views/TenantManager';
import { Infrastructure } from './components/views/Infrastructure';
import { AiCopilot } from './components/views/AiCopilot';
import { UserManagement } from './components/views/UserManagement';
import { ViewState, User, UserRole } from './types';

// Mock authenticated user
const mockUser: User = {
  id: 'sar-001',
  name: 'Saiful Alam Rafi',
  email: 'founder@sar-industries.net',
  role: UserRole.SUPER_ADMIN,
  avatarUrl: 'https://ui-avatars.com/api/?name=Saiful+Alam+Rafi&background=6366f1&color=fff'
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);

  const renderView = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <Dashboard />;
      case ViewState.PRODUCTS:
        return <ProductManager />;
      case ViewState.TENANTS:
        return <TenantManager />;
      case ViewState.USER_MANAGEMENT:
        return <UserManagement />;
      case ViewState.INFRASTRUCTURE:
        return <Infrastructure />;
      case ViewState.AI_COPILOT:
        return <AiCopilot />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout 
      currentView={currentView} 
      onNavigate={setCurrentView}
      currentUser={mockUser}
    >
      {renderView()}
    </Layout>
  );
};

export default App;