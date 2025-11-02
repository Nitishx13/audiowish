# 💕 WhisperLink

A beautiful React app to record, upload, and share love audio messages via WhatsApp.

## Features

- 🎙️ Record or upload audio clips (.mp3, .wav)
- ☁️ Store clips in Firebase Storage
- 🔗 Generate unique shareable links
- 🎵 Beautiful audio player for playback
- 💬 WhatsApp share integration
- 💌 Reply with voice messages
- 📱 Mobile-first responsive design
- 💖 Love-themed UI with gradients

## Tech Stack

- **Frontend**: React + Vite
- **Backend**: Firebase (Firestore + Storage)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Hosting**: Vercel (ready to deploy)

## Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Firebase**:
   - Create a Firebase project at https://console.firebase.google.com
   - Enable Firestore Database
   - Enable Storage
   - Copy `.env.example` to `.env` and add your Firebase config

3. **Run development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## Firebase Setup

1. Go to Firebase Console
2. Create a new project
3. Enable Firestore Database (start in production mode)
4. Enable Storage (start in production mode)
5. Add a web app and copy the config to `.env`

## Deployment

Ready to deploy on Vercel:
```bash
vercel
```

## User Flow

1. User uploads or records a clip → uploads to Firebase
2. Gets shareable link: `whisperlink.app/listen/id12345`
3. Clicks "Share via WhatsApp" → opens WhatsApp with pre-filled message
4. Recipient opens link → listens to message → can record a reply

---

Made with ❤️ for sharing love through voice
