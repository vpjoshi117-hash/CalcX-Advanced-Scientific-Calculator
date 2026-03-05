const express = require('express');
const cors = require('cors');
const math = require('mathjs');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Calculation endpoint
app.post('/api/calculate', (req, res) => {
    try {
        const { expression, angleMode = 'rad' } = req.body;
        
        console.log('Received expression:', expression);
        console.log('Angle mode:', angleMode);
        
        // Create a math.js instance with proper configuration
        const mathInstance = math.create(math.all, {
            epsilon: 1e-12,
            matrix: 'Array',
            number: 'number',
            precision: 64,
            predictable: false,
            randomSeed: null
        });

        // Set up scope with constants
        const scope = {
            pi: Math.PI,
            e: Math.E,
            sin: angleMode === 'deg' 
                ? (x) => math.sin(x * Math.PI / 180) 
                : (x) => math.sin(x),
            cos: angleMode === 'deg' 
                ? (x) => math.cos(x * Math.PI / 180) 
                : (x) => math.cos(x),
            tan: angleMode === 'deg' 
                ? (x) => math.tan(x * Math.PI / 180) 
                : (x) => math.tan(x),
            log: (x) => math.log10(x),
            ln: (x) => math.log(x),
            sqrt: (x) => math.sqrt(x),
            abs: (x) => math.abs(x),
            factorial: (x) => math.factorial(x),
            mod: (x, y) => x % y
        };

        // Evaluate the expression
        let result;
        
        // Handle special functions
        if (expression.includes('log(')) {
            // For log base 10
            const match = expression.match(/log\(([^)]+)\)/);
            if (match) {
                const value = math.evaluate(match[1], scope);
                result = Math.log10(value);
            } else {
                result = math.evaluate(expression, scope);
            }
        } else if (expression.includes('ln(')) {
            // For natural log
            const match = expression.match(/ln\(([^)]+)\)/);
            if (match) {
                const value = math.evaluate(match[1], scope);
                result = Math.log(value);
            } else {
                result = math.evaluate(expression, scope);
            }
        } else if (expression.includes('!')) {
            // For factorial
            const match = expression.match(/(\d+)!/);
            if (match) {
                const num = parseInt(match[1]);
                result = factorial(num);
            } else {
                result = math.evaluate(expression, scope);
            }
        } else {
            // Regular evaluation
            result = math.evaluate(expression, scope);
        }
        
        // Format the result
        let formattedResult;
        if (typeof result === 'number') {
            // Check if result is very small or very large
            if (Math.abs(result) < 1e-10 && result !== 0) {
                formattedResult = result.toExponential(10);
            } else if (Math.abs(result) > 1e10) {
                formattedResult = result.toExponential(10);
            } else {
                // Round to 10 decimal places to avoid floating point issues
                formattedResult = Math.round(result * 1e10) / 1e10;
                // Convert to string and remove trailing zeros
                formattedResult = formattedResult.toString();
            }
        } else {
            formattedResult = result.toString();
        }
        
        console.log('Result:', formattedResult);
        
        res.json({ 
            success: true, 
            result: formattedResult,
            expression 
        });
        
    } catch (error) {
        console.error('Calculation error:', error.message);
        res.status(400).json({ 
            success: false, 
            error: error.message 
        });
    }
});

// Factorial function
function factorial(n) {
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

app.listen(PORT, () => {
    console.log(`✅ Server running on port ${PORT}`);
    console.log(`📝 Test: http://localhost:${PORT}/api/calculate`);
});