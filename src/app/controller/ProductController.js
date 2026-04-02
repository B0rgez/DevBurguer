import * as Yup from 'yup';
import Product from '../models/Product.js';
import Category from '../models/Category.js';

class ProductController {
	async store(request, response) {
		console.log(request.file);
		const schema = Yup.object({
			name: Yup.string().required(),
			price: Yup.number().required(),
			category_id: Yup.number().required(),
			offer: Yup.boolean(),
		});

		try {
			schema.validateSync(request.body, { abortEarly: true });
		} catch (err) {
			return response.status(400).json({ error: err.errors });
		}

		const { name, price, category_id, offer } = request.body;
		const file = request.file;

		if (!file) {
			return response.status(400).json({ error: 'Imagem não enviada' });
		}

		const { filename } = request.file;

		try {
			const newProduct = await Product.create({
				name,
				price,
				category_id,
				path: filename,
				offer,
			});

			return response.status(201).json(newProduct);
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
			price: Yup.number(),
			category_id: Yup.number(),
			offer: Yup.boolean(),
		});

		try {
			schema.validateSync(request.body, { abortEarly: true });
		} catch (err) {
			return response.status(400).json({ error: err.errors });
		}

		const { name, price, category_id, offer } = request.body;
		const { id } = request.params;

		let path;

		if (request.file) {
			const { filename } = request.file;
			path = filename;
		}

		try {
			await Product.update(
				{
					name,
					price,
					category_id,
					path,
					offer,
				},
				{
					where: { id },
				},
			);

			return response.status(200).json();
		} catch (err) {
			console.error('Erro ao inserir produto no BD:', err);
			return response
				.status(500)
				.json({ error: 'Falha ao salvar no banco de dados' });
		}
	}

	async index(_request, response) {
		const products = await Product.findAll({
			include: {
				model: Category,
				as: 'category',
				attributes: ['id', 'name'],
			},
		});

		return response.status(200).json(products);
	}
}

export default new ProductController();
