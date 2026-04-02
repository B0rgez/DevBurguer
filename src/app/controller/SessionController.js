import * as Yup from 'yup';
import User from '../models/user.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import authConfig from './../../config/auth.js';

class SessionsController {
	async store(request, response) {
		// Estruturando o esquema a ser validado

		const schema = Yup.object({
			email: Yup.string().email().required(),
			password: Yup.string().min(6).required(),
		});

		const isValid = await schema.isValid(request.body, { strict: true });

		const MessagePasswordIncorrect = () => {
			return response
				.status(400)
				.json({ error: 'Email or Password incorrect!' });
		};

		if (!isValid) {
			MessagePasswordIncorrect();
		}

		// Validação de usuario no Banco de Dados

		const { email, password } = request.body;

		//Email
		const existingUser = await User.findOne({
			where: {
				email,
			},
		});

		if (!existingUser) {
			MessagePasswordIncorrect();
		}

		//Senha
		const isPasswordCorrect = await bcrypt.compare(
			password,
			existingUser.password_hash,
		);
		if (!isPasswordCorrect) {
			MessagePasswordIncorrect();
		}

		const token = jwt.sign(
			{ id: existingUser.id, admin: existingUser.admin },
			authConfig.secret,
			{
				expiresIn: authConfig.expiresIn,
			},
		);

		return response.status(200).json({
			id: existingUser.id,
			email: existingUser.email,
			admin: existingUser.admin,
			token,
		});
	}
}

export default new SessionsController();
