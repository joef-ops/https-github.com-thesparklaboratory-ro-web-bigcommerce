import { yupResolver } from "@hookform/resolvers/yup";
import { useSnackbar } from "notistack";
import { useForm } from "react-hook-form";
import { LoadingWrapper } from "@/components/common/loader/LoadingWrapper";
import { AccountPageContainer } from "@/components/pages/account/AccoutPageContainer";
import { useConfirmResetPasswordMutation } from "@/services/Authentication";
import { logger } from "@/services/Logger";
import { useAppNavigate, useURLSearchParams } from "@/services/Navigation";
import VerifyForm, { type VerifyFormValues, verifySchema } from "./VerifyForm";

const VerifyPasswordPage = () => {
	const query = useURLSearchParams();
	const email = query.get("email") ?? "";
	const navigate = useAppNavigate();
	const { enqueueSnackbar } = useSnackbar();

	const {
		mutate: confirmResetPassword,
		isPending: isConfirmResetPasswordPending,
	} = useConfirmResetPasswordMutation({
		onSuccess: () => {
			navigate.toLogin();
		},
		onError: (error) => {
			enqueueSnackbar("Unknown error occurred, please try again", {
				variant: "error",
			});

			logger.error({
				message: "Unknown error occurred resetting password",
				error,
			});
		},
	});

	const verifyForm = useForm<VerifyFormValues>({
		resolver: yupResolver(verifySchema),
		defaultValues: {
			email,
		},
	});

	const handleResetPassword = async ({
		verification,
		password,
	}: VerifyFormValues) => {
		confirmResetPassword({
			oobCode: verification,
			password,
		});
	};

	return (
		<LoadingWrapper visible={isConfirmResetPasswordPending}>
			<AccountPageContainer>
				<VerifyForm
					onSubmit={verifyForm.handleSubmit(handleResetPassword)}
					control={verifyForm.control}
				/>
			</AccountPageContainer>
		</LoadingWrapper>
	);
};

export default VerifyPasswordPage;
