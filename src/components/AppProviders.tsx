import {
	CssBaseline,
	StyledEngineProvider,
} from "@mui/material";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Provider as JotaiProvider } from "jotai";
import { SnackbarProvider } from "notistack";
import type { ReactNode } from "react";
import { queryClient } from "@/services/QueryClient";
import { ThemeProvider, BrandName } from "@/theme";

export function AppProviders({ children }: { children: ReactNode }) {
	return (
		<JotaiProvider>
			<LocalizationProvider dateAdapter={AdapterDateFns}>
				<QueryClientProvider client={queryClient}>
					<ThemeProvider initialBrand={BrandName.RUSTOLEUM_HOME}>
						<StyledEngineProvider injectFirst>
							<CssBaseline />
							<SnackbarProvider>{children}</SnackbarProvider>
						</StyledEngineProvider>
					</ThemeProvider>
					<ReactQueryDevtools initialIsOpen={false} client={queryClient} />
				</QueryClientProvider>
			</LocalizationProvider>
		</JotaiProvider>
	);
}
