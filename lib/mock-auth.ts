// lib/mock-auth.ts

export type MockUser = {
    id: number;
    identifier: string; // email ou matricule
    email?: string;
    password: string;
    role: "ADMIN" | "USER";
    mustChangePassword?: boolean;
};

const users: MockUser[] = [
    {
        id: 1,
        identifier: "0001",
        email: "admin.pfo@pfoafrica-senegal.com",
        password: "Pfo@2026",
        role: "ADMIN"
    },
    {
        id: 4,
        identifier: "0049",
        email: "saint-pierre.kassi@pfoafrica-senegal.com",
        password: "Pfo@2026",
        role: "ADMIN"
    },
    {
        id: 2,
        identifier: "10245",
        password: "User123!",
        role: "USER"
    },
    {
        id: 3,
        identifier: "new.user@pfoafrica-senegal.com",
        password: "Temp123!",
        role: "USER",
        mustChangePassword: true
    }
];

export async function mockLogin(identifier: string, password: string) {
    await new Promise((resolve) => setTimeout(resolve, 800));

    const user = users.find(
        (u) => u.identifier === identifier && u.password === password
    );

    if (!user) {
        throw new Error("INVALID_CREDENTIALS");
    }

    return {
        token: "fake-jwt-token-123456",
        user
    };
}