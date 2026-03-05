// Utility functions for calculator logic
export const formatNumber = (num) => {
    if (num === undefined || num === null) return '0';
    
    // Handle scientific notation
    if (Math.abs(num) > 1e10 || (Math.abs(num) < 1e-10 && num !== 0)) {
        return num.toExponential(6);
    }
    
    // Format with commas and limit decimal places
    const parts = num.toString().split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    
    if (parts[1]) {
        parts[1] = parts[1].substring(0, 10); // Limit decimal places
    }
    
    return parts.join('.');
};

export const validateExpression = (expr) => {
    // Check for balanced parentheses
    let balance = 0;
    for (let char of expr) {
        if (char === '(') balance++;
        if (char === ')') balance--;
        if (balance < 0) return false;
    }
    return balance === 0;
};

export const getOperatorPrecedence = (op) => {
    const precedence = {
        '+': 1,
        '-': 1,
        '*': 2,
        '/': 2,
        '^': 3
    };
    return precedence[op] || 0;
};