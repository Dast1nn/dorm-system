import AddRoundedIcon from '@mui/icons-material/AddRounded'

import PersonAddAltRoundedIcon from '@mui/icons-material/PersonAddAltRounded'

import { LoadingButton } from '@mui/lab'

import {
	Alert,
	Button,
	Dialog,
	DialogActions,
	DialogContent,
	DialogTitle,
	FormControl,
	Grid,
	InputLabel,
	MenuItem,
	Select,
	Stack,
	TextField,
	Typography,
} from '@mui/material'

import { useEffect, useMemo, useState } from 'react'

import { FileUploadButton } from '../components/FileUploadButton'

import { PageHeader } from '../components/PageHeader'

import { SectionCard } from '../components/SectionCard'

import { SimpleTable, type TableColumn } from '../components/SimpleTable'

import { studentsService } from '../services/students.service'

import { useUiStore } from '../store/uiStore'

import type { Gender, StudentCreatePayload, UserSummary } from '../types'

import { formatGender, getFullName } from '../utils/format'

import { getErrorMessage } from '../utils/http'

const emptyStudentForm: StudentCreatePayload = {
	name: '',

	surname: '',

	email: '',

	studentIdentifier: '',

	gender: 'MALE',
}

const mergeUsers = (existing: UserSummary[], incoming: UserSummary[]) => {
	const map = new Map<string, UserSummary>()

	;[...incoming, ...existing].forEach(student => {
		map.set(student.id, student)
	})

	return Array.from(map.values())
}

