import pool from '../config/database';

export interface Article {
  id?: number;
  title: string;
  slug: string;
  content: string;
  excerpt?: string;
  featured_image?: string;
  category_id: number;
  author_id: number;
  status: 'draft' | 'published' | 'archived';
  published_at?: Date;
  created_at?: Date;
  updated_at?: Date;
  category_name?: string;
  author_name?: string;
}

export class ArticleModel {
  static async findAll(): Promise<Article[]> {
    const [rows] = await pool.execute(`
      SELECT a.*, c.name as category_name, u.name as author_name 
      FROM articles a 
      LEFT JOIN categories c ON a.category_id = c.id 
      LEFT JOIN users u ON a.author_id = u.id 
      ORDER BY a.created_at DESC
    `);
    return rows as Article[];
  }

  static async findPublished(): Promise<Article[]> {
    const [rows] = await pool.execute(`
      SELECT a.*, c.name as category_name, u.name as author_name 
      FROM articles a 
      LEFT JOIN categories c ON a.category_id = c.id 
      LEFT JOIN users u ON a.author_id = u.id 
      WHERE a.status = 'published' 
      ORDER BY a.published_at DESC
    `);
    return rows as Article[];
  }

  static async findById(id: number): Promise<Article | null> {
    const [rows] = await pool.execute(
      `SELECT a.*, c.name as category_name, u.name as author_name 
       FROM articles a 
       LEFT JOIN categories c ON a.category_id = c.id 
       LEFT JOIN users u ON a.author_id = u.id 
       WHERE a.id = ?`,
      [id]
    );
    const articles = rows as Article[];
    return articles.length > 0 ? articles[0] : null;
  }

  static async create(article: Omit<Article, 'id'>): Promise<number> {
    const [result] = await pool.execute(
      `INSERT INTO articles (title, slug, content, excerpt, featured_image, category_id, author_id, status, published_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        article.title,
        article.slug,
        article.content,
        article.excerpt,
        article.featured_image,
        article.category_id,
        article.author_id,
        article.status,
        article.status === 'published' ? new Date() : null
      ]
    );
    return (result as any).insertId;
  }

  static async update(id: number, article: Partial<Article>): Promise<boolean> {
    const [result] = await pool.execute(
      `UPDATE articles SET title = ?, slug = ?, content = ?, excerpt = ?, featured_image = ?, 
       category_id = ?, status = ?, published_at = ? WHERE id = ?`,
      [
        article.title,
        article.slug,
        article.content,
        article.excerpt,
        article.featured_image,
        article.category_id,
        article.status,
        article.status === 'published' ? new Date() : null,
        id
      ]
    );
    return (result as any).affectedRows > 0;
  }

  static async delete(id: number): Promise<boolean> {
    const [result] = await pool.execute(
      'DELETE FROM articles WHERE id = ?',
      [id]
    );
    return (result as any).affectedRows > 0;
  }
}