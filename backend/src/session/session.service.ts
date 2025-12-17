import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';

export interface Session {
  sessionID: string;
  username: string;
  createdAt: Date;
}

@Injectable()
export class SessionService {
  // In-memory session store
  private sessions: Map<string, Session> = new Map();

  /**
   * Creates a new session for a user
   * @returns The generated sessionID
   */
  createSession(username: string): string {
    const sessionID = randomUUID();
    const session: Session = {
      sessionID,
      username,
      createdAt: new Date(),
    };
    this.sessions.set(sessionID, session);
    return sessionID;
  }

  /**
   * Validates a session and returns the session data if valid
   * @returns Session if valid, null if invalid
   */
  validateSession(sessionID: string): Session | null {
    const session = this.sessions.get(sessionID);
    if (!session) {
      return null;
    }

    // Optional: Check if session is expired (24 hours)
    const now = new Date();
    const expiryTime = 24 * 60 * 60 * 1000; // 24 hours in ms
    if (now.getTime() - session.createdAt.getTime() > expiryTime) {
      this.sessions.delete(sessionID);
      return null;
    }

    return session;
  }

  /**
   * Deletes a session (logout)
   */
  deleteSession(sessionID: string): boolean {
    return this.sessions.delete(sessionID);
  }

  /**
   * Gets the count of active sessions (for debugging)
   */
  getSessionCount(): number {
    return this.sessions.size;
  }
}
