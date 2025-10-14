import { Request, Response } from 'express';
import { AuthRequest } from '../../middleware/auth';
import { ViagogogEventsModel, ViagogogEvents } from '../../models/Viagogo/ViagogogEvents';

export const getEvents = async (req: Request, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const perPage = parseInt(req.query.per_page as string) || 10;
      const search = req.query.search as string;
      
      const result = await ViagogogEventsModel.getAllEvents(page, perPage, search);
    
      res.json({
        success: true,
        data: result.events,
        pagination: result.pagination
      });
    } catch (error) {
      console.error('Error fetching events:', error);
      res.status(500).json({
        success: false,
        message: 'Internal server error'
      });
    }
  };