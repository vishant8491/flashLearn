const geminiModel = require('../config/gemini');

/**
 * Generates mock MCQs for testing when API is not configured
 */
const generateMockMCQs = (videoId) => {
    return [
        {
            question: "What is the primary purpose of JavaScript?",
            options: {
                a: "Database Management",
                b: "Web Page Interactivity",
                c: "Operating System Development",
                d: "Hardware Programming"
            },
            answer: "b",
            explanation: "JavaScript is primarily used to add interactivity and dynamic behavior to web pages."
        },
        {
            question: "Which keyword is used to declare a variable in modern JavaScript?",
            options: {
                a: "var only",
                b: "let and const",
                c: "variable",
                d: "declare"
            },
            answer: "b",
            explanation: "Modern JavaScript uses 'let' and 'const' for variable declarations, which provide better scoping."
        },
        {
            question: "What does DOM stand for in web development?",
            options: {
                a: "Data Object Model",
                b: "Document Orientation Method",
                c: "Document Object Model",
                d: "Digital Object Management"
            },
            answer: "c",
            explanation: "DOM stands for Document Object Model, which represents the structure of HTML documents."
        },
        {
            question: "Which symbol is used for single-line comments in JavaScript?",
            options: {
                a: "//",
                b: "/* */",
                c: "#",
                d: "<!--"
            },
            answer: "a",
            explanation: "Double forward slashes (//) are used for single-line comments in JavaScript."
        },
        {
            question: "What is the correct way to declare a function in JavaScript?",
            options: {
                a: "function myFunction[]",
                b: "function:myFunction()",
                c: "function myFunction()",
                d: "def myFunction()"
            },
            answer: "c",
            explanation: "Functions in JavaScript are declared using the 'function' keyword followed by the function name and parentheses."
        }
    ];
};

/**
 * Generates MCQs from the given transcript text using Google's Gemini API
 * @param {string} transcript - The transcript text to generate MCQs from
 * @returns {Promise<Array>} - Array of MCQ objects
 */
const generateMCQs = async (transcript) => {
    try {
        console.log('Generating MCQs from transcript...');
        
        // Check if Gemini API is properly configured
        if (!process.env.GEMINI_API_KEY || 
            process.env.GEMINI_API_KEY === 'AIzaSyBvQZJ5kZ3xZ5KpGqXqY3kCZ5X2Y3kCZ5X' ||
            process.env.GEMINI_API_KEY.includes('PASTE') ||
            process.env.GEMINI_API_KEY.includes('YOUR')) {
            console.log('⚠️ Gemini API key not configured. Returning mock MCQs for testing.');
            console.log('📝 To use real quiz generation:');
            console.log('   1. Get API key from: https://makersuite.google.com/app/apikey');
            console.log('   2. Add to server/.env: GEMINI_API_KEY=your_actual_key');
            return generateMockMCQs();
        }
        
        const prompt = `Generate 10 multiple choice questions based on the following transcript. Return ONLY a JSON array without any markdown formatting or additional text. Each question should be a JSON object with this exact structure:
        {
            "question": "The question text",
            "options": {
                "a": "option1",
                "b": "option2", 
                "c": "option3",
                "d": "option4"
            },
            "answer": "a",
            "explanation": "Brief explanation of why this is correct"
        }
        
        Transcript: ${transcript}`;

        const result = await geminiModel.generateContent(prompt);
        const response = await result.response;
        let mcqsText = response.text();
        
        // Clean up the response by removing any markdown formatting
        mcqsText = mcqsText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        
        try {
            // Parse the response to get MCQs
            const mcqs = JSON.parse(mcqsText);
            console.log('MCQs generated successfully via Gemini API');
            return mcqs;
        } catch (parseError) {
            console.error('Failed to parse MCQs response:', mcqsText);
            throw new Error('Failed to parse MCQs response: ' + parseError.message);
        }
    } catch (error) {
        console.error('Error generating MCQs:', error);
        console.log('Falling back to mock MCQs due to error');
        return generateMockMCQs();
    }
};

module.exports = { generateMCQs };

