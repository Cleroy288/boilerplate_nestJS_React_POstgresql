import { useState } from 'react';
import { login } from '../api/api';
import { User } from '../models/User';
import './LoginPage.css';

interface LoginPageProps {
	onSwitchToRegister: () => void;
	onSuccess: (user: User) => void;
}

export function LoginPage({ onSwitchToRegister, onSuccess }: LoginPageProps) {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError('');
		setLoading(true);

		try {
			const loggedInUser = await login(email, password);
			onSuccess(loggedInUser);
		} catch (err) {
			setError(err instanceof Error ? err.message : 'Login failed');
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="login-container">
			<div className="login-card">
				<h1>Login</h1>
				<form onSubmit={handleSubmit}>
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
							placeholder="Enter your password"
							required
						/>
					</div>
					{error && <p className="error">{error}</p>}
					<button type="submit" disabled={loading}>
						{loading ? 'Logging in...' : 'Login'}
					</button>
				</form>
				<p className="switch-link">
					Don't have an account?{' '}
					<button type="button" className="link-button" onClick={onSwitchToRegister}>
						Register
					</button>
				</p>
			</div>
		</div>
	);
}


