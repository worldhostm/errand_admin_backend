import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { mockErrands, mockUsers } from '../data/mockData';
import { Errand, ApiResponse } from '../types';

export const getAllErrands = (req: Request, res: Response<ApiResponse<Errand[]>>) => {
  try {
    const { status, clientId, workerId, page = '1', limit = '10' } = req.query;
    
    let filteredErrands = [...mockErrands];
    
    if (status) {
      filteredErrands = filteredErrands.filter(errand => errand.status === status);
    }
    
    if (clientId) {
      filteredErrands = filteredErrands.filter(errand => errand.clientId === clientId);
    }
    
    if (workerId) {
      filteredErrands = filteredErrands.filter(errand => errand.workerId === workerId);
    }
    
    const pageNum = parseInt(page as string);
    const limitNum = parseInt(limit as string);
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = startIndex + limitNum;
    
    const paginatedErrands = filteredErrands.slice(startIndex, endIndex);
    
    res.json({
      success: true,
      data: paginatedErrands
    });
  } catch (error) {
    console.error('Get errands error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch errands'
    });
  }
};

export const getErrandById = (req: Request, res: Response<ApiResponse<Errand>>) => {
  try {
    const { id } = req.params;
    const errand = mockErrands.find(e => e.id === id);
    
    if (!errand) {
      return res.status(404).json({
        success: false,
        error: 'Errand not found'
      });
    }
    
    res.json({
      success: true,
      data: errand
    });
  } catch (error) {
    console.error('Get errand by ID error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch errand'
    });
  }
};

export const createErrand = (req: Request, res: Response<ApiResponse<Errand>>) => {
  try {
    const { title, description, clientId, fee, location, dueDate } = req.body;
    
    if (!title || !description || !clientId || !fee || !location || !dueDate) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields'
      });
    }
    
    const client = mockUsers.find(u => u.id === clientId);
    if (!client) {
      return res.status(400).json({
        success: false,
        error: 'Invalid client ID'
      });
    }
    
    const newErrand: Errand = {
      id: uuidv4(),
      title,
      description,
      clientId,
      clientName: client.name,
      status: 'waiting',
      fee: parseFloat(fee),
      location,
      dueDate,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    mockErrands.push(newErrand);
    
    res.status(201).json({
      success: true,
      data: newErrand,
      message: 'Errand created successfully'
    });
  } catch (error) {
    console.error('Create errand error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create errand'
    });
  }
};

export const updateErrand = (req: Request, res: Response<ApiResponse<Errand>>) => {
  try {
    const { id } = req.params;
    const { title, description, status, workerId, fee, location, dueDate } = req.body;
    
    const errandIndex = mockErrands.findIndex(e => e.id === id);
    if (errandIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Errand not found'
      });
    }
    
    let workerName = mockErrands[errandIndex].workerName;
    if (workerId) {
      const worker = mockUsers.find(u => u.id === workerId);
      if (!worker) {
        return res.status(400).json({
          success: false,
          error: 'Invalid worker ID'
        });
      }
      workerName = worker.name;
    }
    
    const updatedErrand = {
      ...mockErrands[errandIndex],
      ...(title && { title }),
      ...(description && { description }),
      ...(status && { status }),
      ...(workerId && { workerId, workerName }),
      ...(fee && { fee: parseFloat(fee) }),
      ...(location && { location }),
      ...(dueDate && { dueDate }),
      updatedAt: new Date().toISOString()
    };
    
    mockErrands[errandIndex] = updatedErrand;
    
    res.json({
      success: true,
      data: updatedErrand,
      message: 'Errand updated successfully'
    });
  } catch (error) {
    console.error('Update errand error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update errand'
    });
  }
};

export const deleteErrand = (req: Request, res: Response<ApiResponse>) => {
  try {
    const { id } = req.params;
    
    const errandIndex = mockErrands.findIndex(e => e.id === id);
    if (errandIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'Errand not found'
      });
    }
    
    mockErrands.splice(errandIndex, 1);
    
    res.json({
      success: true,
      message: 'Errand deleted successfully'
    });
  } catch (error) {
    console.error('Delete errand error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete errand'
    });
  }
};