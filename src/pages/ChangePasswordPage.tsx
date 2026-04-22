import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded'
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded'
import { LoadingButton } from '@mui/lab'
import {
	Alert,
	Card,
	CardContent,
	IconButton,
	InputAdornment,
	Stack,
	TextField,
	Typography,
} from '@mui/material'
import { useState } from 'react'
import { PageHeader } from '../components/PageHeader'
import { authService } from '../services/auth.service'
import { useUiStore } from '../store/uiStore'
import type { ChangePasswordPayload } from '../types'
import { getErrorMessage } from '../utils/http'
const emptyForm: ChangePasswordPayload = {
	password: '',
	newPassword: '',
	repeatNewPassword: '',
}

export const ChangePasswordPage = () => {
	const showSnackbar = useUiStore(state => state.showSnackbar)
	const [form, setForm] = useState<ChangePasswordPayload>(emptyForm)
	const [submitting, setSubmitting] = useState(false)
	const [error, setError] = useState<string | null>(null)
	// Стейты для видимости каждого пароля отдельно
	const [showCurrentPassword, setShowCurrentPassword] = useState(false)
	const [showNewPassword, setShowNewPassword] = useState(false)
	const [showRepeatPassword, setShowRepeatPassword] = useState(false)
	const handleMouseDownPassword = (
		event: React.MouseEvent<HTMLButtonElement>,
	) => {
		event.preventDefault()
	}

	const handleFormChange = (
		key: keyof ChangePasswordPayload,
		value: string,
	) => {
		setForm(current => ({
			...current,
			[key]: value,
		}))
		// Очищаем ошибку валидации при вводе
		if (error) {
			setError(null)
		}
	}

	const handleSubmit = async () => {
		// 1. Базовая валидация на клиенте
		if (!form.password || !form.newPassword || !form.repeatNewPassword) {
			setError('Please fill in all password fields.')
			return
		}

		if (form.newPassword !== form.repeatNewPassword) {
			setError('New passwords do not match. Please try again.')
			return
		}

		if (form.newPassword.length < 8) {
			// Можешь изменить минимальную длину, если нужно
			setError('New password must be at least 8 characters long.')
			return
		}

		setSubmitting(true)
		setError(null)

		try {
			// 2. Отправка запроса
			const response = await authService.changePassword(form)

			showSnackbar(
				response.message || 'Password updated successfully.',
				'success',
			)

			// 3. Очистка формы после успешной смены
			setForm(emptyForm)
		} catch (submitError) {
			setError(
				getErrorMessage(
					submitError,
					'Unable to change password. Please check your current password.',
				),
			)
		} finally {
			setSubmitting(false)
		}
	}

	return (
		<Stack spacing={3} maxWidth='sm' mx='auto' width='100%'>
			<PageHeader
				title='Change Password'
				subtitle='Update your account password to keep your profile secure.'
			/>

			<Card>
				<CardContent sx={{ p: 4 }}>
					<Stack spacing={3}>
						<Typography variant='h6'>Security Settings</Typography>

						<Stack spacing={2.5}>
							<TextField
								fullWidth
								label='Current Password'
								onChange={event =>
									handleFormChange('password', event.target.value)
								}
								type={showCurrentPassword ? 'text' : 'password'}
								value={form.password}
								InputProps={{
									endAdornment: (
										<InputAdornment position='end'>
											<IconButton
												onClick={() => setShowCurrentPassword(prev => !prev)}
												onMouseDown={handleMouseDownPassword}
												edge='end'
											>
												{showCurrentPassword ? (
													<VisibilityOffRoundedIcon />
												) : (
													<VisibilityRoundedIcon />
												)}
											</IconButton>
										</InputAdornment>
									),
								}}
							/>

							<TextField
								fullWidth
								label='New Password'
								onChange={event =>
									handleFormChange('newPassword', event.target.value)
								}
								type={showNewPassword ? 'text' : 'password'}
								value={form.newPassword}
								helperText="Make sure it's at least 8 characters."
								InputProps={{
									endAdornment: (
										<InputAdornment position='end'>
											<IconButton
												onClick={() => setShowNewPassword(prev => !prev)}
												onMouseDown={handleMouseDownPassword}
												edge='end'
											>
												{showNewPassword ? (
													<VisibilityOffRoundedIcon />
												) : (
													<VisibilityRoundedIcon />
												)}
											</IconButton>
										</InputAdornment>
									),
								}}
							/>

							<TextField
								fullWidth
								label='Confirm New Password'
								onChange={event =>
									handleFormChange('repeatNewPassword', event.target.value)
								}
								type={showRepeatPassword ? 'text' : 'password'}
								value={form.repeatNewPassword}
								InputProps={{
									endAdornment: (
										<InputAdornment position='end'>
											<IconButton
												onClick={() => setShowRepeatPassword(prev => !prev)}
												onMouseDown={handleMouseDownPassword}
												edge='end'
											>
												{showRepeatPassword ? (
													<VisibilityOffRoundedIcon />
												) : (
													<VisibilityRoundedIcon />
												)}
											</IconButton>
										</InputAdornment>
									),
								}}
							/>
						</Stack>

						{/* Вывод локальных ошибок валидации или ошибок от сервера */}
						{error ? <Alert severity='error'>{error}</Alert> : null}

						<Stack alignItems='flex-end' pt={1}>
							<LoadingButton
								loading={submitting}
								onClick={handleSubmit}
								variant='contained'
								size='large'
								fullWidth // Кнопка на всю ширину смотрится отлично на небольших формах
							>
								Update Password
							</LoadingButton>
						</Stack>
					</Stack>
				</CardContent>
			</Card>
		</Stack>
	)
}
