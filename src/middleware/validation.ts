import { Request, Response, NextFunction } from 'express';

export const validateArticle = (req: Request, res: Response, next: NextFunction) => {
  const { title, content, category_id } = req.body;

  if (!title || !content || !category_id) {
    return res.status(400).json({ 
      message: 'Title, content, and category are required' 
    });
  }

  if (title.length < 5) {
    return res.status(400).json({ 
      message: 'Title must be at least 5 characters long' 
    });
  }

  next();
};