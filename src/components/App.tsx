import { Suspense } from "react";
import { Outlet } from "react-router";
import { initializeApi } from "@/services/Api";
import { handleAuthChange } from "@/services/Authentication";
import { useFirebaseInitialization } from "@/services/Firebase";
import { useGoogleJsApiLoader } from "@/services/Google";
import { FullScreenCircularProgress } from "./common/loader/FullScreenCircularProgress";

// Sets up the interceptors for the API
initializeApi();

export default function App() {
	const { isFirebaseInitialized } = useFirebaseInitialization({
		onAuthChange: handleAuthChange,
	});

	useGoogleJsApiLoader();

	if (!isFirebaseInitialized) return <FullScreenCircularProgress />;

	return (
		<Suspense fallback={<FullScreenCircularProgress />}>
			<Outlet />
		</Suspense>
	);
}
