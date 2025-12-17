import { useState } from 'react';
import { register } from '../api/api';
import { User } from '../models/User';
import './LoginPage.css';

interface RegisterPageProps {
	onSwitchToLogin: () => void;
	onSuccess: (user: User) => void;
}

export function RegisterPage({ onSwitchToLogin, onSuccess }: RegisterPageProps) {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');
	const [name, setName] = useState('');
	const [error, setError] = useState('');
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError('');

		// Client-side password match validation
		if (password !== confirmPassword) {
			setError('Passwords do not match');
			return;
		}

		setLoading(true);

		try {
			const registeredUser = await register(email, password, confirmPassword, name);
			onSuccess(registeredUser);
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Registration failed');
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="login-container">
			<div className="login-card">
				<h1>Register</h1>
				<form onSubmit={handleSubmit}>
					<div className="form-group">
						<label htmlFor="name">Username</label>
						<input
							id="name"
							type="text"
							value={name}
							onChange={(e) => setName(e.target.value)}
							placeholder="Choose a username"
							required
						/>
					</div>
					<div className="form-group">
						<label htmlFor="email">Email</label>
						<input
							id="email"
							type="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							placeholder="Enter your email"
							required
						/>
					</div>
					<div className="form-group">
						<label htmlFor="password">Password</label>
						<input
							id="password"
							type="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							placeholder="Choose a password"
							required
						/>
					</div>
					<div className="form-group">
						<label htmlFor="confirmPassword">Confirm Password</label>
						<input
							id="confirmPassword"
							type="password"
							value={confirmPassword}
							onChange={(e) => setConfirmPassword(e.target.value)}
							placeholder="Confirm your password"
							required
						/>
					</div>
					{error && <p className="error">{error}</p>}
					<button type="submit" disabled={loading}>
						{loading ? 'Creating account...' : 'Register'}
					</button>
				</form>
				<p className="switch-link">
					Already have an account?{' '}
					<button type="button" className="link-button" onClick={onSwitchToLogin}>
						Login
					</button>
				</p>
			</div>
		</div>
	);
}


