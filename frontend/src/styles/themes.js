export const themes = {
    dark: {
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
        text: '#ffffff',
        primary: '#ff4d6d',
        secondary: '#c1121f',
        glass: 'rgba(255, 255, 255, 0.1)',
        border: 'rgba(255, 255, 255, 0.2)',
        buttonBg: 'rgba(255, 255, 255, 0.1)',
        buttonHover: '#ff4d6d'
    },
    light: {
        background: 'linear-gradient(135deg, #f5f5f5 0%, #ffffff 100%)',
        text: '#333333',
        primary: '#ff4d6d',
        secondary: '#c1121f',
        glass: 'rgba(255, 255, 255, 0.7)',
        border: 'rgba(0, 0, 0, 0.1)',
        buttonBg: 'rgba(0, 0, 0, 0.05)',
        buttonHover: '#ff4d6d'
    }
};

export const animations = {
    pageTransition: {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -20 },
        transition: { duration: 0.3 }
    },
    buttonHover: {
        scale: 1.05,
        boxShadow: '0 0 10px rgba(255, 77, 109, 0.5)',
        transition: { duration: 0.2 }
    },
    buttonTap: {
        scale: 0.95
    }
};