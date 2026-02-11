"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createSessionClient, createAdminClient } from "./server";
import { account as clientAccount } from "./client";
import { OAuthProvider } from "appwrite";
import { ID } from "node-appwrite";

const SESSION_COOKIE = "foodbev-session";

/**
 * Get the current session from cookies.
 */
export async function getSession(): Promise<string | null> {
    const cookieStore = await cookies();
    return cookieStore.get(SESSION_COOKIE)?.value ?? null;
}

/**
 * Get the currently logged-in user, or null if not authenticated.
 */
export async function getCurrentUser() {
    const session = await getSession();
    if (!session) return null;

    try {
        const { account } = await createSessionClient(session);
        return await account.get();
    } catch {
        return null;
    }
}

/**
 * Check if the current user has admin role.
 */
export async function isAdmin(): Promise<boolean> {
    const user = await getCurrentUser();
    if (!user) return false;
    return user.labels?.includes("admin") ?? false;
}

/**
 * Login with email and password.
 */
export async function loginWithEmail(email: string, password: string) {
    const { account } = await createAdminClient();

    const session = await account.createEmailPasswordSession(email, password);

    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, session.secret, {
        path: "/",
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24 * 30, // 30 days
    });

    return session;
}

/**
 * Register a new student account.
 */
export async function registerStudent(
    email: string,
    password: string,
    name: string
) {
    const { account } = await createAdminClient();

    // Create user account
    await account.create(ID.unique(), email, password, name);

    // Create session
    const session = await account.createEmailPasswordSession(email, password);

    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, session.secret, {
        path: "/",
        httpOnly: true,
        sameSite: "strict",
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24 * 30,
    });

    return session;
}

/**
 * Logout — delete session and clear cookie.
 */
export async function logout() {
    const session = await getSession();
    if (session) {
        try {
            const { account } = await createSessionClient(session);
            await account.deleteSession("current");
        } catch {
            // Session may already be invalid
        }
    }

    const cookieStore = await cookies();
    cookieStore.delete(SESSION_COOKIE);
}
