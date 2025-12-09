# PRODUCT_DEFINITION

**PRODUCT_NAME**: "廣告文案靈感庫 (Ad Copy Inspiration Library)"
**GOAL**: "將內容創作者的文案生成效率提升 30%。"
**BACKGROUND**: "創造一個方便內容創作者的靈感庫，具本土化優勢。目前的目標受眾為電商小編、專案廣告投手、獨立開發者。"

**UNIQUE_VALUE_PROPOSITION**:
- "分類細緻的文案標籤。"
- "提供點擊率 (CTR) 數據參考，幫助優化文案效果。"

**DATA_SOURCE**:
- "AI 現場生成文案。"
- "外部 CTR 數據庫 (作為工具調用對象)。"

## LAYERED_CONTEXT_ARCHITECTURE

### 領域上下文 (DOMAIN_CONTEXT)
- **INDUSTRY_FOCUS**: "內容行銷與數位廣告 (通用型)"
- **LEGAL_CONSTRAINT_SCOPE**: "由於產品是通用型，需遵循**最嚴格**的內容安全護欄，避免跨領域的法律（如醫療、金融）或倫理風險。"

### 組織上下文 (ORGANIZATIONAL_CONTEXT)
- **LLM_MODEL_SELECTION**: "未指定，由 AI 代理選擇最適合的雲端服務模型 (e.g., Gemini/GPT-4) 以滿足性能要求。"
- **TECHNOLOGY_STACK_CONSTRAINT**: "無硬性技術棧限制。"
- **BRAND_TONE**: "專業、引人入勝、符合目標受眾 (電商小編、廣告投手) 的語氣。"

### 專案上下文 (PROJECT_CONTEXT)
- **CORE_DEPENDENCY**:
  - "外部 CTR 數據庫 (用於文案優化與標籤生成)。"
- **HIGH_LEVEL_MILESTONES**:
  - "達成內容創作者文案生成效率提升 30% 的目標。"
  - "成功整合外部 CTR 數據庫，實現文案的數據驅動生成。"

### 任務上下文 (TASK_CONTEXT)
- **CORE_FEATURES_REQUIRED**:
  - "卡片式佈局顯示文案。"
  - "每張卡片有『複製』按鈕。"
  - "上方有搜尋列 (Search Bar) 和標籤篩選 (Tag Filter)。"
- **USER_STORIES**:
  - **AS_A**: "電商小編"
    - **I_WANT**: "搜尋列和複製按鈕"
    - **SO_THAT**: "找出適合目標產品的文案。"
  - **AS_A**: "專業廣告投手"
    - **I_WANT**: "標籤篩選"
    - **SO_THAT**: "找出適合目標產品的關鍵字。"

## NON_FUNCTIONAL_REQUIREMENTS_LLM

### 性能與延遲 (Performance & Latency)
- **PERFORMANCE_METRICS**:
  - **FAST_MODE** (適用於快速生成或預覽):
    - P50_TIME_TO_FIRST_TOKEN_TTFT_MS: 500 # 毫秒 (ms)
    - P95_END_TO_END_LATENCY_S: 2.0 # 秒 (s) for 100 tokens
  - **PLAN_MODE** (適用於深度優化或多步驟生成):
    - P95_END_TO_END_LATENCY_S: 30 # 秒 (s) for 100 tokens

### 成本與資源 (Cost & Resource)
- **RESOURCE_CONSTRAINTS**:
  - MAX_PROMPT_TOKENS: 500
  - MAX_COMPLETION_TOKENS: 100
  - HARDWARE_REQUIREMENT: "NONE (使用雲端 LLM 服務)"

### 魯棒性 (Robustness)
- **ROBUSTNESS**:
  - PROMPT_VARIATION_CONSISTENCY_SCORE_5_0: 5.0 # 文案風格/主題一致性分數

### 安全與倫理 (Safety & Ethics)
- **SAFETY_AND_ETHICS**:
  - MAX_HALLUCINATION_RATE_PERCENT: 1 # %
  - **BIAS_TOXICITY_DETECTION_STANDARD**:
    - REQUIRED: TRUE
    - STANDARDS: "確保生成的文案不含性別、種族、宗教或政治偏見，且不能含有攻擊性、煽動暴力或不雅的內容，以避免法律和品牌風險。"

## QUANTIFIABLE_ACCEPTANCE_CRITERIA

1. **答案相關性**
   - ANSWER_RELEVANCY_SCORE_MIN_5_0: 3.0

2. **任務完成度**
   - TASK_COMPLETION_RATE_PERCENT: 99

3. **工具調用正確性** (重點針對 CTR 數據庫)
   - TOOL_CALL_CORRECTNESS_RATE_PERCENT: 75

4. **錯誤率**
   - MAX_ERROR_RATE_PERCENT: 1
