import { User } from '../models/User';

const API_BASE = '/api';

export interface AuthResponse {
	username: string;
	sessionID: string;
}

export async function login(email: string, password: string): Promise<User> {
	const response = await fetch(`${API_BASE}/auth/login`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		credentials: 'include',
		body: JSON.stringify({ email, password }),
	});

	if (!response.ok) {
		throw new Error('Invalid credentials');
	}

	const data: AuthResponse = await response.json();
	return new User(data.username, data.sessionID);
}

export async function register(
	email: string,
	password: string,
	confirmPassword: string,
	name: string
): Promise<User> {
	const response = await fetch(`${API_BASE}/auth/register`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		credentials: 'include',
		body: JSON.stringify({ email, password, confirmPassword, name }),
	});

	if (!response.ok) {
		const errorData = await response.json().catch(() => ({}));
		throw new Error(
			(errorData as { message?: string }).message || 'Registration failed'
		);
	}

	const data: AuthResponse = await response.json();
	return new User(data.username, data.sessionID);
}

export async function validateSession(): Promise<User | null> {
	try {
		const response = await fetch(`${API_BASE}/auth/validate`, {
			method: 'GET',
			credentials: 'include',
		});

		if (!response.ok) {
			return null;
		}

		const data: AuthResponse = await response.json();
		return new User(data.username, data.sessionID);
	} catch {
		return null;
	}
}

export async function logout(): Promise<void> {
	await fetch(`${API_BASE}/auth/logout`, {
		method: 'POST',
		credentials: 'include',
	});
}


