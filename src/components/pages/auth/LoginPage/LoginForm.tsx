import { Button, Typography } from "@mui/material";
import type { Control, UseFormHandleSubmit } from "react-hook-form";

import * as yup from "yup";
import { TextFieldPasswordWithController } from "@/components/common/input/TextFieldPasswordWithController";
import { TextFieldWithController } from "@/components/common/input/TextFieldWithController";
import Grid from "@/components/common/layout/Grid";
import { RouterLink } from "@/components/common/link/RouterLink";
import { emailSchema, passwordSchema } from "@/services/Validation";

export const loginSchema = yup.object().shape({
	email: emailSchema,
	password: passwordSchema,
});

export type LoginFormValues = yup.InferType<typeof loginSchema>;

export const LoginForm = ({
	onSubmit,
	control,
	errorMessage,
}: {
	onSubmit: ReturnType<UseFormHandleSubmit<LoginFormValues>>;
	control: Control<LoginFormValues>;
	errorMessage: string;
}) => {
	return (
		<Grid container component={"div"} onSubmit={onSubmit} direction="column">
			<Grid size={{ xs: 12 }} sx={{ textAlign: "center", mb: { xs: 1, md: 2 } }}>
				<Typography variant={"h3"}>Log In</Typography>
			</Grid>
			<Grid container spacing={2}>
				<Grid size={{ xs: 12 }}>
					<TextFieldWithController
						control={control}
						name="email"
						placeholder="Input email"
						label="Email"
					/>
				</Grid>
				<Grid size={{ xs: 12 }}>
					<TextFieldPasswordWithController
						name="password"
						control={control}
						placeholder="Input password"
						label="Password"
					/>
				</Grid>
			</Grid>

			<Grid
				size={{ xs: 12 }}
				sx={{
					display: "flex",
					justifyContent: "flex-end",
				}}
			>
				<RouterLink
					to={"/change-password"}
				>
					<Typography variant={"p2"} sx={{ ml: 1, fontWeight: "bold" }}>
						Forgot your Password?
					</Typography>
				</RouterLink>
			</Grid>

			<Grid size={{ xs: 12 }}>
				<Typography color="error">{errorMessage}</Typography>
			</Grid>

			<Grid size={{ xs: 12 }} display="flex" justifyContent="center">
				<Button
					type="submit"
					variant="secondary"
				>
					Log in
				</Button>
			</Grid>
			<Grid size={{ xs: 12 }} display="flex" justifyContent="center" mt={2}>
				<Typography variant={"p2"}>Don't have an account?</Typography>

				<RouterLink
					to={"/create-account"}
				>
					<Typography variant={"p2"} sx={{ ml: 1, fontWeight: "bold" }}>
						Create Account
					</Typography>
				</RouterLink>
			</Grid>
		</Grid>
	);
};
