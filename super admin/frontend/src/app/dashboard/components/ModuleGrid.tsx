// ModuleGrid Component - Shows available modules

interface Module {
  id: string;
  name: string;
  icon: string;
  href: string;
}

const modules: Module[] = [
  { id: '1', name: 'Companies', icon: '🏢', href: '/app/companies' },
  { id: '2', name: 'Employees', icon: '👤', href: '/app/employees' },
  { id: '3', name: 'Attendance', icon: '📋', href: '/app/attendance' },
  { id: '4', name: 'Payroll', icon: '💰', href: '/app/payroll' },
  { id: '5', name: 'Projects', icon: '📊', href: '/app/projects' },
  { id: '6', name: 'Recruitment', icon: '👥', href: '/app/recruitment' },
  { id: '7', name: 'Clients', icon: '🤝', href: '/app/clients' },
  { id: '8', name: 'Finance', icon: '💵', href: '/app/finance' },
  { id: '9', name: 'Assets', icon: '🚚', href: '/app/assets' },
  { id: '10', name: 'Inventory', icon: '📦', href: '/app/inventory' },
  { id: '11', name: 'Reports', icon: '📈', href: '/app/reports' },
  { id: '12', name: 'Analytics', icon: '📉', href: '/app/analytics' }
];

export default function ModuleGrid() {
  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-100">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Top Modules</h2>
      
      <div className="grid grid-cols-6 gap-4">
        {modules.map((module) => (
          <a
            key={module.id}
            href={module.href}
            className="flex flex-col items-center p-4 rounded-lg hover:bg-gray-50 border border-gray-200 hover:border-gray-300 transition-colors text-center"
          >
            <div className="text-3xl mb-2">{module.icon}</div>
            <span className="text-xs text-gray-700 font-medium">{module.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