export const StudentsPage = () => {
	const showSnackbar = useUiStore(state => state.showSnackbar)

	const [students, setStudents] = useState<UserSummary[]>([])

	const [loading, setLoading] = useState(true)

	const [submitting, setSubmitting] = useState(false)

	const [importing, setImporting] = useState(false)

	const [error, setError] = useState<string | null>(null)

	const [dialogOpen, setDialogOpen] = useState(false)

	const [studentForm, setStudentForm] =
		useState<StudentCreatePayload>(emptyStudentForm)

	const loadStudents = async () => {
		setLoading(true)

		try {
			const response = await studentsService.getStudents()

			setStudents(response)

			setError(null)
		} catch (loadError) {
			setError(getErrorMessage(loadError, 'Unable to load students.'))
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		void loadStudents()
	}, [])

	const columns = useMemo<TableColumn<UserSummary>[]>(
		() => [
			{
				id: 'name',

				label: 'Student',

				render: student => (
					<Stack spacing={0.5}>
						<Typography fontWeight={700} variant='body2'>
							{getFullName(student)}
						</Typography>

						<Typography color='text.secondary' variant='caption'>
							{student.email}
						</Typography>
					</Stack>
				),
			},

			{
				id: 'identifier',

				label: 'Identifier',

				render: student => student.studentIdentifier ?? 'N/A',
			},

			{
				id: 'gender',

				label: 'Gender',

				render: student => formatGender(student.gender),
			},

			{
				id: 'role',

				label: 'Role',

				render: student => student.role.replace('_', ' '),
			},
		],

		[],
	)

	const handleCreateStudent = async () => {
		setSubmitting(true)

		try {
			const created = await studentsService.createStudent(studentForm)

			setStudents(current => mergeUsers(current, [created]))

			setDialogOpen(false)

			setStudentForm(emptyStudentForm)

			showSnackbar('Student created successfully.', 'success')
		} catch (submitError) {
			showSnackbar(
				getErrorMessage(submitError, 'Unable to create student.'),
				'error',
			)
		} finally {
			setSubmitting(false)
		}
	}

	const handleImportStudents = async (files: FileList) => {
		const [file] = Array.from(files)

		if (!file) {
			return
		}

		setImporting(true)

		try {
			const response = await studentsService.importStudents(file)

			setStudents(current => mergeUsers(current, response.students))

			showSnackbar(
				`${response.importedCount} students imported successfully.`,
				'success',
			)

			setError(null)
		} catch (importError) {
			showSnackbar(
				getErrorMessage(importError, 'Unable to import students.'),
				'error',
			)
		} finally {
			setImporting(false)
		}
	}

	const handleFormChange = <K extends keyof StudentCreatePayload>(
		key: K,
		value: StudentCreatePayload[K],
	) => {
		setStudentForm(current => ({
			...current,

			[key]: value,
		}))
	}

	return (
		<Stack spacing={3}>
			<PageHeader
				title='Students'
				subtitle='Create student accounts, import Excel rosters, and monitor the student data surfaced by your assigned admin scope.'
				actions={
					<Stack direction={{ sm: 'row', xs: 'column' }} spacing={1.5}>
						<FileUploadButton
							accept='.xlsx,.xls,.csv'
							disabled={importing}
							label={importing ? 'Importing...' : 'Import Excel'}
							onFilesSelected={handleImportStudents}
						/>

						<Button
							onClick={() => setDialogOpen(true)}
							startIcon={<AddRoundedIcon />}
							variant='contained'
						>
							Add student
						</Button>
					</Stack>
				}
			/>

			{error ? <Alert severity='warning'>{error}</Alert> : null}

			<SectionCard
				subtitle='If the backend does not expose a student listing endpoint yet, new imports and created users still appear immediately in this table.'
				title='Student records'
			>
				<SimpleTable
					columns={columns}
					emptyMessage='No students available yet.'
					getRowKey={student => student.id}
					loading={loading}
					rows={students}
				/>
			</SectionCard>

			<Dialog
				maxWidth='sm'
				onClose={() => setDialogOpen(false)}
				open={dialogOpen}
				fullWidth
			>
				<DialogTitle>
					<Stack alignItems='center' direction='row' spacing={1}>
						<PersonAddAltRoundedIcon color='primary' />

						<Typography variant='h6'>Create Student</Typography>
					</Stack>
				</DialogTitle>

				<DialogContent dividers>
					<Grid container spacing={2}>
						<Grid item sm={6} xs={12}>
							<TextField
								fullWidth
								label='Name'
								onChange={event => handleFormChange('name', event.target.value)}
								value={studentForm.name}
							/>
						</Grid>

						<Grid item sm={6} xs={12}>
							<TextField
								fullWidth
								label='Surname'
								onChange={event =>
									handleFormChange('surname', event.target.value)
								}
								value={studentForm.surname}
							/>
						</Grid>

						<Grid item sm={6} xs={12}>
							<TextField
								fullWidth
								label='Email'
								onChange={event =>
									handleFormChange('email', event.target.value)
								}
								type='email'
								value={studentForm.email}
							/>
						</Grid>

						<Grid item sm={6} xs={12}>
							<TextField
								fullWidth
								label='Student Identifier'
								onChange={event =>
									handleFormChange('studentIdentifier', event.target.value)
								}
								value={studentForm.studentIdentifier}
							/>
						</Grid>

						<Grid item xs={12}>
							<FormControl fullWidth>
								<InputLabel id='student-gender-label'>Gender</InputLabel>

								<Select
									label='Gender'
									labelId='student-gender-label'
									onChange={event =>
										handleFormChange('gender', event.target.value as Gender)
									}
									value={studentForm.gender}
								>
									<MenuItem value='MALE'>Male</MenuItem>

									<MenuItem value='FEMALE'>Female</MenuItem>
								</Select>
							</FormControl>
						</Grid>
					</Grid>
				</DialogContent>

				<DialogActions sx={{ px: 3, py: 2 }}>
					<Button onClick={() => setDialogOpen(false)} variant='outlined'>
						Cancel
					</Button>

					<LoadingButton
						loading={submitting}
						onClick={handleCreateStudent}
						variant='contained'
					>
						Save student
					</LoadingButton>
				</DialogActions>
			</Dialog>
		</Stack>
	)
}
