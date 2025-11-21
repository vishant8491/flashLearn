import React, { useState, useEffect } from "react";
import { FiSearch } from "react-icons/fi";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../context/theme.context";

const PlaylistCard = ({ playlist, onStartLearning }) => {
    const { theme } = useTheme();
    const darkMode = theme === 'dark';
    return (
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-md overflow-hidden transform hover:scale-[1.02] transition-all duration-300`}>
            <div className={`h-48 ${darkMode ? 'bg-gray-700' : 'bg-[#F8F9FA]'} relative overflow-hidden`}>
                {playlist.thumbnail ? (
                    <img
                        src={playlist.thumbnail}
                        alt={playlist.title}
                        className="w-full h-full object-cover hover:brightness-95 transition-all"
                    />
                ) : (
                    <div className="flex items-center justify-center h-full bg-gradient-to-r from-[#4285F4]/10 to-[#34A853]/10">
                        <FiSearch className="text-[#4285F4] text-4xl" />
                    </div>
                )}
            </div>

            <div className="p-5">
                <h3 className={`font-bold ${darkMode ? 'text-white' : 'text-gray-800'} mb-2 line-clamp-2 text-lg`}>{playlist.title}</h3>
                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-4 line-clamp-2 text-sm`}>{playlist.description}</p>
                <div className="flex items-center justify-between">
                    <span className="text-sm text-[#4285F4] font-medium">{playlist.channelTitle}</span>
                    <button
                        onClick={() => onStartLearning(playlist.id)}
                        className="px-5 py-2 bg-[#4285F4] text-white rounded-full hover:bg-[#3367D6] transition-all duration-300 text-sm font-medium"
                    >
                        Start Learning
                    </button>
                </div>
            </div>
        </div>
    );
};

const Playlists = () => {
    const navigate = useNavigate();
    const { theme } = useTheme();
    const darkMode = theme === 'dark';
    const [searchQuery, setSearchQuery] = useState("");
    const [playlists, setPlaylists] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [hasSearched, setHasSearched] = useState(false);

    const searchPlaylists = async (query) => {
        setHasSearched(true);
        try {
            setLoading(true);
            setError(null);

            console.log('Searching for:', query);
            const response = await axios.get(`${import.meta.env.VITE_API_URL}/api/search`, {
                params: { query },
                withCredentials: true,
            });

            console.log('Response:', response.data);

            if (response.data.success && response.data.playlists) {
                const transformedPlaylists = response.data.playlists.map((item) => ({
                    id: item.id.playlistId,
                    title: item.snippet.title,
                    description: item.snippet.description,
                    thumbnail: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.default?.url,
                    channelTitle: item.snippet.channelTitle,
                }));

                setPlaylists(transformedPlaylists);
            } else if (response.data.playlists) {
                // Backward compatibility
                const transformedPlaylists = response.data.playlists.map((item) => ({
                    id: item.id.playlistId,
                    title: item.snippet.title,
                    description: item.snippet.description,
                    thumbnail: item.snippet.thumbnails?.high?.url || item.snippet.thumbnails?.default?.url,
                    channelTitle: item.snippet.channelTitle,
                }));

                setPlaylists(transformedPlaylists);
            } else {
                throw new Error(response.data.error || "Failed to fetch playlists");
            }
        } catch (error) {
            console.error("Error searching playlists:", error);
            const errorMessage = error.response?.data?.error || 
                               error.message || 
                               "Failed to search playlists. Please check if the YouTube API key is configured.";
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            searchPlaylists(searchQuery);
        }
    };

    const handleStartLearning = (playlistId) => {
        navigate(`/playlist/${playlistId}`);
    };

    return (
        <div className={`p-6 min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-white'} transition-colors duration-300`}>
            <div className="max-w-6xl mx-auto">
                <div className="mb-8 text-center">
                    <h1 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'} mb-3`}>Discover Learning Playlists</h1>
                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} mb-6 max-w-2xl mx-auto`}>
                        Search through curated educational playlists to enhance your learning journey
                    </p>
                    <form onSubmit={handleSearch} className="flex gap-3 max-w-2xl mx-auto">
                        <div className="flex-1 relative">
                            <input
                                type="text"
                                placeholder="Search for programming, science, math playlists..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className={`w-full px-5 py-3 pr-12 rounded-full border ${darkMode ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400' : 'bg-white border-gray-200 text-gray-800'} focus:outline-none focus:border-[#4285F4] focus:ring-2 focus:ring-[#4285F4]/20`}
                            />
                            <FiSearch className={`absolute right-4 top-1/2 -translate-y-1/2 ${darkMode ? 'text-gray-500' : 'text-gray-400'} text-xl`} />
                        </div>
                        <button
                            type="submit"
                            className="px-8 py-3 bg-[#4285F4] text-white rounded-full hover:bg-[#3367D6] transition-all duration-300 font-medium"
                        >
                            Search
                        </button>
                    </form>
                </div>

                {loading && (
                    <div className="flex flex-col items-center justify-center min-h-[400px]">
                        <div className="animate-spin rounded-full h-12 w-12 border-4 border-[#4285F4] border-t-transparent"></div>
                        <p className="text-gray-600 mt-4">Searching for playlists...</p>
                    </div>
                )}

                {error && (
                    <div className={`text-center py-8 ${darkMode ? 'bg-red-900/20' : 'bg-red-50'} rounded-xl`}>
                        <div className={`${darkMode ? 'text-red-400' : 'text-red-600'} max-w-2xl mx-auto`}>
                            <h3 className="text-xl font-bold mb-3">Oops! Something went wrong</h3>
                            <p className="mb-4">{error}</p>
                            {error.includes('API') && (
                                <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-4 text-left text-sm`}>
                                    <p className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'} mb-2`}>Quick Fix:</p>
                                    <ol className={`list-decimal list-inside space-y-1 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                                        <li>Go to <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Google Cloud Console</a></li>
                                        <li>Create a project and enable YouTube Data API v3</li>
                                        <li>Create an API key in Credentials</li>
                                        <li>Add it to server/.env file as YOUTUBE_API_KEY</li>
                                        <li>Restart the server</li>
                                    </ol>
                                    <p className={`mt-3 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>See <code className={`${darkMode ? 'bg-gray-700' : 'bg-gray-100'} px-2 py-1 rounded`}>API_SETUP_INSTRUCTIONS.md</code> for detailed steps.</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {!loading && !error && !hasSearched && (
                    <div className="text-center py-12">
                        <div className="w-20 h-20 bg-[#4285F4]/10 rounded-full flex items-center justify-center mx-auto mb-6">
                            <FiSearch className="text-[#4285F4] text-3xl" />
                        </div>
                        <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'} mb-3`}>Ready to Start Learning?</h3>
                        <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} max-w-md mx-auto`}>
                            Search for topics like "JavaScript tutorials", "Python programming", or any subject you're interested in
                            learning
                        </p>
                    </div>
                )}

                {!loading && !error && hasSearched && (
                    <>
                        {playlists.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {playlists.map((playlist) => (
                                    <PlaylistCard key={playlist.id} playlist={playlist} onStartLearning={handleStartLearning} />
                                ))}
                            </div>
                        ) : (
                            <div className={`text-center py-12 ${darkMode ? 'bg-gray-800' : 'bg-gray-50'} rounded-xl`}>
                                <div className={`w-20 h-20 ${darkMode ? 'bg-gray-700' : 'bg-gray-100'} rounded-full flex items-center justify-center mx-auto mb-4`}>
                                    <FiSearch className={`${darkMode ? 'text-gray-500' : 'text-gray-400'} text-3xl`} />
                                </div>
                                <h3 className={`text-xl font-medium ${darkMode ? 'text-white' : 'text-gray-800'} mb-2`}>No playlists found</h3>
                                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>Try searching with different keywords or topics</p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default Playlists;
