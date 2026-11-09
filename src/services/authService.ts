import { mockUsers} from "../data/mockUsers";
import type { LoginCredentials, User } from "../types"

const SESSION_KEY = "comic-app-session";

interface MockSession {
    userId: string; 
}

function toUser(user: typeof mockUsers[number]): User {
    const { id, name, email, role } = user;
    return { id, name, email, role };
}

function wait(milliseconds: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

export const authService = {
    async login(credentials: LoginCredentials): Promise<User> {
        await wait(100);

        const matchedUser = mockUsers.find(
            (user) =>
                user.email.toLowerCase() === credentials.email.toLowerCase() &&
            user.password === credentials.password,
        );

        if (!matchedUser) {
            throw new Error("Invalid email or password");
        }

        const session: MockSession = { userId: matchedUser.id };
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));

        return toUser(matchedUser);
    },

    async logout(): Promise<void>{
        await wait(100);
        localStorage.removeItem(SESSION_KEY);
    },

    async getCurrentUser(): Promise<User | null> {
        await wait(100);

        const storedSession = localStorage.getItem(SESSION_KEY);
        if (!storedSession) {
            return null;
        }

        try {
            const session: MockSession = JSON.parse(storedSession) as MockSession;
            const user = mockUsers.find((item) => item.id === session.userId);

            if (!user) {
                localStorage.removeItem(SESSION_KEY);
                return null;
            }

            return toUser(user);
        } catch {
            localStorage.removeItem(SESSION_KEY);
            return null;
        }

        },

    };