// RecentActivities Component - Shows recent activity feed

interface Activity {
  id: number;
  title: string;
  timestamp: string;
  type: 'company' | 'attendance' | 'project' | 'payment' | 'user';
}

interface RecentActivitiesProps {
  activities: Activity[];
}

const getActivityIcon = (type: string) => {
  switch (type) {
    case 'company':
      return '🏢';
    case 'attendance':
      return '👤';
    case 'project':
      return '📋';
    case 'payment':
      return '💰';
    case 'user':
      return '👥';
    default:
      return '📌';
  }
};

export default function RecentActivities({ activities }: RecentActivitiesProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-900">Recent Activities</h2>
        <a href="#" className="text-blue-600 text-sm font-medium hover:underline">
          View All Activities
        </a>
      </div>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start">
            <div className="text-2xl mr-3 flex-shrink-0">
              {getActivityIcon(activity.type)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900">{activity.title}</p>
              <p className="text-xs text-gray-500 mt-1">{activity.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
