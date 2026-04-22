import { Card, CardContent, Stack, Typography } from '@mui/material'
import type { ReactNode } from 'react'

interface SectionCardProps {
	title?: string
	subtitle?: string
	action?: ReactNode
	children: ReactNode
}

export const SectionCard = ({
	title,
	subtitle,
	action,
	children,
}: SectionCardProps) => (
	<Card>
		<CardContent sx={{ p: 3 }}>
			{title || action ? (
				<Stack
					alignItems={{ sm: 'center', xs: 'flex-start' }}
					direction={{ sm: 'row', xs: 'column' }}
					justifyContent='space-between'
					mb={title ? 3 : 0}
					spacing={2}
				>
					<Stack spacing={0.5}>
						{title ? <Typography variant='h6'>{title}</Typography> : null}
						{subtitle ? (
							<Typography color='text.secondary' variant='body2'>
								{subtitle}
							</Typography>
						) : null}
					</Stack>
					{action}
				</Stack>
			) : null}
			{children}
		</CardContent>
	</Card>
)
