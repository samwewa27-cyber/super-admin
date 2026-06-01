import { Router, Request, Response } from 'express';

const router = Router();

// GET /api/dashboard/stats - Get all dashboard statistics
router.get('/stats', async (req: Request, res: Response) => {
  try {
    const stats = {
      totalCompanies: 32,
      totalEmployees: 1248,
      activeProjects: 18,
      monthlyRevenue: 2480000,
      pendingPayments: 245600,
      attendanceRate: 94.6
    };

    res.json({ stats });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
});

// GET /api/dashboard/revenue-overview - Revenue trend data
router.get('/revenue-overview', async (req: Request, res: Response) => {
  try {
    const revenueData = [
      { date: 'May 12', revenue: 350000 },
      { date: 'May 19', revenue: 380000 },
      { date: 'May 26', revenue: 420000 },
      { date: 'Jun 02', revenue: 450000 },
      { date: 'Jun 09', revenue: 480000 }
    ];

    res.json({ data: revenueData });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch revenue overview' });
  }
});

// GET /api/dashboard/project-status - Project status breakdown
router.get('/project-status', async (req: Request, res: Response) => {
  try {
    const projectStatus = [
      { name: 'Completed', value: 6, percentage: 33.33 },
      { name: 'In Progress', value: 7, percentage: 38.89 },
      { name: 'On Hold', value: 3, percentage: 16.67 },
      { name: 'Not Started', value: 2, percentage: 11.11 }
    ];

    res.json({ data: projectStatus });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch project status' });
  }
});

// GET /api/dashboard/attendance-today - Today's attendance
router.get('/attendance-today', async (req: Request, res: Response) => {
  try {
    res.json({
      data: {
        present: 247,
        absent: 12,
        late: 18,
        onLeave: 29
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch attendance data' });
  }
});

// GET /api/dashboard/recent-activities - Recent activities
router.get('/recent-activities', async (req: Request, res: Response) => {
  try {
    const activities = [
      {
        id: 1,
        title: 'New company ABC Construction Ltd registered',
        timestamp: '2 minutes ago',
        type: 'company'
      },
      {
        id: 2,
        title: 'Employee John Doe checked in at Site A',
        timestamp: '10 minutes ago',
        type: 'attendance'
      },
      {
        id: 3,
        title: 'New project Website Tower completed',
        timestamp: '1 hour ago',
        type: 'project'
      },
      {
        id: 4,
        title: 'Payment of $25,000 received from XYZ Ltd',
        timestamp: '3 hours ago',
        type: 'payment'
      },
      {
        id: 5,
        title: 'New user Sarah Smith added by HR Manager',
        timestamp: '5 hours ago',
        type: 'user'
      }
    ];

    res.json({ data: activities });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch recent activities' });
  }
});

// GET /api/dashboard/check-in-out - Check in/out overview
router.get('/check-in-out', async (req: Request, res: Response) => {
  try {
    res.json({
      data: {
        checkedIn: 247,
        lastCheckIn: '07:56 AM',
        checkedOut: 189,
        lastCheckOut: '05:34 PM'
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch check-in/out data' });
  }
});

// GET /api/dashboard/system-health - System health status
router.get('/system-health', async (req: Request, res: Response) => {
  try {
    res.json({
      data: {
        overall: 'excellent',
        server: 'operational',
        database: 'operational',
        storage: 'operational',
        security: 'operational'
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch system health' });
  }
});

export default router;
