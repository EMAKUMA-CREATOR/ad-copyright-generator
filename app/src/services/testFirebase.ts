// 測試 Firebase 連接
import { db } from './firebase';
import { collection, getDocs } from 'firebase/firestore';

export async function testFirebaseConnection() {
    try {
        console.log('🔍 正在測試 Firebase 連接...');

        // 嘗試讀取 Firestore
        const testCollection = collection(db, 'test');
        const snapshot = await getDocs(testCollection);

        console.log('✅ Firebase 連接成功！');
        console.log(`📊 找到 ${snapshot.size} 個文件`);

        return true;
    } catch (error) {
        console.error('❌ Firebase 連接失敗:', error);
        return false;
    }
}
