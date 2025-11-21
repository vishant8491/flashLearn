const path = require('path');
const downloadAudio = require('../utils/downloadAudio');
const transcribeAudio = require('../utils/transcribe');
const { uploadAudio } = require('../utils/cloudinary');
const { generateMCQs } = require('../utils/quizGeneration');
const fs = require('fs');

// Generate mock quiz for testing without FFmpeg/API dependencies
async function generateMockQuiz(req, res) {
    try {
        const { videoId } = req.body;
        
        console.log(`📝 Generating mock quiz for video: ${videoId}`);
        console.log('⚠️  Using mock quiz data. For real quizzes, you need:');
        console.log('   - FFmpeg installed');
        console.log('   - AssemblyAI API key for transcription');
        console.log('   - Gemini API key for quiz generation');
        
        // Video ID to topic mapping for better mock quizzes
        const topicMapping = {
            'W6NZfCO5SIk': 'JavaScript',
            '_uQrJ0TkZlc': 'Python',
            'G3e-cpL7ofc': 'HTML & CSS',
            'bMknfKXIFA8': 'React',
            'Oe421EPjeBE': 'Node.js',
            'eIrMbAQSU34': 'Java',
            'HXV3zeQKqGY': 'SQL',
            'RGOj5yH7evk': 'Git & GitHub'
        };
        
        const topic = topicMapping[videoId] || 'Programming';
        
        const mockMCQs = [
            {
                question: `What is ${topic} primarily used for?`,
                options: {
                    a: "Database Management",
                    b: "Software Development and Programming",
                    c: "Hardware Design",
                    d: "Network Configuration"
                },
                answer: "b",
                explanation: `${topic} is a powerful tool/language used in software development and programming.`
            },
            {
                question: `Which of the following is a key feature of ${topic}?`,
                options: {
                    a: "Easy to learn and use",
                    b: "Widely used in industry",
                    c: "Strong community support",
                    d: "All of the above"
                },
                answer: "d",
                explanation: `${topic} is known for being accessible, widely adopted, and having excellent community support.`
            },
            {
                question: `What is the best way to learn ${topic}?`,
                options: {
                    a: "Practice with real projects",
                    b: "Watch tutorial videos",
                    c: "Read documentation",
                    d: "All of the above"
                },
                answer: "d",
                explanation: "The best approach combines hands-on practice, video tutorials, and reading documentation."
            },
            {
                question: `How important is ${topic} in modern development?`,
                options: {
                    a: "Not very important",
                    b: "Somewhat important",
                    c: "Very important",
                    d: "Essential skill"
                },
                answer: "d",
                explanation: `${topic} is considered an essential skill in today's software development landscape.`
            },
            {
                question: `What resources are best for mastering ${topic}?`,
                options: {
                    a: "Online courses and tutorials",
                    b: "Official documentation",
                    c: "Community forums and Stack Overflow",
                    d: "All of the above"
                },
                answer: "d",
                explanation: "A combination of various learning resources provides the most comprehensive learning experience."
            }
        ];
        
        res.json({ 
            success: true,
            mcqs: mockMCQs,
            isMockData: true,
            message: `Mock quiz generated for ${topic}. Set up APIs for real quiz generation.`
        });
        
    } catch (error) {
        console.error('Error generating mock quiz:', error);
        res.status(500).json({ 
            success: false,
            error: error.message || 'Failed to generate quiz'
        });
    }
}

async function downloadAndProcess(req, res) {
    let audioPath = null;
    try {
        const { videoUrl } = req.body;
        if (!videoUrl) {
            return res.status(400).json({ 
                success: false,
                error: "Video URL is required" 
            });
        }

        // Create output directory for audio files
        const outputPath = path.join(__dirname, '../temp/audio');
        
        // Download audio
        console.log('Processing video URL...');
        audioPath = await downloadAudio(videoUrl, outputPath);
        
        // Check if file exists and has size
        if (!fs.existsSync(audioPath) || fs.statSync(audioPath).size === 0) {
            throw new Error('Audio file not downloaded correctly');
        }

        // Upload to Cloudinary
        console.log('Uploading to Cloudinary...');
        const cloudinaryUrl = await uploadAudio(audioPath);

        // Delete local audio file after upload
        fs.unlinkSync(audioPath);
        console.log('Local audio file deleted');

        // Transcribe audio using Cloudinary URL
        console.log('Transcribing audio...');
        const transcript = await transcribeAudio(cloudinaryUrl);

        // Generate MCQs from transcript
        console.log('Generating MCQs...');
        console.log(transcript)
        const mcqs = await generateMCQs(transcript);

        res.json({ 
            success: true,
            audioUrl: cloudinaryUrl,
            transcript,
            mcqs,
            message: 'Audio processed and MCQs generated successfully'
        });
    } catch (error) {
        console.error('Error processing video:', error);

        // Clean up audio file if it exists and there was an error
        if (audioPath && fs.existsSync(audioPath)) {
            try {
                fs.unlinkSync(audioPath);
            } catch (cleanupError) {
                console.error('Error cleaning up audio file after error:', cleanupError);
            }
        }

        // Send appropriate error response
        const errorMessage = error.message || 'An unknown error occurred';
        const statusCode = error.code === 'ENOENT' ? 404 
            : error.code === 'ETIMEDOUT' ? 504
            : error.message.includes('timed out') ? 504
            : 500;

        res.status(statusCode).json({ 
            success: false,
            error: errorMessage
        });
    }
}

module.exports = { downloadAndProcess, generateMockQuiz };
