export class User {
	username: string;
	sessionID: string;

	constructor(username: string, sessionID: string) {
		this.username = username;
		this.sessionID = sessionID;
	}
}
