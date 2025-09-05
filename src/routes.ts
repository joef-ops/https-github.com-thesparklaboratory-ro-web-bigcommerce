import {
	index,
	layout,
	type RouteConfig,
	route,
} from "@react-router/dev/routes";

export default [
	layout("./components/App.tsx", [
		layout("./components/Layout.tsx", [
			index("./components/pages/Home.tsx"),
			route("/account", "./components/pages/account/ProtectedAccountPage.tsx"),
			route(
				"/change-password",
				"./components/pages/auth/ChangePasswordPage/ChangePasswordPage.tsx",
			),
			route(
				"/create-account",
				"./components/pages/auth/CreateAccountPage/CreateAccountPage.tsx",
			),
			route(
				"/verify-password",
				"./components/pages/auth/VerifyPasswordPage/VerifyPasswordPage.tsx",
			),
			route("/login", "./components/pages/auth/LoginPage/LoginPage.tsx"),
			route("/auth/redirect", "./components/pages/auth/AuthRedirectPage.tsx"),
			route("/playground", "./components/pages/ComponentPlayground.tsx"),
			route("/theme-demo", "./components/ThemeDemo.tsx"),
			route("*", "./components/pages/PageNotFound/PageNotFound.tsx"),
		]),
	]),
] satisfies RouteConfig;
