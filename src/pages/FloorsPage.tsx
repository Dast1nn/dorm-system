import PowerSettingsNewRoundedIcon from '@mui/icons-material/PowerSettingsNewRounded'
import {
	Alert,
	Chip,
	FormControlLabel,
	Grid,
	Stack,
	Switch,
	Typography,
} from '@mui/material'
import { useEffect, useMemo, useState } from 'react'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { PageHeader } from '../components/PageHeader'
import { SectionCard } from '../components/SectionCard'
import { floorsService } from '../services/floors.service'
import { useUiStore } from '../store/uiStore'
import type { Floor } from '../types'
import { BLOCKS } from '../utils/constants'
import { getErrorMessage } from '../utils/http'

export const FloorsPage = () => {
	const showSnackbar = useUiStore(state => state.showSnackbar)
	const [floors, setFloors] = useState<Floor[]>([])
	const [loading, setLoading] = useState(true)
	const [updating, setUpdating] = useState(false)
	const [error, setError] = useState<string | null>(null)
	const [selectedFloor, setSelectedFloor] = useState<Floor | null>(null)
	const [nextActiveState, setNextActiveState] = useState(false)

	const loadFloors = async () => {
		setLoading(true)

		try {
			const response = await floorsService.getFloors()
			setFloors(response)
			setError(null)
		} catch (loadError) {
			setError(getErrorMessage(loadError, 'Unable to load floor settings.'))
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		void loadFloors()
	}, [])

	const groupedFloors = useMemo(
		() =>
			BLOCKS.map(block => ({
				block,
				floors: floors
					.filter(floor => floor.block === block)
					.sort((a, b) => a.floorNumber - b.floorNumber),
			})),
		[floors],
	)

	const handleConfirmToggle = async () => {
		if (!selectedFloor) {
			return
		}

		setUpdating(true)

		try {
			const updated = await floorsService.toggleActive(
				selectedFloor.id,
				nextActiveState,
			)
			setFloors(current =>
				current.map(floor => (floor.id === updated.id ? updated : floor)),
			)
			showSnackbar(
				`Floor ${updated.block}-${updated.floorNumber} updated successfully.`,
				'success',
			)
			setSelectedFloor(null)
		} catch (toggleError) {
			showSnackbar(
				getErrorMessage(toggleError, 'Unable to update floor status.'),
				'error',
			)
		} finally {
			setUpdating(false)
		}
	}

	return (
		<Stack spacing={3}>
			<PageHeader
				title='Floors'
				subtitle='Lead admins can group floors by block and toggle whether a floor is currently active for operations.'
			/>

			{error ? <Alert severity='error'>{error}</Alert> : null}

			<Grid container spacing={1}>
				{groupedFloors.map(({ block, floors: blockFloors }) => (
					<Grid item key={block} md={6} xl={3} xs={12}>
						<SectionCard
							subtitle='Each floor can be enabled or disabled independently.'
							title={`Block ${block}`}
						>
							<Stack spacing={2}>
								{loading && !blockFloors.length ? (
									<Typography color='text.secondary' variant='body2'>
										Loading floors...
									</Typography>
								) : null}

								{!loading && !blockFloors.length ? (
									<Typography color='text.secondary' variant='body2'>
										No floors found in this block.
									</Typography>
								) : null}

								{blockFloors.map(floor => (
									<Stack
										alignItems='center'
										direction='row'
										justifyContent='space-between'
										key={floor.id}
										spacing={2}
										sx={{
											border: '1px solid rgba(148, 163, 184, 0.16)',
											borderRadius: 4,
											px: 2,
											py: 1.5,
										}}
									>
										<Stack spacing={0.5}>
											<Typography fontWeight={700}>
												Floor {floor.floorNumber}
											</Typography>
											<Chip
												color={floor.active ? 'success' : 'default'}
												icon={<PowerSettingsNewRoundedIcon />}
												label={floor.active ? 'Active' : 'Inactive'}
												size='small'
												variant={floor.active ? 'filled' : 'outlined'}
											/>
										</Stack>
										<FormControlLabel
											control={
												<Switch
													checked={floor.active}
													onChange={(_, checked) => {
														setSelectedFloor(floor)
														setNextActiveState(checked)
													}}
												/>
											}
											label=''
										/>
									</Stack>
								))}
							</Stack>
						</SectionCard>
					</Grid>
				))}
			</Grid>

			<ConfirmDialog
				confirmText={nextActiveState ? 'Activate floor' : 'Disable floor'}
				description={
					selectedFloor
						? `Are you sure you want to ${nextActiveState ? 'activate' : 'disable'} Block ${selectedFloor.block}, Floor ${selectedFloor.floorNumber}?`
						: ''
				}
				loading={updating}
				onClose={() => setSelectedFloor(null)}
				onConfirm={handleConfirmToggle}
				open={Boolean(selectedFloor)}
				title='Confirm floor change'
			/>
		</Stack>
	)
}
