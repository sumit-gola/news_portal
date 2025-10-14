import pool from '../../config/database';

export interface ViagogogEvents {
  id?: number;
  name: string;
  description: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface PaginatedEvents {
  events: ViagogogEvents[];
  pagination: {
    page: number;
    per_page: number;
    total: number;
    total_pages: number;
    has_next: boolean;
    has_prev: boolean;
  };
}

export class ViagogogEventsModel {
  static async getAllEvents(page: number = 1, perPage: number = 10, search: string = ''): Promise<PaginatedEvents> 
  {
    page = Math.max(1, parseInt(page as any) || 1);
    perPage = Math.max(1, Math.min(100, parseInt(perPage as any) || 10)); 
    
    const offset = (page - 1) * perPage;
    
    try {
      const [rows] = await pool.execute(
        "SELECT * FROM viagogo_events ORDER BY id DESC LIMIT ? OFFSET ?",
        [perPage, offset]
      );
      const events = rows as ViagogogEvents[];
      
      const [countRows] = await pool.execute(
        "SELECT COUNT(*) as total FROM viagogo_events"
      );
      const total = Number((countRows as any)[0].total);
      const totalPages = Math.ceil(total / perPage);

      return {
        events,
        pagination: {
          page,
          per_page: perPage,
          total,
          total_pages: totalPages,
          has_next: page < totalPages,
          has_prev: page > 1
        }
      };
    } catch (error) {
      throw new Error(`Database error: ${error}`);
    }
  }
}