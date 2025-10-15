# Student Task Manager

A full-stack web application that allows students to manage their daily tasks efficiently. Built with React (frontend), Node.js + Express (backend), and MongoDB (database).

## Features

### Core Features
- ✅ **Add New Tasks** - Create tasks with title, description, due date, and status
- ✅ **View All Tasks** - Display tasks in an organized card layout
- ✅ **Edit/Update Tasks** - Modify existing task details and status
- ✅ **Delete Tasks** - Remove tasks with confirmation
- ✅ **Status Management** - Track tasks as Pending, In Progress, or Completed

### Bonus Features
- 🔍 **Search & Filter** - Search tasks by title/description and filter by status
- 📊 **Task Statistics** - Visual charts showing task distribution and completion rates
- 📅 **Due Date Tracking** - Visual indicators for overdue and upcoming tasks
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile devices

## Technology Stack

### Frontend
- **React** - UI framework
- **Axios** - HTTP client for API calls
- **Chart.js** - Data visualization
- **CSS3** - Styling with modern features

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing

### Database
- **MongoDB** - NoSQL database

## Project Structure

```
student-task-manager/
├── backend/
│   ├── models/
│   │   └── Task.js          # Task data model
│   ├── routes/
│   │   └── tasks.js         # API routes
│   ├── server.js            # Express server
│   └── package.json         # Backend dependencies
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TaskList.js      # Task display component
│   │   │   ├── AddTaskForm.js   # Task creation form
│   │   │   ├── SearchAndFilter.js # Search and filter component
│   │   │   └── TaskStats.js     # Statistics and charts
│   │   ├── App.js           # Main application component
│   │   ├── App.css          # Application styles
│   │   └── index.js         # React entry point
│   └── package.json         # Frontend dependencies
└── README.md               # This file
```

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v14 or higher)
- **npm** (v6 or higher)
- **MongoDB** (v4.4 or higher)

## Installation & Setup

### 1. Clone the Repository
```bash
git clone <repository-url>
cd student-task-manager
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```

### 4. Set Up MongoDB

**Option A: MongoDB Atlas (Recommended - Cloud Database)**
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster (choose the free tier)
3. Create a database user with username and password
4. Whitelist your IP address (or use 0.0.0.0/0 for all IPs)
5. Get your connection string from "Connect" → "Connect your application"
6. Create a `.env` file in the backend directory with:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/student-task-manager
   ```

**Option B: Local MongoDB**
1. Download and install MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Start MongoDB service:
   ```bash
   mongod
   ```
3. The application will connect to `mongodb://localhost:27017/student-task-manager`

### 5. Environment Variables (Optional)
Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/student-task-manager
```

## Running the Application

### 1. Start the Backend Server
```bash
cd backend
npm run dev
```
The backend will start on `http://localhost:5000`

### 2. (Optional) Load Demo Data
In a new terminal, run:
```bash
cd backend
npm run demo
```
This will populate the database with sample tasks for testing.

### 3. Start the Frontend Development Server
```bash
cd frontend
npm start
```
The frontend will start on `http://localhost:3000`

### 4. Access the Application
Open your browser and navigate to `http://localhost:3000`

## API Endpoints

The backend provides the following REST API endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get a specific task |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Query Parameters for GET /api/tasks
- `status` - Filter by status (pending, in-progress, completed)
- `search` - Search in title and description

Example: `GET /api/tasks?status=completed&search=homework`

## Task Model

Each task has the following structure:

```javascript
{
  _id: ObjectId,
  title: String (required, max 100 chars),
  description: String (required, max 500 chars),
  dueDate: Date (required),
  status: String (enum: 'pending', 'in-progress', 'completed'),
  createdAt: Date,
  updatedAt: Date
}
```

## Usage Guide

### Adding a Task
1. Fill in the "Add New Task" form
2. Enter a title and description
3. Select a due date
4. Choose the initial status
5. Click "Add Task"

### Managing Tasks
- **View Tasks**: All tasks are displayed in the main area
- **Edit Task**: Click the "Edit" button on any task
- **Change Status**: Use the status dropdown to update task status
- **Delete Task**: Click "Delete" and confirm the action

### Search & Filter
- **Search**: Use the search box to find tasks by title or description
- **Filter**: Click status buttons to filter by task status
- **Clear Filters**: Click "Clear Filters" to reset all filters

### View Statistics
- Check the statistics panel for task completion rates
- View charts showing status distribution and completion trends
- Monitor overdue tasks

## Features in Detail

### Responsive Design
- **Desktop**: Two-column layout with sidebar and main content
- **Tablet**: Single column with reorganized layout
- **Mobile**: Optimized for touch interaction

### Data Visualization
- **Doughnut Chart**: Shows distribution of task statuses
- **Bar Chart**: Displays task completion over the last 7 days
- **Statistics Cards**: Quick overview of task counts and completion rate

### User Experience
- **Real-time Updates**: Changes reflect immediately
- **Form Validation**: Prevents invalid data submission
- **Confirmation Dialogs**: Prevents accidental deletions
- **Loading States**: Visual feedback during operations
- **Error Handling**: Graceful error messages

## Troubleshooting

### Common Issues

**1. Backend won't start**
- Check if MongoDB is running
- Verify the port 5000 is not in use
- Check the MongoDB connection string

**2. Frontend can't connect to backend**
- Ensure backend is running on port 5000
- Check for CORS errors in browser console
- Verify API endpoints are accessible

**3. Database connection issues**
- Check MongoDB service status
- Verify connection string format
- Ensure database permissions

**4. Charts not displaying**
- Check browser console for Chart.js errors
- Ensure data is properly formatted
- Verify Chart.js dependencies are installed

### Getting Help

If you encounter issues:
1. Check the browser console for errors
2. Check the backend terminal for error messages
3. Verify all dependencies are installed
4. Ensure MongoDB is running and accessible

## Development

### Adding New Features
1. Backend: Add routes in `backend/routes/tasks.js`
2. Frontend: Create components in `frontend/src/components/`
3. Update the main App component to integrate new features

### Code Structure
- **Components**: Reusable UI components
- **API Layer**: Centralized API calls in App.js
- **State Management**: React hooks for local state
- **Styling**: CSS modules with modern features

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Screenshots

*Screenshots of the working application will be added after testing*

---

**Happy Task Managing! 🎯**
