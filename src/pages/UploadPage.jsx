import { useState } from 'react';
import { Heart, Upload, Mic, Share2, Copy, Check, Loader2 } from 'lucide-react';
import AudioRecorder from '../components/AudioRecorder';
import { uploadAudioFile } from '../firebase';

const UploadPage = () => {
  const [mode, setMode] = useState(null); // 'record' or 'upload'
  const [uploading, setUploading] = useState(false);
  const [shareableLink, setShareableLink] = useState(null);
  const [copied, setCopied] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const validTypes = ['audio/mpeg', 'audio/wav', 'audio/mp3', 'audio/webm', 'audio/ogg'];
      if (!validTypes.includes(file.type) && !file.name.match(/\.(mp3|wav|webm|ogg)$/i)) {
        alert('Please select a valid audio file (.mp3, .wav, .webm, .ogg)');
        return;
      }
      setSelectedFile(file);
    }
  };

  const handleUploadFile = async () => {
    if (!selectedFile) return;
    
    setUploading(true);
    try {
      const result = await uploadAudioFile(selectedFile, selectedFile.name);
      const appUrl = import.meta.env.VITE_APP_URL || window.location.origin;
      const link = `${appUrl}/listen/${result.id}`;
      setShareableLink(link);
    } catch (error) {
      console.error('Upload error:', error);
      alert('Failed to upload audio. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const handleRecordingComplete = async (audioBlob) => {
    setUploading(true);
    try {
      const result = await uploadAudioFile(audioBlob, 'recording.webm');
      const appUrl = import.meta.env.VITE_APP_URL || window.location.origin;
      const link = `${appUrl}/listen/${result.id}`;
      setShareableLink(link);
    } catch (error) {
      console.error('Upload error:', error);
      alert('Failed to upload recording. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareableLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareViaWhatsApp = () => {
    const message = encodeURIComponent(`💕 Listen to my voice message: ${shareableLink}`);
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  const resetApp = () => {
    setMode(null);
    setShareableLink(null);
    setSelectedFile(null);
    setCopied(false);
  };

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
            Share your voice, share your heart 💌
          </p>
        </div>

        {/* Main Card */}
        <div className="card">
          {!mode && !shareableLink && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">
                How would you like to share your message?
              </h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                {/* Record Option */}
                <button
                  onClick={() => setMode('record')}
                  className="group p-8 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl border-2 border-transparent hover:border-pink-300 transition-all duration-300 hover:scale-105"
                >
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Mic className="w-10 h-10 text-white" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">Record Now</h3>
                      <p className="text-gray-600 text-sm">
                        Use your microphone to record a message
                      </p>
                    </div>
                  </div>
                </button>

                {/* Upload Option */}
                <button
                  onClick={() => setMode('upload')}
                  className="group p-8 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border-2 border-transparent hover:border-blue-300 transition-all duration-300 hover:scale-105"
                >
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Upload className="w-10 h-10 text-white" />
                    </div>
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">Upload File</h3>
                      <p className="text-gray-600 text-sm">
                        Choose an audio file from your device
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Recording Mode */}
          {mode === 'record' && !shareableLink && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Record Your Message</h2>
                <button
                  onClick={resetApp}
                  className="text-gray-500 hover:text-gray-700 text-sm"
                >
                  ← Back
                </button>
              </div>
              
              {uploading ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <Loader2 className="w-16 h-16 text-purple-600 animate-spin mb-4" />
                  <p className="text-gray-600">Uploading your message...</p>
                </div>
              ) : (
                <AudioRecorder onRecordingComplete={handleRecordingComplete} />
              )}
            </div>
          )}

          {/* Upload Mode */}
          {mode === 'upload' && !shareableLink && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Upload Audio File</h2>
                <button
                  onClick={resetApp}
                  className="text-gray-500 hover:text-gray-700 text-sm"
                >
                  ← Back
                </button>
              </div>

              {uploading ? (
                <div className="flex flex-col items-center justify-center py-12">
                  <Loader2 className="w-16 h-16 text-purple-600 animate-spin mb-4" />
                  <p className="text-gray-600">Uploading your message...</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* File Input */}
                  <div className="border-2 border-dashed border-purple-300 rounded-2xl p-12 text-center hover:border-purple-500 transition-colors">
                    <input
                      type="file"
                      id="audio-file"
                      accept="audio/*,.mp3,.wav,.webm,.ogg"
                      onChange={handleFileSelect}
                      className="input-file"
                    />
                    <label htmlFor="audio-file" className="label-file inline-flex">
                      <Upload className="w-5 h-5" />
                      Choose Audio File
                    </label>
                    <p className="text-gray-500 text-sm mt-4">
                      Supported formats: MP3, WAV, WebM, OGG
                    </p>
                  </div>

                  {/* Selected File */}
                  {selectedFile && (
                    <div className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-800">{selectedFile.name}</p>
                          <p className="text-sm text-gray-600">
                            {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                        <button
                          onClick={handleUploadFile}
                          className="btn-primary"
                        >
                          <Upload className="w-5 h-5" />
                          Upload
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Success - Shareable Link */}
          {shareableLink && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-green-400 to-green-600 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">
                  Your message is ready! 🎉
                </h2>
                <p className="text-gray-600">
                  Share this link with your loved one
                </p>
              </div>

              {/* Link Display */}
              <div className="p-4 bg-gray-100 rounded-2xl flex items-center gap-3">
                <input
                  type="text"
                  value={shareableLink}
                  readOnly
                  className="flex-1 bg-transparent outline-none text-gray-700 text-sm"
                />
                <button
                  onClick={copyToClipboard}
                  className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                  title="Copy link"
                >
                  {copied ? (
                    <Check className="w-5 h-5 text-green-600" />
                  ) : (
                    <Copy className="w-5 h-5 text-gray-600" />
                  )}
                </button>
              </div>

              {/* Share Buttons */}
              <div className="space-y-3">
                <button
                  onClick={shareViaWhatsApp}
                  className="w-full btn-primary"
                >
                  <Share2 className="w-5 h-5" />
                  Share via WhatsApp
                </button>
                
                <button
                  onClick={resetApp}
                  className="w-full btn-secondary"
                >
                  Create Another Message
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          Made with <Heart className="w-4 h-4 inline text-pink-500 fill-pink-500" /> for sharing love through voice
        </div>
      </div>
    </div>
  );
};

export default UploadPage;
