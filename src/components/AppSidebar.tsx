import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings'
import {
	Box,
	Chip,
	Divider,
	Drawer,
	List,
	ListItemButton,
	ListItemIcon,
	ListItemText,
	Stack,
	Toolbar,
	Typography,
} from '@mui/material'
import { NavLink, useLocation } from 'react-router-dom'
import { sidebarRoutes } from '../router/appRoutes'
import { useAuthStore } from '../store/authStore'
import { canAccessRole } from '../utils/roles'
export const SIDEBAR_WIDTH = 280

interface AppSidebarProps {
	mobileOpen: boolean
	onClose: () => void
}

export const AppSidebar = ({ mobileOpen, onClose }: AppSidebarProps) => {
	const location = useLocation()
	const role = useAuthStore(state => state.role)

	const items = sidebarRoutes.filter(route => canAccessRole(role, route.roles))

	const content = (
		<Box sx={{ height: '100%', px: 2, py: 2 }}>
			<Toolbar disableGutters sx={{ alignItems: 'flex-start', minHeight: 76 }}>
				<Stack direction='row' spacing={1.5}>
					<Box
						sx={{
							alignItems: 'center',
							background:
								'linear-gradient(135deg, rgba(15,118,110,0.16), rgba(194,65,12,0.14))',
							borderRadius: 4,
							color: 'primary.main',
							display: 'grid',
							height: 52,
							placeItems: 'center',
							width: 52,
						}}
					>
						<AdminPanelSettingsIcon />
					</Box>
					<Box>
						<Typography variant='h6'>Dorm Admin</Typography>
						<Typography color='text.secondary' variant='body2'>
							Secure staff workspace
						</Typography>
					</Box>
				</Stack>
			</Toolbar>

			<Divider sx={{ mb: 2 }} />

			<Chip
				color='primary'
				label='Role aware navigation'
				sx={{ mb: 2 }}
				variant='outlined'
			/>

			<List sx={{ display: 'grid', gap: 0.5 }}>
				{items.map(route => {
					const active = location.pathname === route.path

					return (
						<ListItemButton
							component={NavLink}
							key={route.path}
							onClick={onClose}
							sx={{
								borderRadius: 3,
								minHeight: 48,
								px: 1.5,
								...(active && {
									backgroundColor: 'rgba(15, 118, 110, 0.12)',
									color: 'primary.main',
								}),
							}}
							to={route.path}
						>
							<ListItemIcon
								sx={{
									color: active ? 'primary.main' : 'text.secondary',
									minWidth: 40,
								}}
							>
								{route.icon}
							</ListItemIcon>
							<ListItemText primary={route.label} />
						</ListItemButton>
					)
				})}
			</List>
		</Box>
	)

	return (
		<>
			<Drawer
				ModalProps={{ keepMounted: true }}
				onClose={onClose}
				open={mobileOpen}
				sx={{
					display: { lg: 'none', xs: 'block' },
					'& .MuiDrawer-paper': {
						boxSizing: 'border-box',
						width: SIDEBAR_WIDTH,
					},
				}}
				variant='temporary'
			>
				{content}
			</Drawer>

			<Drawer
				open
				sx={{
					display: { lg: 'block', xs: 'none' },
					'& .MuiDrawer-paper': {
						borderRight: '1px solid rgba(148, 163, 184, 0.14)',
						boxSizing: 'border-box',
						width: SIDEBAR_WIDTH,
					},
				}}
				variant='permanent'
			>
				{content}
			</Drawer>
		</>
	)
}
