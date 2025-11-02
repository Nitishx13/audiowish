# WhisperLink Setup Instructions

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Firebase Configuration

#### Create Firebase Project:
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add project" and follow the steps
3. Once created, click on the web icon (</>) to add a web app
4. Copy the Firebase configuration

#### Enable Firebase Services:
1. **Firestore Database**:
   - Go to "Firestore Database" in the left menu
   - Click "Create database"
   - Start in **production mode**
   - Choose a location close to your users

2. **Storage**:
   - Go to "Storage" in the left menu
   - Click "Get started"
   - Start in **production mode**

#### Set Up Security Rules:

**Firestore Rules** (allow public read/write for demo):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /audios/{audioId} {
      allow read: if true;
      allow write: if true;
    }
  }
}
```

**Storage Rules** (allow public read/write for demo):
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /audios/{allPaths=**} {
      allow read: if true;
      allow write: if true;
    }
  }
}
```

⚠️ **Note**: These rules allow public access for demo purposes. For production, implement proper authentication and validation.

### 3. Environment Variables

Copy `.env.example` to `.env` and fill in your Firebase credentials:

```bash
cp .env.example .env
```

Then edit `.env` with your Firebase config:
```
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
VITE_APP_URL=http://localhost:3000
```

### 4. Run Development Server
```bash
npm run dev
```

The app will open at `http://localhost:3000`

### 5. Build for Production
```bash
npm run build
```

## 📱 Features

- ✅ Record audio using microphone
- ✅ Upload audio files (.mp3, .wav, .webm, .ogg)
- ✅ Generate shareable links
- ✅ Beautiful audio player
- ✅ WhatsApp share integration
- ✅ Reply functionality
- ✅ Mobile-responsive design
- ✅ Love-themed UI with gradients

## 🎨 Tech Stack

- React 18
- Vite
- Tailwind CSS
- Firebase (Firestore + Storage)
- React Router
- Lucide Icons

## 🌐 Deployment

### Deploy to Vercel:
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Add environment variables in Vercel dashboard
4. Update `VITE_APP_URL` to your Vercel URL

### Deploy to Netlify:
1. Build: `npm run build`
2. Deploy `dist` folder
3. Add environment variables in Netlify dashboard
4. Add redirect rule for SPA (already configured in `vercel.json`)

## 🔧 Troubleshooting

### Microphone not working:
- Ensure you're using HTTPS (or localhost)
- Grant microphone permissions in browser
- Check browser console for errors

### Firebase errors:
- Verify all environment variables are set correctly
- Check Firebase console for service status
- Ensure Firestore and Storage are enabled

### Audio not playing:
- Check browser console for CORS errors
- Verify Firebase Storage rules allow public read
- Ensure audio URL is accessible

## 📝 Notes

- The app uses WebM format for recordings (widely supported)
- Uploaded files can be MP3, WAV, WebM, or OGG
- Links are permanent (until you delete from Firebase)
- No authentication required (public sharing)

---

Made with ❤️ for sharing love through voice
