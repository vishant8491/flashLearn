import React, { useContext, useEffect, useState } from 'react';
import { UserDataContext } from '../context/users.context';
import axios from 'axios';
import { useTheme } from '../context/theme.context';

const Profile = () => {
  const [user, setUser] = useContext(UserDataContext);
  const { theme, toggleTheme } = useTheme();
  const darkMode = theme === 'dark';
  const [userData, setUserData] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState({
    firstname: '',
    lastname: '',
    email: ''
  });

  useEffect(() => {
    const storedUserData = localStorage.getItem('userData');
    console.log('Profile - Stored userData:', storedUserData);
    if (storedUserData) {
      try {
        const data = JSON.parse(storedUserData);
        console.log('Profile - Parsed userData:', data);
        setUserData(data);
        setEditForm({
          firstname: data.fullname?.firstname || '',
          lastname: data.fullname?.lastname || '',
          email: data.email || ''
        });
      } catch (error) {
        console.error('Error parsing userData:', error);
        // Set default user data if parsing fails
        setUserData({
          fullname: { firstname: 'User', lastname: '' },
          email: 'user@example.com',
          tokens: 0
        });
      }
    } else {
      console.log('No userData in localStorage, using defaults');
      // Set default user data if none exists
      setUserData({
        fullname: { firstname: 'User', lastname: '' },
        email: 'user@example.com',
        tokens: 0
      });
    }
  }, []);
  
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const response = await axios.put(
        `${import.meta.env.VITE_API_URL}/users/profile`,
        {
          fullname: {
            firstname: editForm.firstname,
            lastname: editForm.lastname
          },
          email: editForm.email
        },
        {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true
        }
      );
      
      if (response.data) {
        const updatedData = {
          ...userData,
          fullname: {
            firstname: editForm.firstname,
            lastname: editForm.lastname
          },
          email: editForm.email
        };
        setUserData(updatedData);
        localStorage.setItem('userData', JSON.stringify(updatedData));
        setShowEditModal(false);
        alert('Profile updated successfully!');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile. Please try again.');
    }
  };
  
  if (!userData) {
    return (
      <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-[#F8F9FA]'} flex items-center justify-center`}>
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#4285F4] border-t-transparent rounded-full animate-spin mb-4 mx-auto"></div>
          <p className={`${darkMode ? 'text-gray-300' : 'text-gray-800'} font-medium`}>Loading profile...</p>
        </div>
      </div>
    );
  }

  const achievements = [
    {
      title: 'Quiz Master',
      description: 'Completed 30+ quizzes',
      icon: '🏆',
      progress: 60, // percentage
      currentValue: 30,
      maxValue: 50,
    },
    {
      title: 'Early Bird',
      description: '15-day learning streak',
      icon: '🌅',
      progress: 75,
      currentValue: 15,
      maxValue: 20,
    },
  ];

  const tokenHistory = [
    {
      type: 'Quiz Completion Bonus',
      description: 'JavaScript Fundamentals',
      tokens: '+50 Tokens',
      isPositive: true,
    },
    {
      type: 'Reward Redemption',
      description: 'Amazon Gift Card',
      tokens: '-2000 Tokens',
      isPositive: false,
    },
  ];

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-[#F8F9FA]'} p-8 transition-colors duration-300`}>
      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl`}>
            <div className="flex justify-between items-center mb-6">
              <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Edit Profile</h2>
              <button 
                onClick={() => setShowEditModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  First Name
                </label>
                <input
                  type="text"
                  value={editForm.firstname}
                  onChange={(e) => setEditForm({...editForm, firstname: e.target.value})}
                  className={`w-full px-4 py-2 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-800'} focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  required
                />
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Last Name
                </label>
                <input
                  type="text"
                  value={editForm.lastname}
                  onChange={(e) => setEditForm({...editForm, lastname: e.target.value})}
                  className={`w-full px-4 py-2 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-800'} focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  required
                />
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  Email
                </label>
                <input
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                  className={`w-full px-4 py-2 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-800'} focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  required
                />
              </div>
              
              <div className="flex gap-3 mt-6">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-[#4285F4] to-[#3367D6] text-white py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className={`flex-1 ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'} py-3 rounded-lg font-medium hover:bg-gray-300 transition-all duration-300`}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Profile Header */}
        <div className={`${darkMode ? 'bg-gray-800 border-blue-500' : 'bg-white border-[#4285F4]'} rounded-2xl p-8 shadow-lg border-l-4 relative overflow-hidden transition-colors duration-300`}>
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#4285F4]/10 to-transparent rounded-full -translate-y-32 translate-x-32"></div>
          <div className="flex items-center space-x-8 relative">
            <div className="relative group">
              <div className="w-32 h-32 rounded-full bg-gradient-to-r from-[#4285F4] to-[#FF6D00] p-1">
                <img
                  src="https://i.pinimg.com/474x/cc/5c/08/cc5c088add6d06315242444d78a8498d.jpg"
                  alt="Profile"
                  className="w-full h-full object-cover rounded-full border-4 border-white"
                />
                <button className="absolute bottom-0 right-0 bg-[#FF6D00] p-2 rounded-full text-white shadow-lg hover:bg-[#FF9A00] transition-all duration-300 opacity-0 group-hover:opacity-100">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-[#2D3748]'} mb-1`}>
                    {`${userData.fullname.firstname} ${userData.fullname.lastname}`}
                  </h2>
                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} flex items-center gap-2`}>
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                    {userData.email}
                  </p>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => alert('Edit Profile feature coming soon!')}
                    className="bg-gradient-to-r from-[#4285F4] to-[#3367D6] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2 font-medium"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                    Edit Profile
                  </button>
                  <button 
                    onClick={() => alert('Messages feature coming soon!')}
                    className="bg-white text-[#FF6D00] border-2 border-[#FF6D00] px-6 py-3 rounded-full hover:bg-[#FF6D00] hover:text-white shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center gap-2 font-medium"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                    Message
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {/* Achievements Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-6 shadow-lg transition-colors duration-300`}>
              <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-[#2D3748]'} mb-6 flex items-center gap-2`}>
                <span className="text-2xl">🎯</span>
                Achievements
              </h3>
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gradient-to-r from-white to-[#F8F9FA]'} border border-[#FFC107] hover:shadow-md transition-all duration-300`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 flex items-center justify-center text-2xl bg-[#FFC107]/10 rounded-full">
                        {achievement.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className={`font-semibold ${darkMode ? 'text-white' : 'text-[#2D3748]'}`}>{achievement.title}</h4>
                        <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-2`}>{achievement.description}</p>
                        <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="absolute top-0 left-0 h-full bg-[#34A853] rounded-full transition-all duration-500"
                            style={{ width: `${achievement.progress}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {achievement.currentValue}/{achievement.maxValue} completed
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Settings Section */}
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 shadow transition-colors duration-300`}>
            <h3 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Settings</h3>
            <div className="space-y-4">
              <div>
                <h4 className={`font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>Notifications</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Email Notifications</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                    </label>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Quiz Reminders</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" defaultChecked />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                    </label>
                  </div>
                </div>
              </div>
              <div>
                <h4 className={`font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>Privacy</h4>
                <div className="flex items-center justify-between">
                  <span className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Show Profile</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
                  </label>
                </div>
              </div>
              <div>
                <h4 className={`font-medium mb-2 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>Theme</h4>
                <div className="flex items-center justify-between">
                  <span className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {darkMode ? 'Dark Mode' : 'Light Mode'}
                  </span>
                  <button
                    onClick={toggleTheme}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      darkMode ? 'bg-blue-600' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        darkMode ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Token History Section */}
          <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 shadow transition-colors duration-300`}>
            <h3 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-white' : 'text-gray-800'}`}>Token History</h3>
            <div className="space-y-4">
              {tokenHistory.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between border-b ${darkMode ? 'border-gray-700' : 'border-gray-200'} pb-4 last:border-0`}
                >
                  <div className="flex items-center space-x-4">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        item.isPositive ? 'bg-green-100' : 'bg-red-100'
                      }`}
                    >
                      {item.isPositive ? '+' : '-'}
                    </div>
                    <div>
                      <h4 className={`font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{item.type}</h4>
                      <p className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{item.description}</p>
                    </div>
                  </div>
                  <span
                    className={`font-medium ${
                      item.isPositive ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {item.tokens}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;