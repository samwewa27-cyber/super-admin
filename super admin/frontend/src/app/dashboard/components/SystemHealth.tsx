// SystemHealth Component - Shows system status

interface SystemHealthStatus {
  overall: 'excellent' | 'good' | 'warning' | 'critical';
  server: 'operational' | 'warning' | 'down';
  database: 'operational' | 'warning' | 'down';
  storage: 'operational' | 'warning' | 'down';
  security: 'operational' | 'warning' | 'down';
}

interface SystemHealthProps {
  data: SystemHealthStatus;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'excellent':
    case 'operational':
      return 'text-green-600 bg-green-50';
    case 'warning':
      return 'text-yellow-600 bg-yellow-50';
    case 'critical':
    case 'down':
      return 'text-red-600 bg-red-50';
    default:
      return 'text-gray-600 bg-gray-50';
  }
};

const getStatusDot = (status: string) => {
  switch (status) {
    case 'excellent':
    case 'operational':
      return 'bg-green-600';
    case 'warning':
      return 'bg-yellow-600';
    case 'critical':
    case 'down':
      return 'bg-red-600';
    default:
      return 'bg-gray-600';
  }
};

export default function SystemHealth({ data }: SystemHealthProps) {
  const systems = [
    { name: 'Server Status', status: data.server },
    { name: 'Database', status: data.database },
    { name: 'Storage', status: data.storage },
    { name: 'Security', status: data.security }
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-100">
      <h2 className="text-lg font-bold text-gray-900 mb-4">System Health</h2>
      
      <div className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200">
        <p className="text-green-700 font-semibold flex items-center">
          <span className={`w-3 h-3 rounded-full ${getStatusDot(data.overall)} mr-2`} />
          Excellent
        </p>
        <p className="text-green-600 text-sm mt-1">All systems operational</p>
      </div>

      <div className="space-y-3">
        {systems.map((system, index) => (
          <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-gray-200 hover:bg-gray-50">
            <span className="text-sm font-medium text-gray-700">{system.name}</span>
            <div className="flex items-center">
              <span className={`w-2 h-2 rounded-full ${getStatusDot(system.status)} mr-2`} />
              <span className="text-sm text-gray-600 capitalize">{system.status}</span>
            </div>
          </div>
        ))}
      </div>

      <a href="#" className="text-blue-600 text-sm font-medium mt-4 inline-block hover:underline">
        View System Health
      </a>
    </div>
  );
}
