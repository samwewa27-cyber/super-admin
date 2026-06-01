# Dashboard Implementation Guide

## Overview
This dashboard implementation includes:
- **Backend API**: RESTful endpoints providing dashboard statistics and data
- **Frontend Components**: Reusable React components for dashboard visualization
- **Dashboard Page**: Main dashboard layout combining all components

## Backend Setup

### 1. Install Dependencies
```bash
npm install express @prisma/client
npm install --save-dev typescript ts-node @types/express @types/node
```

### 2. API Endpoints Created
All endpoints are in `backend/src/routes/dashboard.ts`:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/dashboard/stats` | GET | Core statistics (companies, employees, projects, revenue, etc.) |
| `/api/dashboard/revenue-overview` | GET | Revenue trend data for the past 30 days |
| `/api/dashboard/project-status` | GET | Project status breakdown (completed, in progress, on hold, not started) |
| `/api/dashboard/attendance-today` | GET | Today's attendance statistics |
| `/api/dashboard/recent-activities` | GET | Recent system activities feed |
| `/api/dashboard/check-in-out` | GET | Check-in/out overview |
| `/api/dashboard/system-health` | GET | System health status |

### 3. Integrate Dashboard Routes
Add this to your main Express app file (e.g., `backend/src/index.ts` or `backend/src/app.ts`):

```typescript
import dashboardRoutes from './routes/dashboard';

// ... other imports and setup ...

app.use('/api/dashboard', dashboardRoutes);
```

### 4. Database Considerations
Make sure your Prisma schema (`prisma/schema.prisma`) includes:
- `User` model with status field
- `Employee` model
- `Attendance` model with status field and createdAt timestamp
- `Project` model with status field
- Other data models as needed

## Frontend Setup

### 1. Install Dependencies
```bash
npm install recharts
```

Recharts is already a common dependency in Next.js projects. If not installed, add it for chart visualization.

### 2. Component Structure
Dashboard components are located in:
```
frontend/src/app/dashboard/
├── page.tsx                    # Main dashboard page
└── components/
    ├── StatCard.tsx            # Statistics card component
    ├── RevenueChart.tsx        # Revenue line chart
    ├── ProjectStatusChart.tsx  # Project status donut chart
    ├── AttendanceChart.tsx     # Attendance donut chart
    ├── RecentActivities.tsx    # Activity feed
    ├── SystemHealth.tsx        # System health status
    ├── CheckInOut.tsx          # Check-in/out overview
    ├── QuickActions.tsx        # Quick action shortcuts
    └── ModuleGrid.tsx          # Module grid layout
```

### 3. Component Features

**StatCard**
- Displays key metrics with trends
- Supports custom icons
- Shows positive/negative trends

**RevenueChart**
- Line chart using Recharts
- Formatted currency on Y-axis
- Interactive tooltips

**ProjectStatusChart & AttendanceChart**
- Donut/pie charts
- Color-coded segments
- Legend display

**RecentActivities**
- Activity feed with timestamps
- Type-based icons
- Link to view all activities

**SystemHealth**
- Overall system status indicator
- Individual service status
- Color-coded health indicators

**CheckInOut**
- Dual display for check-in/out
- Last check-in/out times
- Link to live attendance

**QuickActions**
- Shortcuts to common tasks
- Default actions provided
- Customizable

**ModuleGrid**
- 12-module grid layout
- Icon-based navigation
- Links to module pages

## API Integration

The dashboard page fetches all data on component mount:

```typescript
// Fetches 7 endpoints in parallel for optimal performance
useEffect(() => {
  Promise.all([
    fetch('/api/dashboard/stats'),
    fetch('/api/dashboard/revenue-overview'),
    fetch('/api/dashboard/project-status'),
    fetch('/api/dashboard/recent-activities'),
    fetch('/api/dashboard/attendance-today'),
    fetch('/api/dashboard/check-in-out'),
    fetch('/api/dashboard/system-health')
  ]).then(responses => /* Process data */);
}, []);
```

## Styling

Dashboard uses:
- **Tailwind CSS** for styling (assumed in your project)
- **Utility classes** for responsive grid layouts
- **Color scheme**: Blue for primary, green for success, red for alerts, yellow for warnings

### Responsive Grid Layout
- Stats cards: 6 columns on desktop, responsive on mobile
- Charts: 2 columns for large displays
- System health & activities: 3 columns layout
- Module grid: 6 columns for module icons

## Customization

### 1. Update Mock Data
Replace mock data in `backend/src/routes/dashboard.ts` with actual database queries:

```typescript
// Example: Get actual employee count
const totalEmployees = await prisma.employee.count();

// Example: Get active projects
const activeProjects = await prisma.project.count({
  where: { status: 'active' }
});
```

### 2. Adjust Trends
Update trend percentages in `frontend/src/app/dashboard/page.tsx` based on actual calculations.

### 3. Modify Time Ranges
Update the date range selector to trigger data re-fetching:

```typescript
const [dateRange, setDateRange] = useState('This Month');

// Add effect to re-fetch when dateRange changes
```

### 4. Add More Modules
Update `ModuleGrid` component to add more module shortcuts:

```typescript
const modules: Module[] = [
  // Add more modules here
];
```

## Testing

### Backend Testing
```bash
# Test API endpoints
curl http://localhost:3000/api/dashboard/stats
curl http://localhost:3000/api/dashboard/revenue-overview
# ... test other endpoints
```

### Frontend Testing
1. Navigate to `/app/dashboard` or `/dashboard`
2. Verify all components render correctly
3. Check console for any API errors
4. Verify responsive layout on different screen sizes

## Performance Optimization

1. **Parallel API Calls**: All dashboard data fetched simultaneously
2. **Caching**: Consider implementing caching for less frequently changing data
3. **Pagination**: Add pagination for large datasets like activities
4. **Debouncing**: Debounce date range selector to prevent excessive re-fetches

## Future Enhancements

- Add real-time updates using WebSockets
- Implement data export functionality
- Add dashboard customization (drag-and-drop widgets)
- Add more advanced analytics
- Implement role-based dashboard variations
- Add dark mode support

## Troubleshooting

**Charts not displaying?**
- Ensure `recharts` is installed
- Check browser console for errors
- Verify data is being fetched correctly

**API endpoints returning 404?**
- Ensure dashboard routes are imported in main app file
- Check route prefix in app configuration
- Verify Prisma is connected to database

**Styling looks broken?**
- Ensure Tailwind CSS is configured in your project
- Check that all CSS classes are valid Tailwind classes
- Verify CSS build process is running

**Data not updating?**
- Check API response in Network tab
- Verify database queries in backend
- Check for CORS issues if frontend and backend are on different origins
