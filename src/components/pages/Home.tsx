import { 
	Box, 
	Card, 
	CardContent, 
	CardActions, 
	Container, 
	Typography, 
	Chip, 
	Button,
	Paper,
	Stack,
	Avatar
} from "@mui/material";
import { BrandName } from "@/theme";

import { useTheme } from "@mui/material/styles";
import { Link } from "react-router-dom";

export function Home() {
	const theme = useTheme();


	const brandThemes = [
		{
			name: "Rustoleum Home",
			key: BrandName.RUSTOLEUM_HOME,
			description: "Professional home improvement brand theme with industrial aesthetics",
			colors: ["#1a365d", "#2d3748", "#4a5568"],
			status: "Active"
		},
		{
			name: "Wipe New",
			key: BrandName.WIPENEW,
			description: "Modern automotive care brand theme with sleek, contemporary design",
			colors: ["#2b6cb0", "#4299e1", "#63b3ed"],
			status: "Active"
		}
	];

	const componentCategories = [
		{
			name: "Button Components",
			description: "Interactive buttons with multiple variants and states",
			components: [
				"Main Button Component (Primary, Secondary, Ghost, Outline)",
				"Icon Button Component", 
				"Carousel Navigation Button",
				"Toggle Switch Component"
			],
			path: "http://localhost:6006/?path=/docs/global-components-button--docs",
			status: "In Progress",
			clickUpTasks: 6
		},
		{
			name: "Content Card Components", 
			description: "Product and content display cards with responsive layouts",
			components: [
				"Product Card Component",
				"Product Card Color Swatches",
				"Product Card Price Element",
				"Blog Article Card (2:3)",
				"Pinterest Feed Card (2:3)",
				"Category Card Component"
			],
			path: "http://localhost:6006/?path=/docs/content-cards--docs",
			status: "Backlog",
			clickUpTasks: 7
		},
		{
			name: "Navigation Elements",
			description: "Navigation components for seamless user experience",
			components: [
				"Pill Selector",
				"Breadcrumbs", 
				"Pagination",
				"Scroll Indicator",
				"Footer Navigation System",
				"Mobile Footer Navigation with Dropdown"
			],
			path: "http://localhost:6006/?path=/docs/navigation--docs",
			status: "Backlog",
			clickUpTasks: 6
		},
		{
			name: "Layout & Typography",
			description: "Typography system and responsive grid components",
			components: [
				"Responsive Typography System",
				"Responsive Grid System", 
				"Responsive Container Component System",
				"Responsive Breakpoint System"
			],
			path: "http://localhost:6006/?path=/docs/layout-system--docs",
			status: "In Progress",
			clickUpTasks: 4
		},
		{
			name: "Form Components",
			description: "Input components with validation and accessibility",
			components: [
				"Text Fields",
				"Select with Controller", 
				"Checkbox with Controller",
				"Address Complete",
				"Password Field with Controller"
			],
			path: "http://localhost:6006/?path=/docs/form-components--docs",
			status: "Available",
			clickUpTasks: 5
		},
		{
			name: "Icon System",
			description: "Phosphor icon library integration and icon components",
			components: [
				"Phosphor Icon Library Integration",
				"Global Icon Component",
				"Icon Button States"
			],
			path: "http://localhost:6006/?path=/docs/icon-system--docs", 
			status: "Backlog",
			clickUpTasks: 3
		}
	];

	const clickUpStats = {
		totalTasks: componentCategories.reduce((sum, cat) => sum + cat.clickUpTasks, 0),
		inProgress: componentCategories.filter(cat => cat.status === 'In Progress').reduce((sum, cat) => sum + cat.clickUpTasks, 0),
		available: componentCategories.filter(cat => cat.status === 'Available').reduce((sum, cat) => sum + cat.clickUpTasks, 0),
		backlog: componentCategories.filter(cat => cat.status === 'Backlog').reduce((sum, cat) => sum + cat.clickUpTasks, 0),
		completed: 1 // Button component completed
	};

	return (
		<Container maxWidth="xl" sx={{ py: 4 }}>
			{/* Header Section */}
			<Box sx={{ mb: 6 }}>
				<Typography variant="h1" sx={{ mb: 2, fontWeight: 'bold' }}>
					BigCommerce Theme System
				</Typography>
				<Typography variant="h4" color="text.secondary" sx={{ mb: 3 }}>
					Master Theme Repository & Component Library
				</Typography>
				<Typography variant="body1" sx={{ maxWidth: 800 }}>
					This repository serves as the central hub for all BigCommerce themes, components, and design systems. 
					It provides a unified foundation that other BigCommerce sites can inherit to maintain consistency 
					across the platform while enabling headless content consumption via GraphQL.
				</Typography>
			</Box>

			{/* Brand Themes Section */}
			<Box sx={{ mb: 6 }}>
				<Typography variant="h2" sx={{ mb: 3 }}>
					Brand Themes
				</Typography>
				<Box sx={{ 
					display: 'grid', 
					gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, 
					gap: 3 
				}}>
					{brandThemes.map((brand) => (
						<Card 
							key={brand.key}
							sx={{ 
								height: '100%',
								transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
								'&:hover': {
									transform: 'translateY(-4px)',
									boxShadow: theme.shadows[8]
								}
							}}
						>
							<CardContent>
								<Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
									<Avatar 
										sx={{ 
											bgcolor: brand.colors[0],
											width: 48,
											height: 48
										}}
									>
										{brand.name.charAt(0)}
									</Avatar>
									<Box>
										<Typography variant="h5" component="h3">
											{brand.name}
										</Typography>
										<Chip 
											label={brand.status} 
											color="success" 
											size="small"
										/>
									</Box>
								</Stack>
								<Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
									{brand.description}
								</Typography>
								<Stack direction="row" spacing={1}>
									{brand.colors.map((color, index) => (
										<Box
											key={index}
											sx={{
												width: 24,
												height: 24,
												borderRadius: '50%',
												bgcolor: color,
												border: '2px solid',
												borderColor: 'divider'
											}}
										/>
									))}
								</Stack>
							</CardContent>
							<CardActions>
								<Button size="small" color="primary">
									View Theme
								</Button>
								<Button size="small">
									Customize
								</Button>
							</CardActions>
						</Card>
					))}
				</Box>
			</Box>

			{/* Component Library Section */}
			<Box sx={{ mb: 6 }}>
				<Typography variant="h2" sx={{ mb: 3 }}>
					Component Library
				</Typography>
				<Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
					Comprehensive component system tracked in ClickUp project management
				</Typography>
				<Box sx={{ 
					display: 'grid', 
					gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '1fr 1fr 1fr 1fr' }, 
					gap: 3 
				}}>
					{componentCategories.map((category) => (
						<Card 
							key={category.name}
							sx={{ 
								height: '100%',
								transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
								'&:hover': {
									transform: 'translateY(-4px)',
									boxShadow: theme.shadows[8]
								}
							}}
						>
							<CardContent>
								<Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 1 }}>
									<Typography variant="h6" component="h3">
										{category.name}
									</Typography>
									<Chip 
										label={`${category.clickUpTasks} tasks`}
										size="small"
										variant="outlined"
									/>
									<Chip 
										label={category.status} 
										color={category.status === 'In Progress' ? 'warning' : 
											   category.status === 'Available' ? 'success' : 'default'}
										size="small"
									/>
								</Stack>
								<Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
									{category.description}
								</Typography>
								<Stack spacing={0.5}>
									{category.components.map((component) => (
										<Chip 
											key={component}
											label={component} 
											size="small" 
											variant="outlined"
											sx={{ fontSize: '0.75rem' }}
										/>
									))}
								</Stack>
							</CardContent>
							<CardActions>
								<Button 
									size="small" 
									color="primary" 
									fullWidth
									component="a"
									href={category.path}
									target="_blank"
									rel="noopener noreferrer"
									sx={{ textDecoration: 'none' }}
								>
									View in Storybook
								</Button>
							</CardActions>
						</Card>
					))}
				</Box>
			</Box>

			{/* ClickUp Project Stats */}
			<Box sx={{ mb: 6 }}>
				<Typography variant="h2" sx={{ mb: 3 }}>
					Development Progress
				</Typography>
				<Paper sx={{ p: 3, mb: 4 }}>
					<Typography variant="h6" sx={{ mb: 2 }}>
						ClickUp Task Overview
					</Typography>
					<Box sx={{ 
						display: 'grid', 
						gridTemplateColumns: { xs: '1fr 1fr', md: '1fr 1fr 1fr 1fr 1fr' }, 
						gap: 2,
						textAlign: 'center'
					}}>
						<Box>
							<Typography variant="h4" color="primary.main">{clickUpStats.totalTasks}</Typography>
							<Typography variant="body2" color="text.secondary">Total Tasks</Typography>
						</Box>
						<Box>
							<Typography variant="h4" color="warning.main">{clickUpStats.inProgress}</Typography>
							<Typography variant="body2" color="text.secondary">In Progress</Typography>
						</Box>
						<Box>
							<Typography variant="h4" color="success.main">{clickUpStats.available}</Typography>
							<Typography variant="body2" color="text.secondary">Available</Typography>
						</Box>
						<Box>
							<Typography variant="h4" color="info.main">{clickUpStats.backlog}</Typography>
							<Typography variant="body2" color="text.secondary">Backlog</Typography>
						</Box>
						<Box>
							<Typography variant="h4" color="success.main">{clickUpStats.completed}</Typography>
							<Typography variant="body2" color="text.secondary">Completed</Typography>
						</Box>
					</Box>
				</Paper>
			</Box>

			{/* Quick Actions Section */}
			<Box sx={{ mb: 6 }}>
				<Typography variant="h2" sx={{ mb: 3 }}>
					Quick Actions
				</Typography>
				<Paper sx={{ p: 3 }}>
					<Box sx={{ 
						display: 'grid', 
						gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' }, 
						gap: 3 
					}}>
						<Box sx={{ textAlign: 'center' }}>
							<Typography variant="h6" sx={{ mb: 1 }}>
								Storybook Component Library
							</Typography>
							<Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
								Interactive component documentation and playground
							</Typography>
							<Button 
								component="a"
								href="http://localhost:6006"
								target="_blank"
								rel="noopener noreferrer"
								variant="contained" 
								color="primary"
								sx={{ textDecoration: 'none' }}
							>
								Launch Storybook
							</Button>
						</Box>
						<Box sx={{ textAlign: 'center' }}>
							<Typography variant="h6" sx={{ mb: 1 }}>
								Live Theme Demo
							</Typography>
							<Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
								Test brand themes and component variations
							</Typography>
							<Button 
								variant="outlined" 
								size="medium"
								component={Link}
								to="/theme-demo"
								sx={{ textDecoration: 'none' }}
							>
								View Theme Demo
							</Button>
						</Box>
						<Box sx={{ textAlign: 'center' }}>
							<Typography variant="h6" sx={{ mb: 1 }}>
								API Reference
							</Typography>
							<Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
								GraphQL schema and integration docs
							</Typography>
							<Button variant="outlined" size="medium">
								View API Docs
							</Button>
						</Box>
					</Box>
				</Paper>
			</Box>

		</Container>
	);
}

export default Home;
