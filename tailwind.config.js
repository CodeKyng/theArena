/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
  	extend: {
  		colors: {
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			primary: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))',
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))',
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))',
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))',
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))',
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))',
  			},
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))',
  			},

  			arena: {
  				'50': '#f0f4ff',
  				'100': '#e0eaff',
  				'200': '#c7d7fe',
  				'300': '#a5bafd',
  				'400': '#5b9dff',
  				'500': '#1e5cb5',
  				'600': '#174b99',
  				'700': '#1e5cb5',
  				'800': '#3730a3',
  				'900': '#312e81',
  				'950': '#1e1b4b'
  			},
  			cyber: {
  				'50': '#ecfeff',
  				'100': '#cffafe',
  				'200': '#a5f3fc',
  				'300': '#67e8f9',
  				'400': '#22d3ee',
  				'500': '#06b6d4',
  				'600': '#0891b2',
  				'700': '#0e7490',
  				'800': '#155e75',
  				'900': '#164e63'
  			},
  			neon: {
  				purple: '#2a6fd1',
  				blue: '#3b82f6',
  				cyan: '#06b6d4',
  				green: '#1e5cb5',
  				pink: '#5b9dff',
  				orange: '#1e5cb5'
  			},
  			surface: {
  				'1': '#0f0f1a',
  				'2': '#141428',
  				'3': '#1a1a35',
  				'4': '#1f1f42',
  				DEFAULT: '#0a0a0f'
  			}
  		},
  		fontFamily: {
  			sans: [
  				'Inter',
  				'system-ui',
  				'sans-serif'
  			],
  			mono: [
  				'JetBrains Mono',
  				'monospace'
  			],
  			display: [
  				'Outfit',
  				'Inter',
  				'system-ui',
  				'sans-serif'
  			]
  		},
  		backgroundImage: {
  			'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
  			'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
  			'arena-gradient': 'linear-gradient(135deg, #1e5cb5 0%, #8b5cf6 50%, #06b6d4 100%)',
  			'dark-gradient': 'linear-gradient(180deg, #0a0a0f 0%, #0f0f1a 100%)',
  			'card-gradient': 'linear-gradient(135deg, rgba(99,102,241,0.1) 0%, rgba(139,92,246,0.05) 100%)',
  			'hero-gradient': 'radial-gradient(ellipse 80% 80% at 50% -20%, rgba(99,102,241,0.3), transparent)'
  		},
  		boxShadow: {
  			'neon-purple': '0 0 20px rgba(139, 92, 246, 0.4)',
  			'neon-blue': '0 0 20px rgba(59, 130, 246, 0.4)',
  			'neon-cyan': '0 0 20px rgba(6, 182, 212, 0.4)',
  			'neon-sm': '0 0 10px rgba(99, 102, 241, 0.3)',
  			glass: '0 8px 32px rgba(0, 0, 0, 0.37)',
  			card: '0 4px 24px rgba(0, 0, 0, 0.4)'
  		},
  		animation: {
  			marquee: 'marquee var(--duration, 40s) linear infinite',
  			'marquee-vertical': 'marquee-vertical var(--duration, 40s) linear infinite',
  			shine: 'shine var(--duration, 14s) linear infinite',
  			orbit: 'orbit calc(var(--duration, 20) * 1s) linear infinite',

  			float: 'float 6s ease-in-out infinite',
  			'float-slow': 'float 10s ease-in-out infinite',
  			'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
  			'gradient-shift': 'gradientShift 8s ease infinite',
  			'spin-slow': 'spin 20s linear infinite',
  			'slide-up': 'slideUp 0.5s ease-out',
  			'fade-in': 'fadeIn 0.3s ease-out',
  			shimmer: 'shimmer 2s linear infinite',
  			'border-spin': 'borderSpin 4s linear infinite',
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out'
  		},
  		keyframes: {
  			marquee: {
  				from: { transform: 'translateX(0)' },
  				to: { transform: 'translateX(calc(-100% - var(--gap, 1rem)))' },
  			},
  			'marquee-vertical': {
  				from: { transform: 'translateY(0)' },
  				to: { transform: 'translateY(calc(-100% - var(--gap, 1rem)))' },
  			},
  			shine: {
  				'0%': { backgroundPosition: '0% 0%' },
  				'50%': { backgroundPosition: '100% 100%' },
  				'100%': { backgroundPosition: '0% 0%' },
  			},
  			orbit: {
  				'0%': {
  					transform:
  						'rotate(calc(var(--angle) * 1deg)) translateY(calc(var(--radius) * 1px)) rotate(calc(var(--angle) * -1deg))',
  				},
  				'100%': {
  					transform:
  						'rotate(calc(var(--angle) * 1deg + 360deg)) translateY(calc(var(--radius) * 1px)) rotate(calc((var(--angle) * -1deg) - 360deg))',
  				},
  			},

  			float: {
  				'0%, 100%': {
  					transform: 'translateY(0px)'
  				},
  				'50%': {
  					transform: 'translateY(-20px)'
  				}
  			},
  			pulseGlow: {
  				'0%, 100%': {
  					boxShadow: '0 0 20px rgba(99,102,241,0.4)'
  				},
  				'50%': {
  					boxShadow: '0 0 40px rgba(99,102,241,0.8)'
  				}
  			},
  			gradientShift: {
  				'0%': {
  					backgroundPosition: '0% 50%'
  				},
  				'50%': {
  					backgroundPosition: '100% 50%'
  				},
  				'100%': {
  					backgroundPosition: '0% 50%'
  				}
  			},
  			slideUp: {
  				from: {
  					opacity: '0',
  					transform: 'translateY(20px)'
  				},
  				to: {
  					opacity: '1',
  					transform: 'translateY(0)'
  				}
  			},
  			fadeIn: {
  				from: {
  					opacity: '0'
  				},
  				to: {
  					opacity: '1'
  				}
  			},
  			shimmer: {
  				'0%': {
  					backgroundPosition: '-200% 0'
  				},
  				'100%': {
  					backgroundPosition: '200% 0'
  				}
  			},
  			borderSpin: {
  				'0%': {
  					'--border-angle': '0deg'
  				},
  				'100%': {
  					'--border-angle': '360deg'
  				}
  			},
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			}
  		},
  		backdropBlur: {
  			xs: '2px'
  		},
  		borderRadius: {
  			'4xl': '2rem'
  		}
  	}
  },
  plugins: [],
}
