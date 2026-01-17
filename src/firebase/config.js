import {initializeApp} from 'firebase/app';
import {getAuth}  from 'firebase/auth'
import {getFirestore} from 'firebase/firestore'


const firebaseConfig = {
  apiKey: "AIzaSyBedM9-v5xjYC3N2y3pVOd4VpnYdIQzS-Y",
  authDomain: "first-blog-e30c6.firebaseapp.com",
  projectId: "first-blog-e30c6",
  storageBucket: "first-blog-e30c6.firebasestorage.app",
  messagingSenderId: "606699898306",
  appId: "1:606699898306:web:2758a68df8792017ecc25b"
};

const app = initializeApp(firebaseConfig);
 export const Auth = getAuth(app);
export const  Store = getFirestore(app);