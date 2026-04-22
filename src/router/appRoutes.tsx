import AdminPanelSettingsRoundedIcon from '@mui/icons-material/AdminPanelSettingsRounded'
import ApartmentRoundedIcon from '@mui/icons-material/ApartmentRounded'
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded'
import FastfoodRoundedIcon from '@mui/icons-material/FastfoodRounded'
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded'
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded'
import SettingsRoundedIcon from '@mui/icons-material/SettingsRounded'
import ViewTimelineRoundedIcon from '@mui/icons-material/ViewTimelineRounded'
import { lazy, Suspense, type ReactNode } from 'react'
import { PageLoader } from '../components/PageLoader'
import { ChangePasswordPage } from '../pages/ChangePasswordPage'
import type { AppRole } from '../types'
import {
	ALL_ADMIN_ROLES,
	GENDER_ADMIN_ROLES,
	LEAD_ADMIN_ONLY,
} from '../utils/roles'

const DashboardPage = lazy(() =>
	import('../pages/DashboardPage').then(module => ({
		default: module.DashboardPage,
	})),
)
const StudentsPage = lazy(() =>
	import('../pages/StudentsPage').then(module => ({
		default: module.StudentsPage,
	})),
)
const AdminsPage = lazy(() =>
	import('../pages/AdminsPage').then(module => ({
		default: module.AdminsPage,
	})),
)
const FloorsPage = lazy(() =>
	import('../pages/FloorsPage').then(module => ({
		default: module.FloorsPage,
	})),
)
const RegistrationSettingsPage = lazy(() =>
	import('../pages/RegistrationSettingsPage').then(module => ({
		default: module.RegistrationSettingsPage,
	})),
)
const PostsPage = lazy(() =>
	import('../pages/PostsPage').then(module => ({ default: module.PostsPage })),
)
const MealSlotsPage = lazy(() =>
	import('../pages/MealSlotsPage').then(module => ({
		default: module.MealSlotsPage,
	})),
)
const MealRulesPage = lazy(() =>
	import('../pages/MealRulesPage').then(module => ({
		default: module.MealRulesPage,
	})),
)

const withSuspense = (element: ReactNode) => (
	<Suspense fallback={<PageLoader message='Loading page...' />}>
		{element}
	</Suspense>
)

export interface AppRouteDefinition {
	path: string
	label: string
	icon: ReactNode
	element: ReactNode
	roles: AppRole[]
	showInSidebar: boolean
}

export const appRoutes: AppRouteDefinition[] = [
	{
		path: '/dashboard',
		label: 'Dashboard',
		icon: <DashboardRoundedIcon />,
		element: withSuspense(<DashboardPage />),
		roles: ALL_ADMIN_ROLES,
		showInSidebar: true,
	},
	{
		path: '/students',
		label: 'Students',
		icon: <PeopleAltRoundedIcon />,
		element: withSuspense(<StudentsPage />),
		roles: ALL_ADMIN_ROLES,
		showInSidebar: true,
	},
	{
		path: '/admins',
		label: 'Admins',
		icon: <AdminPanelSettingsRoundedIcon />,
		element: withSuspense(<AdminsPage />),
		roles: LEAD_ADMIN_ONLY,
		showInSidebar: true,
	},
	{
		path: '/floors',
		label: 'Floors',
		icon: <ApartmentRoundedIcon />,
		element: withSuspense(<FloorsPage />),
		roles: LEAD_ADMIN_ONLY,
		showInSidebar: true,
	},
	{
		path: '/registration-settings',
		label: 'Registration',
		icon: <SettingsRoundedIcon />,
		element: withSuspense(<RegistrationSettingsPage />),
		roles: LEAD_ADMIN_ONLY,
		showInSidebar: true,
	},
	{
		path: '/posts',
		label: 'Posts',
		icon: <MenuBookRoundedIcon />,
		element: withSuspense(<PostsPage />),
		roles: ALL_ADMIN_ROLES,
		showInSidebar: true,
	},
	{
		path: '/meal-slots',
		label: 'Meal Slots',
		icon: <ViewTimelineRoundedIcon />,
		element: withSuspense(<MealSlotsPage />),
		roles: GENDER_ADMIN_ROLES,
		showInSidebar: true,
	},
	{
		path: '/meal-rules',
		label: 'Meal Rules',
		icon: <FastfoodRoundedIcon />,
		element: withSuspense(<MealRulesPage />),
		roles: GENDER_ADMIN_ROLES,
		showInSidebar: true,
	},
	{
		path: '/change-password',
		label: 'Change Password',
		icon: <SettingsRoundedIcon />,
		element: withSuspense(<ChangePasswordPage />),
		roles: ALL_ADMIN_ROLES,
		showInSidebar: true,
	},
]

export const sidebarRoutes = appRoutes.filter(route => route.showInSidebar)
