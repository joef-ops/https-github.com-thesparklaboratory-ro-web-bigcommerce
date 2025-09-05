import { useSnackbar } from "notistack";
import { useEffect } from "react";
import { useLocation } from "react-router";
import { LoadingWrapper } from "@/components/common/loader/LoadingWrapper";
import { logger } from "@/services/Logger";
import { useAppNavigate } from "@/services/Navigation";

export function AuthRedirectPage() {
	const location = useLocation();

	const appNavigate = useAppNavigate();
	const { enqueueSnackbar } = useSnackbar();

	useEffect(() => {
		const queryParams = new URLSearchParams(location.search);
		const mode = queryParams.get("mode");
		const oobCode = queryParams.get("oobCode");

		switch (mode) {
			case "resetPassword":
				if (!oobCode) {
					enqueueSnackbar("Invalid reset password link", { variant: "error" });
					return;
				}
				appNavigate.toChangePassword({ oobCode });
				break;
			default:
				logger.error({ message: "Invalid redirect link", data: { location } });
				enqueueSnackbar("Invalid redirect link", {
					variant: "error",
				});
				appNavigate.toHome();
				break;
		}
	}, [location, appNavigate.toChangePassword, appNavigate.toHome, enqueueSnackbar]);

	return <LoadingWrapper visible={true}>Redirecting...</LoadingWrapper>;
}

export default AuthRedirectPage;
