import React, { useState, useEffect } from 'react';
import { Heart, Brain, Calendar, TrendingUp, Zap, MessageCircle, Activity } from 'lucide-react';

const MentalHealthApp = () => {
  const [currentMood, setCurrentMood] = useState(5);
  const [moodHistory, setMoodHistory] = useState([]);
  const [stressLevel, setStressLevel] = useState(40);
  const [heartRate, setHeartRate] = useState(72);
  const [userInput, setUserInput] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [copingStrategies, setCopingStrategies] = useState([]);
  const [streakDays, setStreakDays] = useState(7);

  // Simulated biometric data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setHeartRate(prev => prev + (Math.random() - 0.5) * 10);
      setStressLevel(prev => Math.max(0, Math.min(100, prev + (Math.random() - 0.5) * 15)));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // AI response generation based on mood and input
  const generateAIResponse = (mood, input) => {
    const responses = {
      low: [
        "I hear that you're going through a tough time. That takes courage to acknowledge. Would you like to try a 5-minute breathing exercise?",
        "It's okay to feel this way. Sometimes our minds need extra support. Let's focus on one small thing you can control right now.",
        "Your feelings are valid. When we're struggling, even tiny steps forward matter. What's one gentle thing you could do for yourself today?"
      ],
      medium: [
        "It sounds like you're managing some challenges. How about we explore what's working well for you right now?",
        "I notice you're in a neutral space today. This can be a good time to build some positive momentum. What would feel supportive?",
        "Sometimes the middle ground gives us clarity. What patterns are you noticing in your daily routine?"
      ],
      high: [
        "I can sense your positive energy! This is a great time to reinforce what's working. What strategies have been most helpful lately?",
        "Your mood seems bright today. How can we use this energy to build resilience for tougher days?",
        "It's wonderful that you're feeling good. Let's capture what's contributing to this positive state."
      ]
    };

    const moodCategory = mood <= 3 ? 'low' : mood >= 7 ? 'high' : 'medium';
    const categoryResponses = responses[moodCategory];
    return categoryResponses[Math.floor(Math.random() * categoryResponses.length)];
  };

  // CBT-based coping strategy suggestions
  const getCopingStrategies = (mood, stress) => {
    const strategies = [];
    
    if (mood <= 3 || stress > 70) {
      strategies.push(
        { type: 'Breathing', text: '4-7-8 Breathing: Inhale 4s, hold 7s, exhale 8s', icon: '🫁' },
        { type: 'Grounding', text: '5-4-3-2-1 Technique: Name 5 things you see, 4 you hear, 3 you touch, 2 you smell, 1 you taste', icon: '🌱' },
        { type: 'Movement', text: 'Gentle stretching or a 5-minute walk', icon: '🚶' }
      );
    }
    
    if (mood >= 4 && mood <= 6) {
      strategies.push(
        { type: 'Mindfulness', text: 'Body scan meditation for 10 minutes', icon: '🧘' },
        { type: 'Journaling', text: 'Write 3 things you\'re grateful for today', icon: '📝' },
        { type: 'Connection', text: 'Reach out to a friend or family member', icon: '💬' }
      );
    }
    
    if (mood >= 7) {
      strategies.push(
        { type: 'Goal Setting', text: 'Set one small, achievable goal for tomorrow', icon: '🎯' },
        { type: 'Creativity', text: 'Spend 15 minutes on a creative activity', icon: '🎨' },
        { type: 'Reflection', text: 'Review what made today positive', icon: '✨' }
      );
    }
    
    return strategies;
  };

  const handleMoodSubmit = () => {
    const today = new Date().toLocaleDateString();
    const newEntry = { date: today, mood: currentMood, stress: stressLevel };
    setMoodHistory(prev => [...prev.slice(-6), newEntry]);
    setCopingStrategies(getCopingStrategies(currentMood, stressLevel));
  };

  const handleChatSubmit = () => {
    if (!userInput.trim()) return;
    
    const userMessage = { type: 'user', text: userInput, timestamp: new Date().toLocaleTimeString() };
    const aiResponse = { 
      type: 'ai', 
      text: generateAIResponse(currentMood, userInput), 
      timestamp: new Date().toLocaleTimeString() 
    };
    
    setChatHistory(prev => [...prev, userMessage, aiResponse]);
    setUserInput('');
  };

  const moodEmojis = ['😭', '😢', '😕', '😐', '🙂', '😊', '😁', '🤩', '😍', '🌟'];
  const stressColor = stressLevel > 70 ? 'text-red-500' : stressLevel > 40 ? 'text-yellow-500' : 'text-green-500';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Brain className="w-8 h-8 text-indigo-600" />
            <h1 className="text-3xl font-bold text-gray-800">MindCare AI</h1>
          </div>
          <p className="text-gray-600">Your 24/7 mental health companion powered by AI</p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Biometric Monitoring */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <Activity className="w-6 h-6 text-red-500" />
              <h2 className="text-xl font-semibold">Biometric Monitor</h2>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span>Heart Rate</span>
                <span className="font-mono text-lg">{Math.round(heartRate)} BPM</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-red-500 h-2 rounded-full transition-all duration-1000"
                  style={{ width: `${(heartRate / 120) * 100}%` }}
                ></div>
              </div>
              <div className="flex justify-between items-center">
                <span>Stress Level</span>
                <span className={`font-bold ${stressColor}`}>{Math.round(stressLevel)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-1000 ${
                    stressLevel > 70 ? 'bg-red-500' : stressLevel > 40 ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${stressLevel}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Mood Tracking */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <Heart className="w-6 h-6 text-pink-500" />
              <h2 className="text-xl font-semibold">Mood Check-in</h2>
            </div>
            <div className="text-center mb-4">
              <div className="text-6xl mb-2">{moodEmojis[currentMood - 1]}</div>
              <p className="text-gray-600">How are you feeling? (1-10)</p>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={currentMood}
              onChange={(e) => setCurrentMood(parseInt(e.target.value))}
              className="w-full mb-4"
            />
            <div className="flex justify-between text-sm text-gray-500 mb-4">
              <span>Very Low</span>
              <span>Great</span>
            </div>
            <button
              onClick={handleMoodSubmit}
              className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Log Mood
            </button>
          </div>

          {/* Progress Tracking */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-6 h-6 text-green-500" />
              <h2 className="text-xl font-semibold">Progress</h2>
            </div>
            <div className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">{streakDays}</div>
                <p className="text-gray-600">Day Streak</p>
              </div>
              <div className="space-y-2">
                <h3 className="font-medium">Recent Mood Trend</h3>
                <div className="flex gap-1">
                  {moodHistory.slice(-7).map((entry, index) => (
                    <div
                      key={index}
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs text-white ${
                        entry.mood <= 3 ? 'bg-red-400' : 
                        entry.mood <= 6 ? 'bg-yellow-400' : 'bg-green-400'
                      }`}
                    >
                      {entry.mood}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* AI Chat Interface */}
          <div className="bg-white rounded-xl shadow-lg p-6 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <MessageCircle className="w-6 h-6 text-blue-500" />
              <h2 className="text-xl font-semibold">Chat with AI Therapist</h2>
            </div>
            <div className="h-64 bg-gray-50 rounded-lg p-4 mb-4 overflow-y-auto">
              {chatHistory.length === 0 ? (
                <p className="text-gray-500 text-center">Start a conversation about how you're feeling...</p>
              ) : (
                chatHistory.map((message, index) => (
                  <div key={index} className={`mb-3 ${message.type === 'user' ? 'text-right' : 'text-left'}`}>
                    <div className={`inline-block max-w-xs p-3 rounded-lg ${
                      message.type === 'user' 
                        ? 'bg-indigo-600 text-white' 
                        : 'bg-white border border-gray-200'
                    }`}>
                      <p className="text-sm">{message.text}</p>
                      <span className="text-xs opacity-70">{message.timestamp}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleChatSubmit()}
                placeholder="Share what's on your mind..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                onClick={handleChatSubmit}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Send
              </button>
            </div>
          </div>

          {/* Personalized Coping Strategies */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="w-6 h-6 text-yellow-500" />
              <h2 className="text-xl font-semibold">Coping Strategies</h2>
            </div>
            {copingStrategies.length === 0 ? (
              <p className="text-gray-500 text-center">Log your mood to get personalized strategies</p>
            ) : (
              <div className="space-y-3">
                {copingStrategies.map((strategy, index) => (
                  <div key={index} className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{strategy.icon}</span>
                      <div>
                        <h3 className="font-medium text-gray-800">{strategy.type}</h3>
                        <p className="text-sm text-gray-600">{strategy.text}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Emergency Resources */}
        <div className="mt-8 bg-red-50 border border-red-200 rounded-xl p-6">
          <h3 className="font-semibold text-red-800 mb-2">Crisis Support</h3>
          <p className="text-red-700 text-sm">
            If you're in crisis: National Suicide Prevention Lifeline: 988 | Crisis Text Line: Text HOME to 741741
          </p>
        </div>

        {/* Quick Stats */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg p-4 text-center shadow">
            <Calendar className="w-6 h-6 mx-auto mb-2 text-indigo-600" />
            <div className="text-2xl font-bold">{moodHistory.length}</div>
            <div className="text-sm text-gray-600">Check-ins</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow">
            <TrendingUp className="w-6 h-6 mx-auto mb-2 text-green-600" />
            <div className="text-2xl font-bold">
              {moodHistory.length > 0 ? Math.round(moodHistory.reduce((a, b) => a + b.mood, 0) / moodHistory.length) : 0}
            </div>
            <div className="text-sm text-gray-600">Avg Mood</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow">
            <Heart className="w-6 h-6 mx-auto mb-2 text-red-600" />
            <div className="text-2xl font-bold">{Math.round(heartRate)}</div>
            <div className="text-sm text-gray-600">Heart Rate</div>
          </div>
          <div className="bg-white rounded-lg p-4 text-center shadow">
            <Zap className="w-6 h-6 mx-auto mb-2 text-yellow-600" />
            <div className="text-2xl font-bold">{Math.round(stressLevel)}%</div>
            <div className="text-sm text-gray-600">Stress Level</div>
          </div>
        </div>

        {/* Educational Content */}
        <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-semibold mb-4">Understanding Your Metrics</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-medium mb-2">Mood Patterns</h4>
              <p className="text-gray-600">
                Tracking daily mood helps identify triggers and patterns. Consistent logging builds self-awareness and helps your AI companion provide better support.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Stress & Heart Rate</h4>
              <p className="text-gray-600">
                Heart rate variability can indicate stress levels. When combined with mood data, it provides a more complete picture of your mental state.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentalHealthApp;