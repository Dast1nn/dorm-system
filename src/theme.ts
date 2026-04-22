import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
	palette: {
		mode: 'light',
		primary: {
			main: '#0f766e',
			dark: '#115e59',
			light: '#5eead4',
			contrastText: '#f8fafc',
		},
		secondary: {
			main: '#c2410c',
			dark: '#9a3412',
			light: '#fdba74',
			contrastText: '#fff7ed',
		},
		background: {
			default: '#f4efe6',
			paper: '#fffdf8',
		},
		success: {
			main: '#15803d',
		},
		warning: {
			main: '#b45309',
		},
	},
	shape: {
		borderRadius: 10,
	},
	typography: {
		fontFamily: '"Manrope", "Segoe UI", sans-serif',
		h1: {
			fontFamily: '"Space Grotesk", "Manrope", sans-serif',
			fontWeight: 700,
		},
		h2: {
			fontFamily: '"Space Grotesk", "Manrope", sans-serif',
			fontWeight: 700,
		},
		h3: {
			fontFamily: '"Space Grotesk", "Manrope", sans-serif',
			fontWeight: 700,
		},
		h4: {
			fontFamily: '"Space Grotesk", "Manrope", sans-serif',
			fontWeight: 700,
		},
		h5: {
			fontFamily: '"Space Grotesk", "Manrope", sans-serif',
			fontWeight: 700,
		},
		h6: {
			fontFamily: '"Space Grotesk", "Manrope", sans-serif',
			fontWeight: 700,
		},
		button: {
			fontWeight: 700,
			textTransform: 'none',
		},
	},
	components: {
		MuiAppBar: {
			styleOverrides: {
				root: {
					backgroundImage:
						'linear-gradient(135deg, rgba(15,118,110,0.92), rgba(18,52,86,0.95))',
					boxShadow: '0 18px 36px rgba(15, 23, 42, 0.12)',
				},
			},
		},
		MuiCard: {
			styleOverrides: {
				root: {
					borderRadius: 16,
					boxShadow: '0 20px 40px rgba(15, 23, 42, 0.08)',
					border: '1px solid rgba(148, 163, 184, 0.16)',
					backgroundImage:
						'linear-gradient(180deg, rgba(255,255,255,0.96), rgba(255,250,240,0.92))',
				},
			},
		},
		MuiPaper: {
			styleOverrides: {
				rounded: {
					borderRadius: 16,
				},
			},
		},
		MuiButton: {
			defaultProps: {
				disableElevation: true,
			},
			styleOverrides: {
				root: {
					borderRadius: 14,
					paddingInline: 18,
				},
			},
		},
	},
})
