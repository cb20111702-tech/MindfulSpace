import { useState, useEffect } from 'react';
import { Plus, Calendar, Lock, Heart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { authService } from '../lib/auth';
import { encryptionService } from '../lib/encryption';
import { toast } from 'sonner';

type JournalEntry = {
  id: string;
  date: Date;
  title: string;
  content: string;
  mood: string;
};

export function JournalView() {
  const session = authService.getSession();
  const userId = session?.user.id || 'guest';
  
  const [entries, setEntries] = useState<JournalEntry[]>(() => {
    // Load encrypted journal entries from localStorage
    const storedEntries = localStorage.getItem(`journal_entries_${userId}`);
    if (storedEntries) {
      try {
        const encrypted = JSON.parse(storedEntries);
        return encrypted.map((entry: any) => {
          const decrypted = encryptionService.decryptJournalEntry(
            { title: entry.title, content: entry.content },
            userId
          );
          return {
            ...entry,
            title: decrypted.title,
            content: decrypted.content,
            date: new Date(entry.date),
          };
        });
      } catch (error) {
        console.error('Failed to load journal entries:', error);
      }
    }
    return [
      {
        id: '1',
        date: new Date(2026, 2, 18),
        title: 'Feeling grateful today',
        content: 'Had a wonderful conversation with a friend. Reminded me of how important connection is...',
        mood: '😊',
      },
      {
        id: '2',
        date: new Date(2026, 2, 15),
        title: 'Working through challenges',
        content: 'Today was tough, but I made it through. Taking things one step at a time...',
        mood: '😐',
      },
    ];
  });
  const [isWriting, setIsWriting] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [selectedMood, setSelectedMood] = useState('😊');

  // Save encrypted journal entries to localStorage
  useEffect(() => {
    const entriesToStore = entries.map((entry) => {
      const encrypted = encryptionService.encryptJournalEntry(
        { title: entry.title, content: entry.content },
        userId
      );
      return {
        ...entry,
        title: encrypted.title,
        content: encrypted.content,
        date: entry.date.toISOString(),
      };
    });
    localStorage.setItem(`journal_entries_${userId}`, JSON.stringify(entriesToStore));
  }, [entries, userId]);

  const moods = ['😊', '🙂', '😐', '😔', '😢', '😌', '🤗', '💪'];

  const handleSave = () => {
    if (newTitle.trim() && newContent.trim()) {
      const newEntry: JournalEntry = {
        id: Date.now().toString(),
        date: new Date(),
        title: newTitle,
        content: newContent,
        mood: selectedMood,
      };
      setEntries([newEntry, ...entries]);
      setNewTitle('');
      setNewContent('');
      setIsWriting(false);
      toast.success('Journal entry saved securely');
    }
  };

  if (isWriting) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-gray-900">New Entry</h2>
          <button
            onClick={() => setIsWriting(false)}
            className="text-gray-500 hover:text-gray-700"
          >
            Cancel
          </button>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              How are you feeling?
            </label>
            <div className="flex gap-2">
              {moods.map((mood) => (
                <button
                  key={mood}
                  onClick={() => setSelectedMood(mood)}
                  className={`text-3xl p-2 rounded-lg transition-all ${
                    selectedMood === mood
                      ? 'bg-purple-100 scale-110'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  {mood}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Title
            </label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Give your entry a title..."
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your thoughts
            </label>
            <textarea
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="Write freely... This is your safe space."
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              rows={12}
            />
          </div>

          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Lock className="w-4 h-4" />
              <span>Your entries are private and secure</span>
            </div>
            <button
              onClick={handleSave}
              disabled={!newTitle.trim() || !newContent.trim()}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Save Entry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">My Journal</h2>
          <p className="text-gray-500 mt-1">A safe space for your thoughts</p>
        </div>
        <button
          onClick={() => setIsWriting(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
        >
          <Plus className="w-5 h-5" />
          New Entry
        </button>
      </div>

      {/* Journal Prompts */}
      <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 border border-purple-200">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0">
            <Heart className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-2">Today's Prompt</h3>
            <p className="text-gray-700">What is one thing you're grateful for today, and why does it matter to you?</p>
          </div>
        </div>
      </div>

      {/* Entries */}
      <div className="space-y-4">
        {entries.map((entry) => (
          <div
            key={entry.id}
            className="bg-white rounded-2xl p-6 shadow-sm border border-purple-100 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-start gap-4">
              <div className="text-4xl">{entry.mood}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-500">
                    {entry.date.toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{entry.title}</h3>
                <p className="text-gray-600 line-clamp-2">{entry.content}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {entries.length === 0 && (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Calendar className="w-10 h-10 text-purple-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">No entries yet</h3>
          <p className="text-gray-500 mb-4">Start journaling to track your emotional journey</p>
          <button
            onClick={() => setIsWriting(true)}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            Write Your First Entry
          </button>
        </div>
      )}
    </div>
  );
}