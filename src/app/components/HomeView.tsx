import { useState } from 'react';
import { Sparkles, Heart, Brain, Wind, Book, Zap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner';
import { authService } from '../lib/auth';
import { languageService } from '../lib/language';

export function HomeView() {
  const session = authService.getSession();
  const userName = session?.user.name || 'User';

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return languageService.translate('greeting.morning');
    if (hour < 18) return languageService.translate('greeting.afternoon');
    return languageService.translate('greeting.evening');
  };

  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [moodNote, setMoodNote] = useState('');
  const [hasLoggedMood, setHasLoggedMood] = useState(false);

  const moods = [
    { id: 'great' as string, emoji: '😊', label: 'Great', color: 'bg-green-100 text-green-700 border-green-300' },
    { id: 'good' as string, emoji: '🙂', label: 'Good', color: 'bg-blue-100 text-blue-700 border-blue-300' },
    { id: 'okay' as string, emoji: '😐', label: 'Okay', color: 'bg-yellow-100 text-yellow-700 border-yellow-300' },
    { id: 'low' as string, emoji: '😔', label: 'Low', color: 'bg-orange-100 text-orange-700 border-orange-300' },
    { id: 'struggling' as string, emoji: '😢', label: 'Struggling', color: 'bg-red-100 text-red-700 border-red-300' },
  ];

  const handleLogMood = () => {
    if (selectedMood) {
      setHasLoggedMood(true);
      setTimeout(() => {
        setSelectedMood(null);
        setMoodNote('');
      }, 2000);
    }
  };

  const greetingText = getGreeting();
  const GreetingIcon = Sparkles;

  return (
    <div className="space-y-6">
      {/* Greeting Card */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <GreetingIcon className="w-6 h-6" />
            <h2 className="text-2xl">{greetingText}!</h2>
          </div>
          <p className="text-purple-100">{languageService.translate('mood.question')}</p>
        </div>
      </div>

      {/* Mood Check-in */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100">
        <h3 className="font-semibold text-gray-900 mb-4">Daily Check-in</h3>
        
        {hasLoggedMood ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-green-600" />
            </div>
            <p className="text-green-700 font-medium">Thank you for checking in!</p>
            <p className="text-gray-500 text-sm mt-1">Your mood has been logged for today</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-5 gap-3 mb-4">
              {moods.map((mood) => (
                <button
                  key={mood.id}
                  onClick={() => setSelectedMood(mood.id)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                    selectedMood === mood.id
                      ? mood.color
                      : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-purple-200'
                  }`}
                >
                  <span className="text-3xl">{mood.emoji}</span>
                  <span className="text-xs">{mood.label}</span>
                </button>
              ))}
            </div>

            {selectedMood && (
              <div className="space-y-3">
                <textarea
                  placeholder="What's on your mind? (optional)"
                  value={moodNote}
                  onChange={(e) => setMoodNote(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
                  rows={3}
                />
                <button
                  onClick={handleLogMood}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
                >
                  {languageService.translate('mood.submit')}
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100 hover:shadow-md transition-shadow cursor-pointer">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
            <Zap className="w-6 h-6 text-blue-600" />
          </div>
          <h4 className="font-semibold text-gray-900 mb-1">Quick Exercises</h4>
          <p className="text-sm text-gray-500">5-min breathing & mindfulness</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100 hover:shadow-md transition-shadow cursor-pointer">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-3">
            <Heart className="w-6 h-6 text-purple-600" />
          </div>
          <h4 className="font-semibold text-gray-900 mb-1">Self-Care Tips</h4>
          <p className="text-sm text-gray-500">Personalized daily tips</p>
        </div>
      </div>

      {/* Wellness Streak */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-200">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-gray-900">Your Wellness Streak</h3>
            <p className="text-sm text-gray-600">Keep up the great work!</p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-1">🔥</div>
            <div className="text-2xl font-bold text-orange-600">7</div>
            <div className="text-xs text-gray-600">days</div>
          </div>
        </div>
        <div className="flex gap-2">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="flex-1 h-2 bg-orange-300 rounded-full"></div>
          ))}
        </div>
      </div>
    </div>
  );
}