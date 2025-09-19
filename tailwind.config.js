import defaultTheme from "tailwindcss/defaultTheme";

/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
  	extend: {
  		fontFamily: {
  			fira: [
  				'Fira Sans',
                    ...defaultTheme.fontFamily.sans
                ],
  			spirits: [
  				'var(--font-spirits-soft)',
                    ...defaultTheme.fontFamily.sans
                ],
  			inter: [
  				'var(--font-inter)',
                    ...defaultTheme.fontFamily.sans
                ]
  		},
  		colors: {
  			'neutral-gray': {
  				'50': '#FAFAFA',
  				'100': '#F5F5F5',
  				'200': '#E5E5E5',
  				'300': '#D4D4D4',
  				'400': '#A3A3A3',
  				'500': '#737373',
  				'600': '#525252',
  				'700': '#404040',
  				'800': '#262626',
  				'900': '#171717',
  				'950': '#0A0A0A',
  				white: '#FFFFFF',
  				black: '#0A0A0A'
  			},
  			purple: {
  				'50': '#F6F6FC',
  				'100': '#EFEFF8',
  				'200': '#E2E1F3',
  				'300': '#CBC8EA',
  				'400': '#B0A9DC',
  				'500': '#8A7CC9',
  				'600': '#7F6ABD',
  				'700': '#6D57AA',
  				'800': '#5B498E',
  				'900': '#4C3D75',
  				'950': '#30274E'
  			},
  			green: {
  				'50': '#F5F8F6',
  				'100': '#DDEAE3',
  				'200': '#BAD5C7',
  				'300': '#90B8A4',
  				'400': '#699882',
  				'500': '#4F7D68',
  				'600': '#3E6353',
  				'700': '#345145',
  				'800': '#2D423A',
  				'900': '#283932',
  				'950': '#13201B'
  			},
  			brown: {
  				'50': '#FDF8EF',
  				'100': '#FAEDDA',
  				'200': '#F2D3A8',
  				'300': '#ECBF85',
  				'400': '#E49B53',
  				'500': '#DD8032',
  				'600': '#CF6827',
  				'700': '#AC5022',
  				'800': '#8A4122',
  				'900': '#6F371F',
  				'950': '#3C1A0E'
  			},
  			blue: {
  				'50': '#F4F7FB',
  				'100': '#E8EEF6',
  				'200': '#CBDDEC',
  				'300': '#9EBDDB',
  				'400': '#6A9AC6',
  				'500': '#4E85B8',
  				'600': '#356494',
  				'700': '#2C5078',
  				'800': '#284564',
  				'900': '#253B55',
  				'950': '#192738'
  			},
  			ochre: {
  				'50': '#FCFAF0',
  				'100': '#F8F2DC',
  				'200': '#EFE1B9',
  				'300': '#E8D299',
  				'400': '#DAAF5D',
  				'500': '#D1993E',
  				'600': '#C38233',
  				'700': '#A2672C',
  				'800': '#82532A',
  				'900': '#694425',
  				'950': '#392211'
  			},
  			'inverse-brown': {
  				'50': '#F8F7F4',
  				'100': '#EFEDE5',
  				'200': '#DED9CA',
  				'300': '#BF B59A',
  				'400': '#B2A385',
  				'500': '#A28F6D',
  				'600': '#957E61',
  				'700': '#7C6752',
  				'800': '#665546',
  				'900': '#53463B',
  				'950': '#2C241E'
  			},
  			yellow: {
  				'50': '#FFF9EB',
  				'100': '#FEFEC7',
  				'200': '#FDDDA8',
  				'300': '#FCCB4D',
  				'400': '#FBBF24',
  				'500': '#F5B40B',
  				'600': '#D99E06',
  				'700': '#B48409',
  				'800': '#926D0E',
  				'900': '#78580F',
  				'950': '#453303'
  			},
  			success: {
  				'50': '#F0FDF5',
  				'100': '#DCFCE8',
  				'200': '#BBF7D1',
  				'300': '#86EFAC',
  				'400': '#4ADE80',
  				'500': '#22C55D',
  				'600': '#16A349',
  				'700': '#15803C',
  				'800': '#166533',
  				'900': '#14532B',
  				'950': '#052E14'
  			},
  			error: {
  				'50': '#FEF2F2',
  				'100': '#FEE2E2',
  				'200': '#FECACA',
  				'300': '#FCA5A5',
  				'400': '#F87171',
  				'500': '#EF4444',
  				'600': '#DC2626',
  				'700': '#B91C1C',
  				'800': '#991B1B',
  				'900': '#7F1D1D',
  				'950': '#450A0A'
  			},
  			'blue-brand': {
  				'50': '#EFF6FF',
  				'100': '#DBEBFE',
  				'200': '#BFDBFE',
  				'300': '#93C2FD',
  				'400': '#60A5FA',
  				'500': '#3B8FF6',
  				'600': '#257EEB',
  				'700': '#1D71D8',
  				'800': '#1E5FAF',
  				'900': '#1E4E8A',
  				'950': '#173254'
  			},
  			orange: {
  				'50': '#FFF5ED',
  				'100': '#FFF8D5',
  				'200': '#FED0AA',
  				'300': '#FDB274',
  				'400': '#FB923C',
  				'500': '#F97C16',
  				'600': '#EA700C',
  				'700': '#C25E0C',
  				'800': '#9A4F12'
  			},
  			'warning-yellow': {
  				'100': '#FEEFC7',
  				'600': '#D99E06'
  			},
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
};
