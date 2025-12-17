import { User } from '../models/User';
import './LoginPage.css';

interface DashboardPageProps {
	user: User;
	onLogout: () => void;
}

export function DashboardPage({ user, onLogout }: DashboardPageProps) {
	return (
		<div className="login-container">
			<div className="login-card success">
				<h1>Welcome, {user.username}!</h1>
				<p className="session-info">
					You are logged in.
					<br />
					<code>Session: {user.sessionID.slice(0, 8)}...</code>
				</p>
				<button onClick={onLogout} className="logout-button">
					Logout
				</button>
			</div>
		</div>
	);
}
