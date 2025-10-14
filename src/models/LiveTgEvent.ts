import pool from '../config/database';
import { RowDataPacket, ResultSetHeader } from 'mysql2';


export interface LiveTgEvent {
  Id?: number;
  Unique_id?: string | null;
  DateTime?: string | null;
  Type?: string | null;
  domain_name?: string | null;
  Type_id?: number | null;
  Name?: string | null;
  Venue?: string | null;
  City?: string | null;
  Country?: string | null;
  Quantity?: string | null;
  Price_Range?: string | null;
  tixstock_event_id?: string | null;
  tixstock_event_name?: string | null;
  tixstock_event_date?: Date | null;
  auto_map?: number;
  start_auto_map?: number;
  mapping_approved?: number;
  auto_feed_sections?: number;
  status?: number;
  scraped?: number;
  __EVENTTARGET?: string | null;
  Created_at?: Date;
  updated_at?: Date;
  deleted_at?: string | null;
}

export class LiveTgEventModel {

  static async getAll(): Promise<LiveTgEvent[]> {
    const [rows] = await pool.query<RowDataPacket[]>(`
      SELECT * FROM live_tg_events ORDER BY Id DESC
    `);
    return rows as LiveTgEvent[];
  }

  /**
   * Fetch event by ID
   */
  static async getById(id: number): Promise<LiveTgEvent | null> {
    const [rows] = await pool.query<RowDataPacket[]>(`
      SELECT * FROM live_tg_events WHERE Id = ?
    `, [id]);

    return rows.length ? (rows[0] as LiveTgEvent) : null;
  }

  /**
   * Create a new event
   */
  static async create(data: LiveTgEvent): Promise<number> {
    const [result] = await pool.query<ResultSetHeader>(`
      INSERT INTO live_tg_events SET ?
    `, [data]);
    return result.insertId;
  }

  /**
   * Update event by ID
   */
  static async update(id: number, data: Partial<LiveTgEvent>): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(`
      UPDATE live_tg_events SET ? WHERE Id = ?
    `, [data, id]);
    return result.affectedRows > 0;
  }

  /**
   * Delete (soft delete optional)
   */
  static async delete(id: number): Promise<boolean> {
    const [result] = await pool.query<ResultSetHeader>(`
      DELETE FROM live_tg_events WHERE Id = ?
    `, [id]);
    return result.affectedRows > 0;
  }
}
