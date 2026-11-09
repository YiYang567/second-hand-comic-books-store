export interface MockUser {
    id: string;
    name: string;
    email: string;
    password: string;
    role: string;
}

export const mockUsers: MockUser[] = [
    {
        id: "user-1",
        name: "Demo-admin",
        email: "demouser@comicstore.com",
        password: "DemoAdmin123",
        role: "Admin",
    },
];