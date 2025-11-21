import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useTheme } from "../context/theme.context";

const Quiz = ({ mcqs: providedMcqs }) => {
    const { videoId } = useParams();
    const navigate = useNavigate();
    const { theme } = useTheme();
    const darkMode = theme === 'dark';
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [mcqs, setMcqs] = useState(providedMcqs || null);
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showResults, setShowResults] = useState(false);
    const [started, setStarted] = useState(false);
    const [autoStarted, setAutoStarted] = useState(false);

    const generateQuiz = async () => {
        if (providedMcqs) {
            setMcqs(providedMcqs);
            setStarted(true);
            return;
        }

        try {
            setLoading(true);
            setError(null);

            const token = localStorage.getItem("token");
            
            // Try mock quiz first (faster, no dependencies)
            console.log('Generating mock quiz for testing...');
            const mockResponse = await axios.post(
                `${import.meta.env.VITE_API_URL}/api/generate-mock-quiz`,
                {
                    videoId: videoId,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                    withCredentials: true,
                }
            );

            if (mockResponse.data && Array.isArray(mockResponse.data.mcqs)) {
                setMcqs(mockResponse.data.mcqs);
                setStarted(true);
                console.log('✅ Mock quiz loaded successfully');
            } else {
                throw new Error("Invalid quiz data received from server");
            }
        } catch (error) {
            console.error('Mock quiz failed, trying full process:', error);
            
            // If mock fails, try the full process
            try {
                const token = localStorage.getItem("token");
                const response = await axios.post(
                    `${import.meta.env.VITE_API_URL}/api/process-video`,
                    {
                        videoUrl: `https://www.youtube.com/watch?v=${videoId}`,
                        videoId: videoId,
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json",
                        },
                        withCredentials: true,
                    }
                );

                if (response.data && Array.isArray(response.data.mcqs)) {
                    setMcqs(response.data.mcqs);
                    setStarted(true);
                } else {
                    throw new Error("Invalid quiz data received from server");
                }
            } catch (fullError) {
                setError(fullError.response?.data?.message || fullError.message || "Failed to generate quiz");
                setStarted(false);
            }
        } finally {
            setLoading(false);
        }
    };

    const updateQuizStats = async (finalScore) => {
        try {
            const token = localStorage.getItem("token");
            const userData = JSON.parse(localStorage.getItem('userData'));
            
            if (!userData || !userData.email) {
                console.error("User data not found in localStorage");
                return;
            }

            const response = await axios.post(
                `${import.meta.env.VITE_API_URL}/api/quiz/update-stats`,
                {
                    email: userData.email,
                    score: finalScore
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/json",
                    }
                }
            );

            if (response.data.success) {
                // Update localStorage with new stats
                userData.quizzes = response.data.quizzes;
                localStorage.setItem('userData', JSON.stringify(userData));
            }
        } catch (error) {
            console.error("Error updating quiz stats:", error);
        }
    };

    // Auto-start quiz when component mounts with videoId
    React.useEffect(() => {
        if (videoId && !autoStarted && !providedMcqs && !started && !loading) {
            setAutoStarted(true);
            generateQuiz();
        }
    }, [videoId, autoStarted, providedMcqs, started, loading]);

    const handleAnswer = (selectedOption) => {
        if (!mcqs) return;

        const currentQ = mcqs[currentQuestion];
        const isCorrect = selectedOption === currentQ.answer;

        if (isCorrect) {
            setScore(score + 1);
        }

        if (currentQuestion < mcqs.length - 1) {
            setCurrentQuestion(currentQuestion + 1);
        } else {
            // Calculate final score based on correct answers
            const finalScore = score + (isCorrect ? 1 : 0);
            updateQuizStats(finalScore);
            setShowResults(true);
        }
    };

    if (!started && !loading) {
        return (
            <div className={`flex flex-col items-center justify-center min-h-[60vh] ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-8`}>
                <div className="text-center">
                    <div className="mb-6">
                        <svg className="w-20 h-20 mx-auto text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    </div>
                    <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'} mb-4`}>Ready to Test Your Knowledge?</h2>
                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-8`}>Generate a quiz based on this video content</p>
                    <button
                        onClick={generateQuiz}
                        className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
                    >
                        <div className="flex items-center gap-2">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                            Generate Quiz
                        </div>
                    </button>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className={`flex flex-col justify-center items-center min-h-[60vh] ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-8`}>
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mb-6"></div>
                <h3 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-800'} mb-2`}>Generating Quiz...</h3>
                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-center max-w-md`}>
                    Processing video content and creating personalized questions for you. This may take a moment...
                </p>
                <div className="mt-6 flex gap-2">
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className={`flex flex-col items-center justify-center min-h-[60vh] ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-lg p-8`}>
                <div className="text-center max-w-md">
                    <div className="mb-6">
                        <svg className="w-20 h-20 mx-auto text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    </div>
                    <h3 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-800'} mb-3`}>Quiz Generation Failed</h3>
                    <div className={`${darkMode ? 'bg-red-900/20 border-red-700' : 'bg-red-50 border-red-200'} border rounded-lg p-4 mb-6`}>
                        <p className={`${darkMode ? 'text-red-400' : 'text-red-700'} text-sm`}>{error}</p>
                    </div>
                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} text-sm mb-6`}>
                        This might be due to API configuration. Please check if Gemini API key is set up correctly.
                    </p>
                    <div className="flex gap-3 justify-center">
                        <button 
                            onClick={generateQuiz} 
                            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                        >
                            Try Again
                        </button>
                        <button 
                            onClick={() => navigate(-1)} 
                            className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                        >
                            Go Back
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (showResults) {
        const percentage = (score / mcqs.length) * 100;
        return (
            <div className="max-w-2xl mx-auto p-6">
                <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg p-8 text-center`}>
                    <h2 className={`text-2xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Quiz Results</h2>
                    <div className="mb-6">
                        <p className="text-4xl font-bold text-blue-600">
                            {score} / {mcqs.length}
                        </p>
                        <p className={`text-xl ${darkMode ? 'text-gray-400' : 'text-gray-600'} mt-2`}>{Math.round(percentage)}% Correct</p>
                    </div>
                    {percentage >= 80 ? (
                        <p className="text-green-600 font-semibold">Excellent! You have a strong understanding!</p>
                    ) : percentage >= 60 ? (
                        <p className="text-yellow-600 font-semibold">Good effort! Review some concepts to improve.</p>
                    ) : (
                        <p className="text-red-600 font-semibold">Keep learning! Consider reviewing the fundamentals.</p>
                    )}
                    <button onClick={() => navigate(-1)} className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
                        Back
                    </button>
                </div>
            </div>
        );
    }

    if (!mcqs || mcqs.length === 0) {
        return (
            <div className="text-center p-8">
                <p className="text-red-600 mb-4">No questions available</p>
                <button onClick={generateQuiz} className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700">
                    Try Again
                </button>
            </div>
        );
    }

    const currentQ = mcqs[currentQuestion];

    return (
        <div className="max-w-2xl mx-auto p-6">
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg p-6`}>
                <div className="mb-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Quiz</h2>
                        <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            Question {currentQuestion + 1} of {mcqs.length}
                        </p>
                    </div>
                    <div className="h-2 bg-gray-200 rounded">
                        <div
                            className="h-2 bg-blue-600 rounded transition-all duration-300"
                            style={{ width: `${((currentQuestion + 1) / mcqs.length) * 100}%` }}
                        />
                    </div>
                </div>

                <div className="mb-8">
                    <h3 className="text-lg font-semibold mb-4">{currentQ.question}</h3>
                    <div className="space-y-3">
                        {Object.entries(currentQ.options).map(([key, value]) => (
                            <button
                                key={key}
                                onClick={() => handleAnswer(key)}
                                className="w-full text-left p-4 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-300"
                            >
                                {key}. {value}
                            </button>
                        ))}
                    </div>
                    {currentQ.explanation && <p className="mt-4 text-sm text-gray-600">{currentQ.explanation}</p>}
                </div>
            </div>
        </div>
    );
};

export default Quiz;
