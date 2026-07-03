import { Request, Response, NextFunction } from 'express';

export function validateProduct(req: Request, res: Response, next: NextFunction): void {
  const { name, description, price, image, category, tags } = req.body;

  if (!name || typeof name !== 'string' || name.trim() === '') {
    res.status(400).json({ error: 'El campo "name" (nombre) es obligatorio y debe ser una cadena válida.' });
    return;
  }

  if (!description || typeof description !== 'string' || description.trim() === '') {
    res.status(400).json({ error: 'El campo "description" (descripción) es obligatorio y debe ser una cadena válida.' });
    return;
  }

  if (price === undefined || typeof price !== 'number' || price < 0) {
    res.status(400).json({ error: 'El campo "price" (precio) es obligatorio y debe ser un número mayor o igual a 0.' });
    return;
  }

  if (!image || typeof image !== 'string' || !image.startsWith('http')) {
    res.status(400).json({ error: 'El campo "image" (imagen) es obligatorio y debe ser una URL válida (ej. http:// o https://).' });
    return;
  }

  const validCategories = ['anchetas', 'desayunos', 'decoraciones'];
  if (!category || !validCategories.includes(category)) {
    res.status(400).json({ error: `El campo "category" (categoría) debe ser uno de los siguientes valores: ${validCategories.join(', ')}` });
    return;
  }

  if (tags !== undefined && !Array.isArray(tags)) {
    res.status(400).json({ error: 'El campo "tags" opcional debe ser un arreglo de cadenas.' });
    return;
  }

  next();
}
