import * as Yup from 'yup';
import Category from '../models/Category.js';

class CategoryController {
	async store(request, response) {
		console.log(request.file);
		const schema = Yup.object({
			name: Yup.string().required(),
		});

		try {
			schema.validateSync(request.body, { abortEarly: true });
		} catch (err) {
			return response.status(400).json({ error: err.errors });
		}

		const { name } = request.body;

		const { filename } = request.file;

		const existingCategory = await Category.findOne({
			where: {
				name,
			},
		});

		if (existingCategory) {
			return response.status(400).json({ error: 'Category already exists' });
		}

		try {
			const newCategory = await Category.create({
				name,
				path: filename,
			});

			return response.status(201).json(newCategory);
		} catch (err) {
			console.error('Erro ao inserir produto no BD:', err);
			return response
				.status(500)
				.json({ error: 'Falha ao salvar no banco de dados' });
		}
	}
	async update(request, response) {
		console.log(request.file);
		const schema = Yup.object({
			name: Yup.string(),
		});

		try {
			schema.validateSync(request.body, { abortEarly: true });
		} catch (err) {
			return response.status(400).json({ error: err.errors });
		}

		const { name } = request.body;
		const { id } = request.params;
		let path;

		if (request.file) {
			const { filename } = request.file;
			path = filename;
		}

		const existingCategory = await Category.findOne({
			where: {
				name,
			},
		});

		if (existingCategory) {
			return response.status(400).json({ error: 'Category already exists' });
		}

		try {
			await Category.update(
				{
					name,
					path,
				},
				{
					where: { id },
				},
			);

			return response.status(201).json();
		} catch (err) {
			console.error('Erro ao inserir produto no BD:', err);
			return response
				.status(500)
				.json({ error: 'Falha ao salvar no banco de dados' });
		}
	}

	async index(_request, response) {
		const categories = await Category.findAll();

		console.log(_request.userId);

		return response.status(200).json(categories);
	}
}

export default new CategoryController();
