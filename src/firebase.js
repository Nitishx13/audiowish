import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDoc, doc, serverTimestamp } from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Upload audio file to Firebase Storage and save metadata to Firestore
export const uploadAudioFile = async (audioBlob, fileName = 'audio.webm') => {
  try {
    // Generate unique ID
    const timestamp = Date.now();
    const uniqueFileName = `${timestamp}_${fileName}`;
    
    // Upload to Firebase Storage
    const storageRef = ref(storage, `audios/${uniqueFileName}`);
    const snapshot = await uploadBytes(storageRef, audioBlob);
    const downloadURL = await getDownloadURL(snapshot.ref);
    
    // Save metadata to Firestore
    const docRef = await addDoc(collection(db, 'audios'), {
      url: downloadURL,
      fileName: uniqueFileName,
      timestamp: serverTimestamp(),
      createdAt: new Date().toISOString()
    });
    
    return {
      id: docRef.id,
      url: downloadURL
    };
  } catch (error) {
    console.error('Error uploading audio:', error);
    throw error;
  }
};

// Get audio data by ID
export const getAudioById = async (audioId) => {
  try {
    const docRef = doc(db, 'audios', audioId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data()
      };
    } else {
      throw new Error('Audio not found');
    }
  } catch (error) {
    console.error('Error fetching audio:', error);
    throw error;
  }
};
