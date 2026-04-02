import { Router } from 'express';
import UserController from './app/controller/UserController.js';
import SessionController from './app/controller/SessionController.js';
import ProductController from './app/controller/ProductController.js';
import CategoryController from './app/controller/CategoryController.js';
import multer from 'multer';
import multerConfig from './config/multer.cjs';
import authMiddleware from './middleware/auth.js';
import adminMiddleware from './middleware/admin.js';

const routes = new Router();

const upload = multer(multerConfig);

routes.post('/users', UserController.store);
routes.post('/session', SessionController.store);

routes.use(authMiddleware);
routes.post(
	'/products',
	adminMiddleware,
	upload.single('file'),
	ProductController.store,
);
routes.put(
	'/products/:id',
	adminMiddleware,
	upload.single('file'),
	ProductController.update,
);

routes.get('/products', ProductController.index);
routes.post(
	'/categories',
	adminMiddleware,
	upload.single('file'),
	CategoryController.store,
);
routes.put(
	'/categories/:id',
	adminMiddleware,
	upload.single('file'),
	CategoryController.update,
);

routes.get('/categories', CategoryController.index);

export default routes;
