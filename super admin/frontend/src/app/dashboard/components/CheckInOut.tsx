// CheckInOut Component - Shows check-in/out overview

interface CheckInOutProps {
  checkedIn: number;
  lastCheckIn: string;
  checkedOut: number;
  lastCheckOut: string;
}

export default function CheckInOut({ 
  checkedIn, 
  lastCheckIn, 
  checkedOut, 
  lastCheckOut 
}: CheckInOutProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6 border border-gray-100">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Check In / Out Overview</h2>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-600 text-sm font-medium">Checked In</p>
              <p className="text-2xl font-bold text-blue-900 mt-1">{checkedIn}</p>
            </div>
            <div className="text-3xl">✓</div>
          </div>
          <p className="text-xs text-blue-600 mt-2">Last check in</p>
          <p className="text-sm text-blue-900 font-semibold">{lastCheckIn}</p>
        </div>

        <div className="p-4 rounded-lg bg-red-50 border border-red-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-600 text-sm font-medium">Checked Out</p>
              <p className="text-2xl font-bold text-red-900 mt-1">{checkedOut}</p>
            </div>
            <div className="text-3xl">→</div>
          </div>
          <p className="text-xs text-red-600 mt-2">Last check out</p>
          <p className="text-sm text-red-900 font-semibold">{lastCheckOut}</p>
        </div>
      </div>

      <a href="#" className="text-blue-600 text-sm font-medium mt-4 inline-block hover:underline">
        View Live Attendance
      </a>
    </div>
  );
}
