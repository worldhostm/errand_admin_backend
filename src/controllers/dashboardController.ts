import { Request, Response } from 'express';
import { mockUsers, mockErrands } from '../data/mockData';
import { DashboardStats, ApiResponse } from '../types';

export const getDashboardStats = (req: Request, res: Response<ApiResponse<DashboardStats>>) => {
  try {
    const totalUsers = mockUsers.length;
    const activeUsers = mockUsers.filter(user => user.isActive).length;
    
    const totalErrands = mockErrands.length;
    const inProgressErrands = mockErrands.filter(errand => errand.status === 'in_progress').length;
    const completedErrands = mockErrands.filter(errand => errand.status === 'completed').length;
    const waitingErrands = mockErrands.filter(errand => errand.status === 'waiting').length;
    
    const totalRevenue = mockErrands
      .filter(errand => errand.status === 'completed')
      .reduce((sum, errand) => sum + errand.fee, 0);
    
    const stats: DashboardStats = {
      totalUsers: activeUsers,
      totalErrands: totalErrands,
      inProgressErrands: inProgressErrands,
      completedErrands: completedErrands,
      totalRevenue: totalRevenue,
      userGrowth: 12,
      errandGrowth: 23,
      revenueGrowth: 18
    };

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch dashboard statistics'
    });
  }
};

export const getRecentErrands = (req: Request, res: Response<ApiResponse<any[]>>) => {
  try {
    const recentErrands = mockErrands
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5)
      .map(errand => ({
        id: errand.id,
        title: errand.title,
        client: errand.clientName,
        status: errand.status === 'in_progress' ? '진행중' :
                errand.status === 'completed' ? '완료' :
                errand.status === 'waiting' ? '대기중' : '취소',
        fee: `${errand.fee.toLocaleString()}원`,
        createdAt: new Date(errand.createdAt).toLocaleString('ko-KR')
      }));

    res.json({
      success: true,
      data: recentErrands
    });
  } catch (error) {
    console.error('Recent errands error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch recent errands'
    });
  }
};