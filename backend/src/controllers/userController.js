import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

class UserController {
  // Get user dashboard
  async getDashboard(req, res) {
    try {
      const { id } = req.user;

      // Get user information
      const user = await prisma.user.findUnique({
        where: { id },
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          role: true,
          createdAt: true
        }
      });

      // For now, return basic dashboard data
      // In a real application, you would fetch user-specific data like grades, courses, etc.
      res.json({
        user,
        dashboardData: {
          welcomeMessage: `Bonjour ${user.firstName} ${user.lastName}!`,
          // Add more dashboard-specific data here
        }
      });
    } catch (error) {
      console.error('Get user dashboard error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  // Get user notes/grades
  async getUserNotes(req, res) {
    try {
      const { id } = req.user;

      // For now, return mock data
      // In a real application, you would have a Notes/Grades model and fetch real data
      const mockNotes = [
        {
          id: '1',
          subject: 'Mathématiques',
          grade: 85,
          date: new Date(),
          teacher: 'Prof. Martin'
        },
        {
          id: '2',
          subject: 'Français',
          grade: 78,
          date: new Date(),
          teacher: 'Prof. Dubois'
        }
      ];

      res.json({ notes: mockNotes });
    } catch (error) {
      console.error('Get user notes error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export default new UserController();