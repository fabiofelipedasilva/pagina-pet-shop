tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                sans: ['Poppins', 'sans-serif'],
                display: ['Nunito', 'sans-serif'],
            },
            colors: {
                sand: {
                    50: '#FDFBF7',
                    100: '#F8F2E9',
                    200: '#EFE3D3',
                    300: '#E2CEB4',
                    400: '#D1B38E',
                },
                caramel: {
                    400: '#C49A6C',
                    500: '#B08252',
                    600: '#94683E',
                    700: '#785130',
                },
                espresso: {
                    800: '#4A3222',
                    900: '#2E1E14',
                },
                whatsapp: {
                    500: '#25D366',
                    600: '#1EBE5D',
                }
            },
            backgroundImage: {
                'warm-gradient': 'linear-gradient(135deg, #FDFBF7 0%, #F5EBE0 50%, #E6D5C3 100%)',
                'caramel-gradient': 'linear-gradient(135deg, #C49A6C 0%, #94683E 100%)',
                'soft-brown-gradient': 'linear-gradient(180deg, #F8F2E9 0%, #EADBC8 100%)',
            }
        }
    }
}
