import { Response } from 'express';
import { AuthRequest } from '../middleware/auth';
import { ArticleModel, Article } from '../models/Article';

export const getArticles = async (req: AuthRequest, res: Response) => {
  try {
    const articles = await ArticleModel.findAll();
    res.json(articles);
  } catch (error) {
    console.error('Get articles error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getPublishedArticles = async (req: AuthRequest, res: Response) => {
  try {
    const articles = await ArticleModel.findPublished();
    res.json(articles);
  } catch (error) {
    console.error('Get published articles error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getArticle = async (req: AuthRequest, res: Response) => {
  try {
    const article = await ArticleModel.findById(parseInt(req.params.id));
    if (!article) {
      return res.status(404).json({ message: 'Article not found' });
    }
    res.json(article);
  } catch (error) {
    console.error('Get article error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const createArticle = async (req: AuthRequest, res: Response) => {
  try {
    const articleData: Omit<Article, 'id'> = {
      ...req.body,
      author_id: req.user.id
    };

    const articleId = await ArticleModel.create(articleData);
    const article = await ArticleModel.findById(articleId);
    
    res.status(201).json(article);
  } catch (error) {
    console.error('Create article error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateArticle = async (req: AuthRequest, res: Response) => {
  try {
    const articleId = parseInt(req.params.id);
    const updated = await ArticleModel.update(articleId, req.body);
    
    if (!updated) {
      return res.status(404).json({ message: 'Article not found' });
    }

    const article = await ArticleModel.findById(articleId);
    res.json(article);
  } catch (error) {
    console.error('Update article error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteArticle = async (req: AuthRequest, res: Response) => {
  try {
    const deleted = await ArticleModel.delete(parseInt(req.params.id));
    
    if (!deleted) {
      return res.status(404).json({ message: 'Article not found' });
    }

    res.json({ message: 'Article deleted successfully' });
  } catch (error) {
    console.error('Delete article error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};