import type { User as FirebaseUser } from "firebase/auth";
import { useMutation } from "@tanstack/react-query";
import { atom, createStore, useAtomValue, useSetAtom } from "jotai";
import {
	confirmPasswordResetFirebase,
	resetPasswordFirebase,
	signIn,
	signOutOfFirebase,
} from "./Firebase";
import { logger } from "./Logger";
import { queryClient } from "./QueryClient";

type AuthenticatedUser = {
	idToken: string;
	email: string | null;
};

export const authenticatedUserAtom = atom<AuthenticatedUser | undefined>(
	undefined,
);

// Create a store for non-React usage
const authStore = createStore();

export function useAuthenticatedUser() {
	return useAtomValue(authenticatedUserAtom);
}

export function useSetAuthenticatedUser() {
	return useSetAtom(authenticatedUserAtom);
}

export function getAuthenticatedUser() {
	return authStore.get(authenticatedUserAtom);
}

export function setAuthenticatedUser({ user }: { user: AuthenticatedUser }) {
	authStore.set(authenticatedUserAtom, user);
}

export function resetAuthenticatedUser() {
	authStore.set(authenticatedUserAtom, undefined);
}

export async function handleAuthChange(user: FirebaseUser | null) {
	try {
		if (user) {
			const idToken = await user.getIdToken();
			setAuthenticatedUser({
				user: { idToken, email: user.email },
			});
		} else if (getAuthenticatedUser()) {
			resetAuthenticatedUser();
			// If there was a user and now there isn't, reset the user and remove all queries to ensure we're not caching
			// data that should be private
			queryClient.removeQueries();
		}
	} catch (error) {
		logger.error({
			message: "An unexpected error occurred handling auth change",
			error: error,
		});
	}
}

export async function submitLogin({
	email,
	password,
}: {
	email: string;
	password: string;
}) {
	await signIn({ email, password });
}

export function useLoginMutation({ onSuccess }: { onSuccess: () => void }) {
	return useMutation({
		mutationFn: submitLogin,
		mutationKey: ["login"],
		onSuccess,
	});
}

export function useResetPasswordMutation({
	onSuccess,
	onError,
}: {
	onSuccess: () => void;
	onError: (error: unknown) => void;
}) {
	return useMutation({
		mutationFn: resetPassword,
		mutationKey: ["resetPassword"],
		onSuccess,
		onError,
	});
}

export async function resetPassword({ email }: { email: string }) {
	await resetPasswordFirebase(email);
}

export function useConfirmResetPasswordMutation({
	onSuccess,
	onError,
}: {
	onSuccess: () => void;
	onError: (e: unknown) => void;
}) {
	return useMutation({
		mutationFn: confirmResetPassword,
		mutationKey: ["confirmResetPassword"],
		onSuccess,
		onError,
	});
}

export async function confirmResetPassword({
	oobCode,
	password,
}: {
	oobCode: string;
	password: string;
}) {
	await confirmPasswordResetFirebase({
		oobCode: oobCode,
		password,
	});
}

export async function signOut() {
	await signOutOfFirebase();
}
