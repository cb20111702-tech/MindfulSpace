import { Play, BookOpen, Headphones, Heart, Brain, Moon, Users, Sparkles, Video, Clock, Eye } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';
import { authService } from '../lib/auth';
import { toast } from 'sonner';

export function ExploreView() {
  const session = authService.getSession();
  const isPremium = session?.user.isPremium || false;
  const [selectedVideo, setSelectedVideo] = useState<any>(null);

  const videoCategories = [
    {
      id: 'meditation',
      title: 'Guided Meditation',
      videos: [
        {
          id: 1,
          title: '10-Minute Morning Meditation',
          description: 'Start your day with mindfulness and positive energy',
          thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
          duration: '10:23',
          views: '245K',
          isPremium: false,
          videoUrl: 'https://www.youtube.com/embed/inpok4MKVLM',
        },
        {
          id: 2,
          title: 'Deep Relaxation for Stress Relief',
          description: 'Guided meditation to release tension and find calm',
          thumbnail: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=800&q=80',
          duration: '15:45',
          views: '189K',
          isPremium: false,
          videoUrl: 'https://www.youtube.com/embed/z6X5oEIg6Ak',
        },
        {
          id: 3,
          title: 'Sleep Meditation - Fall Asleep Fast',
          description: 'Peaceful guided meditation for deep, restful sleep',
          thumbnail: 'https://images.unsplash.com/photo-1511295742362-92c96b1cf484?w=800&q=80',
          duration: '30:00',
          views: '512K',
          isPremium: true,
          videoUrl: 'https://www.youtube.com/embed/aEqlQvczMJQ',
        },
        {
          id: 13,
          title: 'Mindful Breathing Meditation',
          description: 'Connect with your breath for inner peace and clarity',
          thumbnail: 'https://images.unsplash.com/photo-1593811167562-9cef47bfc4a7?w=800&q=80',
          duration: '12:15',
          views: '178K',
          isPremium: false,
          videoUrl: 'https://www.youtube.com/embed/SEfs5TJZ6Nk',
        },
        {
          id: 14,
          title: 'Chakra Healing Meditation',
          description: 'Balance your energy centers for holistic wellness',
          thumbnail: 'https://images.unsplash.com/photo-1588817771776-80d3ac6f1d1a?w=800&q=80',
          duration: '25:30',
          views: '267K',
          isPremium: true,
          videoUrl: 'https://www.youtube.com/embed/bKeYQpIQESw',
        },
        {
          id: 15,
          title: 'Loving-Kindness Meditation',
          description: 'Cultivate compassion for yourself and others',
          thumbnail: 'https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83?w=800&q=80',
          duration: '18:00',
          views: '321K',
          isPremium: false,
          videoUrl: 'https://www.youtube.com/embed/sz7cpV7ERsM',
        },
        {
          id: 16,
          title: 'Guided Visualization for Success',
          description: 'Manifest your goals through powerful visualization',
          thumbnail: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=800&q=80',
          duration: '20:45',
          views: '445K',
          isPremium: true,
          videoUrl: 'https://www.youtube.com/embed/lCYphQyP4nI',
        },
        {
          id: 17,
          title: 'Quick Midday Reset',
          description: 'Recharge and refocus in just 5 minutes',
          thumbnail: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=800&q=80',
          duration: '5:30',
          views: '156K',
          isPremium: false,
          videoUrl: 'https://www.youtube.com/embed/O-6f5wQXSu8',
        },
      ],
    },
    {
      id: 'breathing',
      title: 'Breathing Exercises',
      videos: [
        {
          id: 4,
          title: 'Box Breathing for Anxiety Relief',
          description: 'Simple 4-4-4-4 breathing technique to calm your mind',
          thumbnail: 'https://images.unsplash.com/photo-1447452001602-7090c7ab2db3?w=800&q=80',
          duration: '5:12',
          views: '156K',
          isPremium: false,
          videoUrl: 'https://www.youtube.com/embed/tEmt1Znux58',
        },
        {
          id: 5,
          title: '4-7-8 Breathing Method',
          description: 'Dr. Weil\'s famous breathing technique for relaxation',
          thumbnail: 'https://images.unsplash.com/photo-1474418397713-7ede21d49118?w=800&q=80',
          duration: '4:30',
          views: '203K',
          isPremium: false,
          videoUrl: 'https://www.youtube.com/embed/gz4G31LGyog',
        },
        {
          id: 6,
          title: 'Advanced Pranayama Practice',
          description: 'Ancient yogic breathing for emotional balance',
          thumbnail: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=800&q=80',
          duration: '20:15',
          views: '98K',
          isPremium: true,
          videoUrl: 'https://www.youtube.com/embed/nM-ySWyID9o',
        },
        {
          id: 18,
          title: 'Alternate Nostril Breathing',
          description: 'Balance your nervous system with Nadi Shodhana',
          thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
          duration: '8:45',
          views: '134K',
          isPremium: false,
          videoUrl: 'https://www.youtube.com/embed/8VwufJrUhic',
        },
        {
          id: 19,
          title: 'Breath of Fire Technique',
          description: 'Energizing breath work for vitality and focus',
          thumbnail: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=800&q=80',
          duration: '6:20',
          views: '87K',
          isPremium: true,
          videoUrl: 'https://www.youtube.com/embed/0Ndx9GHJJCo',
        },
        {
          id: 20,
          title: 'Calming Breath for Sleep',
          description: 'Gentle breathing exercises to prepare for rest',
          thumbnail: 'https://images.unsplash.com/photo-1511295742362-92c96b1cf484?w=800&q=80',
          duration: '10:00',
          views: '289K',
          isPremium: false,
          videoUrl: 'https://www.youtube.com/embed/EiJBLyEH1tE',
        },
        {
          id: 21,
          title: 'Wim Hof Breathing Method',
          description: 'Powerful breathwork for stress resilience',
          thumbnail: 'https://images.unsplash.com/photo-1593811167562-9cef47bfc4a7?w=800&q=80',
          duration: '11:30',
          views: '523K',
          isPremium: true,
          videoUrl: 'https://www.youtube.com/embed/tybOi4hjZFQ',
        },
      ],
    },
    {
      id: 'articles',
      title: 'Mental Health Articles & Education',
      videos: [
        {
          id: 10,
          title: 'Understanding Anxiety',
          description: 'Learn what anxiety is and how to manage it',
          thumbnail: 'https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?w=800&q=80',
          duration: '11:15',
          views: '298K',
          isPremium: false,
          videoUrl: 'https://www.youtube.com/embed/WWloIAQpMcQ',
        },
        {
          id: 11,
          title: 'Building Emotional Resilience',
          description: 'Strategies to bounce back from life\'s challenges',
          thumbnail: 'https://images.unsplash.com/photo-1499728603263-13726abce5fd?w=800&q=80',
          duration: '16:40',
          views: '215K',
          isPremium: false,
          videoUrl: 'https://www.youtube.com/embed/NWH8N-BvhAw',
        },
        {
          id: 12,
          title: 'The Science of Happiness',
          description: 'Research-backed ways to increase well-being',
          thumbnail: 'https://images.unsplash.com/photo-1495954484750-af469f2f9be5?w=800&q=80',
          duration: '18:30',
          views: '402K',
          isPremium: true,
          videoUrl: 'https://www.youtube.com/embed/e4w1Wi61J8E',
        },
        {
          id: 22,
          title: 'Understanding Depression',
          description: 'Recognize symptoms and find effective treatments',
          thumbnail: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=800&q=80',
          duration: '14:25',
          views: '356K',
          isPremium: false,
          videoUrl: 'https://www.youtube.com/embed/z-IR48Mb3W0',
        },
        {
          id: 23,
          title: 'Cognitive Behavioral Therapy Basics',
          description: 'Learn CBT techniques for managing thoughts',
          thumbnail: 'https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?w=800&q=80',
          duration: '19:15',
          views: '187K',
          isPremium: true,
          videoUrl: 'https://www.youtube.com/embed/0ViaCs0k2jM',
        },
        {
          id: 24,
          title: 'Managing Stress in Modern Life',
          description: 'Practical strategies for everyday stress relief',
          thumbnail: 'https://images.unsplash.com/photo-1474418397713-7ede21d49118?w=800&q=80',
          duration: '13:50',
          views: '412K',
          isPremium: false,
          videoUrl: 'https://www.youtube.com/embed/hnpQrMqDoqE',
        },
        {
          id: 25,
          title: 'Breaking Negative Thought Patterns',
          description: 'Rewire your brain for positive thinking',
          thumbnail: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=800&q=80',
          duration: '17:20',
          views: '278K',
          isPremium: true,
          videoUrl: 'https://www.youtube.com/embed/Lp7E973zozc',
        },
        {
          id: 26,
          title: 'Self-Compassion & Mental Health',
          description: 'Why being kind to yourself matters',
          thumbnail: 'https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83?w=800&q=80',
          duration: '12:40',
          views: '201K',
          isPremium: false,
          videoUrl: 'https://www.youtube.com/embed/rUFQHD87ea0',
        },
        {
          id: 27,
          title: 'The Mind-Body Connection',
          description: 'How physical health impacts mental wellness',
          thumbnail: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=800&q=80',
          duration: '15:35',
          views: '334K',
          isPremium: true,
          videoUrl: 'https://www.youtube.com/embed/26yDB7HVk7k',
        },
      ],
    },
    {
      id: 'mindfulness',
      title: 'Mindfulness Practices',
      videos: [
        {
          id: 7,
          title: 'Body Scan Meditation',
          description: 'Release physical tension through mindful awareness',
          thumbnail: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
          duration: '12:30',
          views: '134K',
          isPremium: false,
          videoUrl: 'https://www.youtube.com/embed/15q-N-_hhvU',
        },
        {
          id: 8,
          title: 'Mindful Walking Practice',
          description: 'Transform your daily walk into meditation',
          thumbnail: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800&q=80',
          duration: '8:45',
          views: '87K',
          isPremium: true,
          videoUrl: 'https://www.youtube.com/embed/vHMEJ93nmJU',
        },
        {
          id: 9,
          title: 'Present Moment Awareness',
          description: 'Cultivate presence and reduce overthinking',
          thumbnail: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?w=800&q=80',
          duration: '14:20',
          views: '176K',
          isPremium: true,
          videoUrl: 'https://www.youtube.com/embed/Aw71zanwMnY',
        },
        {
          id: 28,
          title: 'Mindful Eating Practice',
          description: 'Transform meals into moments of awareness',
          thumbnail: 'https://images.unsplash.com/photo-1588817771776-80d3ac6f1d1a?w=800&q=80',
          duration: '10:15',
          views: '145K',
          isPremium: false,
          videoUrl: 'https://www.youtube.com/embed/6tw93IgfL0U',
        },
        {
          id: 29,
          title: 'Observing Thoughts Without Judgment',
          description: 'Learn to witness your mind with compassion',
          thumbnail: 'https://images.unsplash.com/photo-1447452001602-7090c7ab2db3?w=800&q=80',
          duration: '16:00',
          views: '198K',
          isPremium: true,
          videoUrl: 'https://www.youtube.com/embed/1vx8iUvfyCY',
        },
        {
          id: 30,
          title: 'Gratitude Mindfulness Exercise',
          description: 'Deepen appreciation for life\'s simple moments',
          thumbnail: 'https://images.unsplash.com/photo-1511295742362-92c96b1cf484?w=800&q=80',
          duration: '9:30',
          views: '223K',
          isPremium: false,
          videoUrl: 'https://www.youtube.com/embed/nj2ofrX7jAk',
        },
        {
          id: 31,
          title: 'Mindful Movement & Yoga',
          description: 'Connect body and mind through gentle flow',
          thumbnail: 'https://images.unsplash.com/photo-1593811167562-9cef47bfc4a7?w=800&q=80',
          duration: '22:45',
          views: '367K',
          isPremium: true,
          videoUrl: 'https://www.youtube.com/embed/COp7BR_Dvps',
        },
        {
          id: 32,
          title: 'Five Senses Grounding Exercise',
          description: 'Quick technique to anchor in the present',
          thumbnail: 'https://images.unsplash.com/photo-1474418397713-7ede21d49118?w=800&q=80',
          duration: '6:15',
          views: '289K',
          isPremium: false,
          videoUrl: 'https://www.youtube.com/embed/30VMIEmA114',
        },
        {
          id: 33,
          title: 'Mindfulness for Difficult Emotions',
          description: 'Navigate challenging feelings with awareness',
          thumbnail: 'https://images.unsplash.com/photo-1528715471579-d1bcf0ba5e83?w=800&q=80',
          duration: '18:50',
          views: '412K',
          isPremium: true,
          videoUrl: 'https://www.youtube.com/embed/0ZTh7xPL8IQ',
        },
      ],
    },
  ];

  const handleVideoClick = (video: any) => {
    if (video.isPremium && !isPremium) {
      toast.error('This video is for Premium members only');
      return;
    }
    setSelectedVideo(video);
  };

  const categories = [
    {
      id: 1,
      title: 'Guided Meditation',
      icon: Moon,
      color: 'from-indigo-500 to-purple-500',
      resources: [
        { name: '5-Minute Calm', duration: '5 min', isPremium: false },
        { name: 'Deep Relaxation', duration: '15 min', isPremium: true },
        { name: 'Sleep Meditation', duration: '20 min', isPremium: true },
      ],
    },
    {
      id: 2,
      title: 'Breathing Exercises',
      icon: Heart,
      color: 'from-pink-500 to-rose-500',
      resources: [
        { name: 'Box Breathing', duration: '4 min', isPremium: false },
        { name: '4-7-8 Technique', duration: '3 min', isPremium: false },
        { name: 'Calm Anxiety', duration: '10 min', isPremium: true },
      ],
    },
    {
      id: 3,
      title: 'Mental Health Articles',
      icon: BookOpen,
      color: 'from-blue-500 to-cyan-500',
      resources: [
        { name: 'Understanding Anxiety', duration: '8 min read', isPremium: false },
        { name: 'Building Resilience', duration: '6 min read', isPremium: false },
        { name: 'Managing Depression', duration: '10 min read', isPremium: true },
      ],
    },
    {
      id: 4,
      title: 'Mindfulness Practices',
      icon: Brain,
      color: 'from-green-500 to-emerald-500',
      resources: [
        { name: 'Body Scan', duration: '10 min', isPremium: false },
        { name: 'Loving Kindness', duration: '12 min', isPremium: true },
        { name: 'Walking Meditation', duration: '15 min', isPremium: true },
      ],
    },
  ];

  const featuredContent = [
    {
      id: 1,
      title: 'Finding Peace in Uncertainty',
      description: 'Learn techniques to manage anxiety and find calm',
      image: 'https://images.unsplash.com/photo-1557929878-b358f3bdbdd7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZWZ1bCUyMG1lZGl0YXRpb24lMjBuYXR1cmV8ZW58MXx8fHwxNzczODk3NzE5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      isPremium: false,
    },
    {
      id: 2,
      title: 'The Power of Gratitude',
      description: 'Transform your mindset with daily gratitude practices',
      image: 'https://images.unsplash.com/photo-1711313531602-5306114cac3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxtJTIwc3VucmlzZSUyMHdlbGxuZXNzfGVufDF8fHx8MTc3Mzk5MjU5NHww&ixlib=rb-4.1.0&q=80&w=1080',
      isPremium: true,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Video Player Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden">
            <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
              <iframe
                className="absolute inset-0 w-full h-full"
                src={selectedVideo.videoUrl}
                title={selectedVideo.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{selectedVideo.title}</h3>
                  <p className="text-gray-600">{selectedVideo.description}</p>
                </div>
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="ml-4 text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {selectedVideo.duration}
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {selectedVideo.views} views
                </div>
                {selectedVideo.isPremium && (
                  <div className="flex items-center gap-1 text-amber-600">
                    <Sparkles className="w-4 h-4" />
                    Premium Content
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Explore Resources</h2>
        <p className="text-gray-500 mt-1">Tools and content to support your wellness journey</p>
      </div>

      {/* Video Library Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-pink-500 rounded-lg flex items-center justify-center">
            <Video className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Video Library</h3>
            <p className="text-sm text-gray-500">Expert-guided wellness videos</p>
          </div>
        </div>

        {videoCategories.map((category) => (
          <div key={category.id} className="space-y-3">
            <h4 className="font-medium text-gray-900">{category.title}</h4>
            <div className="grid md:grid-cols-3 gap-4">
              {category.videos.map((video) => (
                <div
                  key={video.id}
                  onClick={() => handleVideoClick(video)}
                  className="bg-white rounded-xl overflow-hidden border border-purple-100 hover:shadow-lg transition-all cursor-pointer group"
                >
                  {/* Video Thumbnail */}
                  <div className="relative">
                    <ImageWithFallback
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Play className="w-6 h-6 text-purple-600 ml-1" />
                      </div>
                    </div>
                    {/* Duration Badge */}
                    <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                      {video.duration}
                    </div>
                    {/* Premium Badge */}
                    {video.isPremium && (
                      <div className="absolute top-2 right-2 bg-amber-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        Premium
                      </div>
                    )}
                  </div>

                  {/* Video Info */}
                  <div className="p-4">
                    <h5 className="font-medium text-gray-900 mb-1 line-clamp-2">{video.title}</h5>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">{video.description}</p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Eye className="w-3 h-3" />
                      {video.views} views
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Featured Content */}
      <div className="grid md:grid-cols-2 gap-4">
        {featuredContent.map((content) => (
          <div
            key={content.id}
            className="relative rounded-2xl overflow-hidden cursor-pointer group"
          >
            <ImageWithFallback
              src={content.image}
              alt={content.title}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              {content.isPremium && (
                <div className="inline-flex items-center gap-1 bg-amber-500 text-white text-xs px-2 py-1 rounded-full mb-2">
                  <Sparkles className="w-3 h-3" />
                  Premium
                </div>
              )}
              <h3 className="font-semibold mb-1">{content.title}</h3>
              <p className="text-sm text-white/90">{content.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Categories */}
      <div className="space-y-6">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <div key={category.id} className="space-y-3">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 bg-gradient-to-br ${category.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900">{category.title}</h3>
              </div>

              <div className="grid md:grid-cols-3 gap-3">
                {category.resources.map((resource, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-xl p-4 border border-purple-100 hover:shadow-md transition-shadow cursor-pointer group"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center group-hover:bg-purple-100 transition-colors">
                        <Play className="w-5 h-5 text-gray-600 group-hover:text-purple-600" />
                      </div>
                      {resource.isPremium && (
                        <div className="bg-amber-100 text-amber-700 text-xs px-2 py-1 rounded-full">
                          Premium
                        </div>
                      )}
                    </div>
                    <h4 className="font-medium text-gray-900 mb-1">{resource.name}</h4>
                    <p className="text-sm text-gray-500">{resource.duration}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Community Resources */}
      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0">
            <Users className="w-6 h-6 text-purple-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-2">Partner Resources</h3>
            <p className="text-gray-700 mb-4">
              Access trusted resources from our wellness organization partners
            </p>
            <button className="bg-white text-purple-600 px-4 py-2 rounded-lg hover:bg-purple-50 transition-colors text-sm">
              View Partner Network
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}