// QuickActions Component - Shows quick action shortcuts

interface QuickAction {
  id: string;
  label: string;
  icon: string;
  href: string;
}

const defaultActions: QuickAction[] = [
  { id: '1', label: 'Add New Company', icon: '🏢', href: '/app/companies/new' },
  { id: '2', label: 'Add New Employee', icon: '👤', href: '/app/employees/new' },
  { id: '3', label: 'Create New Project', icon: '📋', href: '/app/projects/new' },
  { id: '4', label: 'Post Announcement', icon: '📢', href: '/app/announcements/new' },
  { id: '5', label: 'Generate Payroll', icon: '💰', href: '/app/payroll/generate' },
  { id: '6', label: 'Create Invoice', icon: '📄', href: '/app/finance/invoices/new' }
];

interface QuickActionsProps {
  actions?: QuickAction[];
}

export default function QuickActions({ actions = defaultActions }: QuickActionsProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-100">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h2>
      
      <div className="space-y-2">
        {actions.map((action) => (
          <a
            key={action.id}
            href={action.href}
            className="flex items-center p-3 rounded-lg hover:bg-gray-50 border border-gray-200 hover:border-gray-300 transition-colors"
          >
            <span className="text-xl mr-3">{action.icon}</span>
            <span className="text-sm text-gray-700 font-medium">{action.label}</span>
            <span className="ml-auto text-gray-400">→</span>
          </a>
        ))}
      </div>
    </div>
  );
}
