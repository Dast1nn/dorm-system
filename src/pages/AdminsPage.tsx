import EditRoundedIcon from '@mui/icons-material/EditRounded'
import { LoadingButton } from '@mui/lab'
import {
	Alert,
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	Grid,
	Stack,
	TextField,
	Typography,
} from '@mui/material'
import { useEffect, useMemo, useState } from 'react'
import { PageHeader } from '../components/PageHeader'
import { SectionCard } from '../components/SectionCard'
import { SimpleTable, type TableColumn } from '../components/SimpleTable'
import { adminsService } from '../services/admins.service'
import { useUiStore } from '../store/uiStore'
import type { AdminUpdatePayload, UserSummary } from '../types'
import { getFullName } from '../utils/format'
import { getErrorMessage } from '../utils/http'

const emptyAdminForm: AdminUpdatePayload = {
	name: '',
	surname: '',
	email: '',
}

export const AdminsPage = () => {
	const showSnackbar = useUiStore(state => state.showSnackbar)
	const [admins, setAdmins] = useState<UserSummary[]>([])
	const [loading, setLoading] = useState(true)
	const [submitting, setSubmitting] = useState(false)
	const [error, setError] = useState<string | null>(null)
	const [editingAdmin, setEditingAdmin] = useState<UserSummary | null>(null)
	const [form, setForm] = useState<AdminUpdatePayload>(emptyAdminForm)

	const loadAdmins = async () => {
		setLoading(true)

		try {
			const response = await adminsService.getAdmins()
			setAdmins(response)
			setError(null)
		} catch (loadError) {
			setError(getErrorMessage(loadError, 'Unable to load admin accounts.'))
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		void loadAdmins()
	}, [])

	const columns = useMemo<TableColumn<UserSummary>[]>(
		() => [
			{
				id: 'name',
				label: 'Admin',
				render: admin => (
					<Stack spacing={0.5}>
						<Typography fontWeight={700} variant='body2'>
							{getFullName(admin)}
						</Typography>
						<Typography color='text.secondary' variant='caption'>
							{admin.email}
						</Typography>
					</Stack>
				),
			},
			{
				id: 'role',
				label: 'Role',
				render: admin => admin.role.replace('_', ' '),
			},
			{
				id: 'actions',
				label: 'Actions',
				align: 'right',
				render: admin => (
					<Button
						onClick={() => {
							setEditingAdmin(admin)
							setForm({
								email: admin.email,
								name: admin.name,
								surname: admin.surname,
							})
						}}
						startIcon={<EditRoundedIcon />}
						variant='outlined'
					>
						Edit
					</Button>
				),
			},
		],
		[],
	)

	const handleSaveAdmin = async () => {
		if (!editingAdmin) {
			return
		}

		setSubmitting(true)

		try {
			const updated = await adminsService.updateAdmin(editingAdmin.id, form)
			setAdmins(current =>
				current.map(admin => (admin.id === updated.id ? updated : admin)),
			)
			showSnackbar('Admin updated successfully.', 'success')
			setEditingAdmin(null)
			setForm(emptyAdminForm)
		} catch (submitError) {
			showSnackbar(
				getErrorMessage(submitError, 'Unable to update admin.'),
				'error',
			)
		} finally {
			setSubmitting(false)
		}
	}

	return (
		<Stack spacing={3}>
			<PageHeader
				title='Admins'
				subtitle='Lead admins can review and maintain the dorm’s gender-admin accounts from one place.'
			/>

			{error ? <Alert severity='error'>{error}</Alert> : null}

			<SectionCard title='Administrator accounts'>
				<SimpleTable
					columns={columns}
					emptyMessage='No administrator accounts found.'
					getRowKey={admin => admin.id}
					loading={loading}
					rows={admins}
				/>
			</SectionCard>

			<Dialog
				maxWidth='sm'
				onClose={() => setEditingAdmin(null)}
				open={Boolean(editingAdmin)}
				fullWidth
			>
				<DialogTitle>Edit Admin</DialogTitle>
				<DialogContent dividers>
					<Grid container spacing={2}>
						<Grid item sm={6} xs={12}>
							<TextField
								fullWidth
								label='Name'
								onChange={event =>
									setForm(current => ({ ...current, name: event.target.value }))
								}
								value={form.name}
							/>
						</Grid>
						<Grid item sm={6} xs={12}>
							<TextField
								fullWidth
								label='Surname'
								onChange={event =>
									setForm(current => ({
										...current,
										surname: event.target.value,
									}))
								}
								value={form.surname}
							/>
						</Grid>
						<Grid item xs={12}>
							<TextField
								fullWidth
								label='Email'
								onChange={event =>
									setForm(current => ({
										...current,
										email: event.target.value,
									}))
								}
								type='email'
								value={form.email}
							/>
						</Grid>
					</Grid>
				</DialogContent>
				<DialogActions sx={{ px: 3, py: 2 }}>
					<Button onClick={() => setEditingAdmin(null)} variant='outlined'>
						Cancel
					</Button>
					<LoadingButton
						loading={submitting}
						onClick={handleSaveAdmin}
						variant='contained'
					>
						Save changes
					</LoadingButton>
				</DialogActions>
			</Dialog>
		</Stack>
	)
}
