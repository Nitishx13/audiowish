import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, Play, Pause, Mic, Loader2, Volume2, AlertCircle } from 'lucide-react';
import { getAudioById } from '../firebase';

const ListenPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const audioRef = useRef(null);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [audioData, setAudioData] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const fetchAudio = async () => {
      try {
        setLoading(true);
        const data = await getAudioById(id);
        setAudioData(data);
      } catch (err) {
        console.error('Error fetching audio:', err);
        setError('Audio message not found. The link may be invalid or expired.');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchAudio();
    }
  }, [id]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    const handleEnded = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [audioData]);

  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    audio.currentTime = percentage * duration;
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleReply = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-16 h-16 text-purple-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading your message...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="card max-w-md w-full text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Oops!</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => navigate('/')}
            className="btn-primary w-full"
          >
            Create Your Own Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Heart className="w-12 h-12 text-pink-500 fill-pink-500 animate-pulse-slow" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              WhisperLink
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Someone sent you a voice message 💕
          </p>
        </div>

        {/* Player Card */}
        <div className="card">
          <div className="space-y-8">
            {/* Animated Heart */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
                  <Heart className="w-16 h-16 text-white fill-white" />
                </div>
                {isPlaying && (
                  <>
                    <div className="absolute inset-0 rounded-full border-4 border-pink-300 animate-ping"></div>
                    <div className="absolute inset-0 rounded-full border-4 border-purple-300 animate-ping" style={{ animationDelay: '0.5s' }}></div>
                  </>
                )}
              </div>
            </div>

            {/* Title */}
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                A Voice Message for You
              </h2>
              <p className="text-gray-600">
                {audioData?.createdAt ? new Date(audioData.createdAt).toLocaleDateString() : 'Just now'}
              </p>
            </div>

            {/* Audio Player */}
            <div className="space-y-4">
              {/* Progress Bar */}
              <div
                onClick={handleSeek}
                className="h-2 bg-gray-200 rounded-full cursor-pointer overflow-hidden"
              >
                <div
                  className="h-full bg-gradient-to-r from-pink-500 to-purple-600 transition-all duration-100"
                  style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                />
              </div>

              {/* Time Display */}
              <div className="flex justify-between text-sm text-gray-600">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>

              {/* Play/Pause Button */}
              <div className="flex justify-center">
                <button
                  onClick={togglePlayPause}
                  className="w-20 h-20 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
                >
                  {isPlaying ? (
                    <Pause className="w-10 h-10 text-white" />
                  ) : (
                    <Play className="w-10 h-10 text-white ml-1" />
                  )}
                </button>
              </div>

              {/* Audio Wave Animation */}
              {isPlaying && (
                <div className="flex items-center justify-center gap-1 h-16">
                  {[...Array(7)].map((_, i) => (
                    <div
                      key={i}
                      className="wave-bar w-2 bg-gradient-to-t from-pink-500 to-purple-600 rounded-full"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                </div>
              )}

              {/* Hidden Audio Element */}
              <audio
                ref={audioRef}
                src={audioData?.url}
                preload="metadata"
              />
            </div>

            {/* Volume Indicator */}
            <div className="flex items-center justify-center gap-2 text-gray-500">
              <Volume2 className="w-5 h-5" />
              <span className="text-sm">Adjust volume using your device controls</span>
            </div>

            {/* Reply Button */}
            <div className="pt-6 border-t border-gray-200">
              <button
                onClick={handleReply}
                className="w-full btn-primary"
              >
                <Mic className="w-5 h-5" />
                Reply with Your Voice
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          Made with <Heart className="w-4 h-4 inline text-pink-500 fill-pink-500" /> for sharing love through voice
        </div>
      </div>
    </div>
  );
};

export default ListenPage;
