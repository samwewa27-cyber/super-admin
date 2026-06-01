# 🚀 Quick Setup Instructions

## ⚠️ Node.js Not Found

To run the dashboard, you need **Node.js** installed on your system.

## Installation Steps

### 1. **Install Node.js**
- Go to https://nodejs.org/
- Download **LTS version** (recommended)
- Run the installer and follow the prompts
- Restart your terminal/PowerShell after installation

### 2. **Verify Installation**
```powershell
node --version
npm --version
```

You should see version numbers like:
- `v20.x.x` (Node.js)
- `10.x.x` (npm)

### 3. **After Node.js is Installed**

#### Start Backend Server:
```powershell
cd "c:\Users\HP\Desktop\super admin\backend"
npm install
npm run dev
```

You should see:
```
✅ Backend running on http://localhost:3001
📊 Dashboard API available at http://localhost:3001/api/dashboard
```

#### Start Frontend Server (in a new terminal):
```powershell
cd "c:\Users\HP\Desktop\super admin\frontend"
npm install
npm run dev
```

You should see:
```
- Local: http://localhost:3000
```

### 4. **Open in Browser**
Once both servers are running, open: **http://localhost:3000/app/dashboard**

### 5. **Test the API**
You can also test the backend endpoints directly:

```
http://localhost:3001/api/dashboard/stats
http://localhost:3001/api/dashboard/revenue-overview
http://localhost:3001/api/dashboard/project-status
http://localhost:3001/api/dashboard/attendance-today
http://localhost:3001/api/dashboard/recent-activities
http://localhost:3001/api/dashboard/check-in-out
http://localhost:3001/api/dashboard/system-health
```

## 🎯 What You'll See

Once running, the dashboard will display:
- 📊 6 Key Statistics Cards
- 📈 Revenue Trend Chart
- 🎯 Project Status Chart
- 👥 Today's Attendance
- 📝 Recent Activities
- 💻 System Health Status
- ⏱️ Check-in/Out Overview
- ⚡ Quick Actions (6 shortcuts)
- 🔗 Module Grid (12 modules)

## 📝 Features

✅ Real-time statistics  
✅ Interactive charts with Recharts  
✅ Responsive design (mobile-friendly)  
✅ Activity feed with timestamps  
✅ System health monitoring  
✅ Quick action shortcuts  
✅ Module navigation grid  

## 🆘 Need Help?

If you still have issues:
1. Make sure Node.js is properly installed in PATH
2. Try restarting your terminal
3. Check that ports 3000 and 3001 are not in use
4. Review error messages in the terminal
