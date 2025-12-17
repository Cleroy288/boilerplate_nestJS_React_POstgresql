import { useState, useEffect } from 'react';
import { User } from '../models/User';
import { validateSession, logout as logoutApi } from '../api/api';

interface UseAuthResult {
	user: User | null;
	loading: boolean;
	logout: () => Promise<void>;
	setUser: (user: User | null) => void;
}

export function useAuth(): UseAuthResult {
	const [user, setUser] = useState<User | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		async function checkSession() {
			try {
				const validatedUser = await validateSession();
				setUser(validatedUser);
			} catch {
				setUser(null);
			} finally {
				setLoading(false);
			}
		}

		checkSession();
	}, []);

	const logout = async () => {
		await logoutApi();
		setUser(null);
	};

	return { user, loading, logout, setUser };
}
