import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// TODO: 請將以下配置替換為您的 Firebase 專案配置
// 您可以在 Firebase Console > Project Settings > Your apps > Web app 中找到這些資訊
const firebaseConfig = {
    apiKey: "AIzaSyCZJk7nXdjwLFtuDAuqg5y8MpUrbeh9tVo",
    authDomain: "coursetest-3b114.firebaseapp.com",
    projectId: "coursetest-3b114",
    storageBucket: "coursetest-3b114.firebasestorage.app",
    messagingSenderId: "748407099144",
    appId: "1:748407099144:web:a187608a5987df0d6126bd",
    measurementId: "G-J8RW6ELSBE"
};

// 初始化 Firebase
const app = initializeApp(firebaseConfig);

// 初始化服務
export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;
