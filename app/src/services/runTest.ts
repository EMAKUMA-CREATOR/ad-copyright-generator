import { db } from './firebase';
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';

async function runTest() {
    console.log('🚀 開始 Firebase 連接測試...');

    try {
        // 1. 測試寫入
        console.log('📝 正在嘗試寫入測試文件...');
        const testCollection = collection(db, 'connection_test');
        const docRef = await addDoc(testCollection, {
            timestamp: new Date(),
            message: 'Hello Firebase!',
            test: true
        });
        console.log('✅ 寫入成功！文件 ID:', docRef.id);

        // 2. 測試讀取
        console.log('📖 正在嘗試讀取文件...');
        const snapshot = await getDocs(testCollection);
        console.log(`✅ 讀取成功！找到 ${snapshot.size} 個文件`);

        // 3. 清理測試數據
        console.log('🧹 正在清理測試數據...');
        await deleteDoc(doc(db, 'connection_test', docRef.id));
        console.log('✅ 清理完成！');

        console.log('🎉🎉🎉 Firebase 連接測試完全成功！ 🎉🎉🎉');
        console.log('您的應用程式現在可以正常使用 Firestore 資料庫了。');

    } catch (error: any) {
        console.error('❌ 測試失敗:', error);
        if (error.code === 'permission-denied') {
            console.error('💡 提示：請檢查 Firestore 規則是否已設置為「測試模式」。');
        } else if (error.code === 'unavailable') {
            console.error('💡 提示：請檢查網路連接或防火牆設置。');
        }
    }
}

runTest();
