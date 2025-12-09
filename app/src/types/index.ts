import { Timestamp } from 'firebase/firestore';

// User Document - 儲存在 users 集合
export interface UserDocument {
    uid: string;              // Firebase Auth UID (Document ID)
    email: string;
    displayName: string;
    photoURL?: string;
    createdAt: Timestamp;

    // 針對 PRD 中的目標受眾角色
    role: 'editor' | 'advertiser' | 'developer' | 'general';

    // 使用者偏好 (可預填下次的輸入框)
    preferences: {
        defaultTone: string;    // e.g., "Professional", "Humorous"
        defaultMode: 'fast' | 'plan'; // 對應 PRD 的性能模式
    };

    // 統計數據 (可選，用於顯示 Dashboard)
    stats: {
        totalGenerations: number;
        totalSavedCards: number;
    };
}

// Generation Document - 儲存在 generations 集合
export interface GenerationDocument {
    id: string;               // Auto-generated ID
    userId: string;           // 關聯到 users 集合
    createdAt: Timestamp;

    // 1. 輸入變數 (User Inputs - 來自前端表單)
    inputs: {
        productName: string;    // e.g., "美白牙膏"
        targetAudience: string; // e.g., "上班族女性"
        tone: string;
        features: string;       // 產品特點
    };

    // 2. 系統參數 (NFRs & Context)
    mode: 'fast' | 'plan';    // 記錄是用哪種模式生成的 (對應 TtFT/Latency)

    // 3. 成本監控 (對應 NFR 成本需求)
    usage: {
        promptTokens: number;
        completionTokens: number;
        totalTokens: number;
    };

    // 4. 狀態與錯誤處理
    status: 'processing' | 'completed' | 'failed';
    errorMessage?: string;    // 若失敗，記錄錯誤訊息 (對應 NFR 錯誤率 < 1%)
}

// Ad Card Document - 儲存在 adCards 集合
export interface AdCardDocument {
    id: string;               // Auto-generated ID
    generationId: string;     // 關聯回 generations 集合 (知道是哪次請求生成的)
    userId: string;           // 擁有者 ID (用於權限控制)
    createdAt: Timestamp;

    // 文案內容 (Display Content)
    content: {
        headline: string;       // 標題 (e.g., "限時3天！")
        body: string;           // 內文 (限制 100 tokens)
    };

    // 標籤與搜尋 (Search & Filter)
    // 這些欄位直接支援 PRD 的 "上方搜尋列和標籤篩選"
    tags: string[];           // e.g., ["高CTR", "急迫感", "牙膏", "特價"]
    keywords: string[];       // 用於全文搜尋的關鍵字索引 (Search Index)

    // 數據與指標 (Data & Metrics)
    metrics: {
        predictedCtrLabel: 'High' | 'Medium' | 'Low'; // AI 預估的 CTR 等級
        copyCount: number;      // 使用者點擊「複製」按鈕的次數 (追蹤實用度)
    };

    // 使用者互動
    isSaved: boolean;         // 使用者是否收藏了這張卡片
    isArchived: boolean;      // 是否隱藏/刪除
}
