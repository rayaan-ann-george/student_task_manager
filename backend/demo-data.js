const mongoose = require('mongoose');
const Task = require('./models/Task');

// Demo data
const demoTasks = [
  {
    title: 'Complete React Assignment',
    description: 'Finish the Student Task Manager project with all required features',
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
    status: 'in-progress'
  },
  {
    title: 'Study for Math Exam',
    description: 'Review calculus chapters 5-8 and practice problems',
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
    status: 'pending'
  },
  {
    title: 'Write Essay on Climate Change',
    description: 'Research and write a 2000-word essay on the impact of climate change',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    status: 'pending'
  },
  {
    title: 'Complete Lab Report',
    description: 'Write up the results from last week\'s chemistry experiment',
    dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago (overdue)
    status: 'pending'
  },
  {
    title: 'Prepare Presentation',
    description: 'Create slides for the history presentation on World War II',
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    status: 'completed'
  }
];

// Connect to MongoDB and insert demo data
async function insertDemoData() {
  try {
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/student-task-manager';
    
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('Connected to MongoDB');
    
    // Clear existing tasks
    await Task.deleteMany({});
    console.log('Cleared existing tasks');
    
    // Insert demo tasks
    const insertedTasks = await Task.insertMany(demoTasks);
    console.log(`Inserted ${insertedTasks.length} demo tasks`);
    
    console.log('Demo data inserted successfully!');
    console.log('You can now start the application and see the demo tasks.');
    
  } catch (error) {
    console.error('Error inserting demo data:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  }
}

// Run the script
insertDemoData();
