import MenuIcon from "@mui/icons-material/Menu";
import {
	AppBar,
	Box,
	IconButton,
	SvgIcon,
	SwipeableDrawer,
	Toolbar,
} from "@mui/material";
import { useState } from "react";
import ReactIcon from "@/assets/icons/react.svg";
import { useAppNavigate } from "@/services/Navigation";
import { Menu } from "./Menu";

export const NavMenu = () => {
	const navigate = useAppNavigate();
	const [isOpen, toggle] = useState(false);

	const toggleDrawer = () => {
		toggle(!isOpen);
	};

	return (
		<AppBar position="static">
			<Box sx={{ maxWidth: 1200, mx: 'auto', px: 4 }}>
				<Toolbar sx={{ px: 0, justifyContent: 'flex-start' }}>
					<IconButton
						onClick={toggleDrawer}
						color="inherit"
						aria-label="menu"
						sx={{
							borderColor: "text.secondary",
							border: "1px solid",
							color: "#ffffff",
							mr: 2,
						}}
					>
						<MenuIcon />
					</IconButton>
					<SvgIcon
						component={"div"}
						sx={{
							height: 51,
							display: "flex",
							alignItems: "center",
							width: "auto",
							"&:hover": {
								cursor: "pointer",
							},
						}}
						onClick={() => {
							navigate.toHome();
						}}
					>
						{ReactIcon}
					</SvgIcon>
					<SwipeableDrawer
						anchor="right"
						open={isOpen}
						onClose={toggleDrawer}
						onOpen={toggleDrawer}
					>
						<Menu toggleDrawer={toggleDrawer} />
					</SwipeableDrawer>
				</Toolbar>
			</Box>
		</AppBar>
	);
};
