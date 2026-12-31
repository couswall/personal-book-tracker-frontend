import {DefaultTheme} from 'styled-components';

export const lightTheme: DefaultTheme = {
    mode: 'light',
    colors: {
        primaryColor: '#EC7F13',
        primaryHover: '#D47211',
        primaryLight: '#FDF2E7',
        secondaryColor: '#DA498D',
        tertiaryColor: '#FAC67A',

        background: '#F8F7F6',
        backgroundSecondary: '#FFFFFF',
        backgroundTertiary: '#ffffff9d',
        borderColor: '#E6E0DB',

        text: {
            theme: '#181411',
            light: '#897561',
            accent: '#EC7F13',
        },

        lightColor: '#FFFFFF',
        darkGrey: '#333333',
        disabledButton: '#FFA45B',
        searchBarContainer: '#7C444F',

        danger: '#DC2626',
        dangerHover: '#B91C1C',
        success: '#16A34A',
        successHover: '#15803D',

        input: {
            inputBackground: '#F0EDEA',
            labelColor: '#333333',
            errorMsgText: '#FA4032',
        },

        containerHover: {
            primary: '#ff6b6b33',
            muted: '#E6E0DB',
        },
    },
    fonts: {
        lexend: 'Lexend',
    },
    typography: {
        sizes: {
            xs: {fontSize: '0.75rem', lineHeight: '1rem'},
            sm: {fontSize: '0.875rem', lineHeight: '1.25rem'},
            md: {fontSize: '1rem', lineHeight: '1.5rem'},
            lg: {fontSize: '1.125rem', lineHeight: '1.75rem'},
            xl: {fontSize: '1.25rem', lineHeight: '1.75rem'},
            '2xl': {fontSize: '1.5rem', lineHeight: '2rem'},
            '3xl': {fontSize: '1.875rem', lineHeight: '2.25rem'},
            '4xl': {fontSize: '2.25rem', lineHeight: '2.5rem'},
        },
        weights: {
            normal: '400',
            medium: '500',
            semibold: '600',
            bold: '700',
        },
    },
    widths: {
        sectionMaxWidths: {
            sm: '640px',
            md: '768px',
            lg: '1024px',
            xl: '1280px',
            xxl: '1400px',
            full: '100%',
        },
    },
    paddings: {
        sectionContainer: '0 40px',
    },
    margins: {
        sectionContainer: '0 auto',
    },
    breakpoints: {
        xxl: '1400px',
        xl: '1200px',
        lg: '992px',
        md: '768px',
        sm: '576px',
        xs: '375px',
    },
};

export const darkTheme: DefaultTheme = {
    mode: 'dark',
    colors: {
        primaryColor: '#FF6B6B',
        primaryHover: '#FFD1AA',
        primaryLight: '#FFD1AA',
        secondaryColor: '#FFD1AA',
        tertiaryColor: '#A64D79',

        background: '#0F1B2A',
        backgroundSecondary: '#1A2C40',
        backgroundTertiary: '#142336',
        borderColor: '#2A3F55',

        text: {
            theme: '#FFFFFF',
            light: '#94A3B8',
            accent: '#FF6B6B',
        },

        lightColor: '#FFFFFF',
        darkGrey: '#94A3B8',
        disabledButton: '#005650',
        searchBarContainer: '#1A2C40',

        danger: '#F87171',
        dangerHover: '#FCA5A5',
        success: '#4ADE80',
        successHover: '#86EFAC',

        input: {
            inputBackground: '#1A2C40',
            labelColor: '#94A3B8',
            bg: '#FFFFFF',
            errorMsgText: '#F86868',
        },

        containerHover: {
            primary: '#ff6b6b33',
            muted: '#2A3F55',
        },
    },
    fonts: {
        lexend: 'Lexend',
    },
    typography: {
        sizes: {
            xs: {fontSize: '0.75rem', lineHeight: '1rem'},
            sm: {fontSize: '0.875rem', lineHeight: '1.25rem'},
            md: {fontSize: '1rem', lineHeight: '1.5rem'},
            lg: {fontSize: '1.125rem', lineHeight: '1.75rem'},
            xl: {fontSize: '1.25rem', lineHeight: '1.75rem'},
            '2xl': {fontSize: '1.5rem', lineHeight: '2rem'},
            '3xl': {fontSize: '1.875rem', lineHeight: '2.25rem'},
            '4xl': {fontSize: '2.25rem', lineHeight: '2.5rem'},
        },
        weights: {
            normal: '400',
            medium: '500',
            semibold: '600',
            bold: '700',
        },
    },
    widths: {
        sectionMaxWidths: {
            sm: '640px',
            md: '768px',
            lg: '1024px',
            xl: '1280px',
            xxl: '1400px',
            full: '100%',
        },
    },
    paddings: {
        sectionContainer: '0 40px',
    },
    margins: {
        sectionContainer: '0 auto',
    },
    breakpoints: {
        xxl: '1400px',
        xl: '1200px',
        lg: '992px',
        md: '768px',
        sm: '576px',
        xs: '375px',
    },
};
