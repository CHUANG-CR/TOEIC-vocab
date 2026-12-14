# TOEIC-vocab

* **資料來源**：[https://huggingface.co/datasets/kknono668/toeic-vocab-tw/tree/main](https://huggingface.co/datasets/kknono668/toeic-vocab-tw/tree/main)
* **資料來源**：[kknono668/toeic-vocab-tw](https://huggingface.co/datasets/kknono668/toeic-vocab-tw)（原作者：`kknono668`，採用 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.zh-hant) 授權，本專案經整理與部分修正）

---

## 📁 專案結構說明

```text
TOEIC-vocab/
├── index.html                   # 網頁主頁面
├── README.md                    # 專案說明文件
├── Assets/                      # 網頁靜態資源
│   ├── script.js                # 互動與資料篩選邏輯
│   └── style.css                # 網頁樣式表
├── Data/                        # 整合後的網頁資料來源
│   └── toeic_vocabulary.json    # 供前端讀取的完整單字庫 JSON
└── Wordlists/                   # 依商業情境與重要度分類的原始單字表 (共 15 類)
    ├── communication/           # 溝通互動
    │   ├── 01-5star-essential.csv   # ★★★★★ 核心必考
    │   ├── 02-4star-core.csv        # ★★★★☆ 重要常用
    │   ├── 03-3star-advanced.csv    # ★★★☆☆ 進階字彙
    │   └── 04-1to2star-rare.csv     # ★☆☆☆☆ 補充冷門
    ├── customer-service/        # 客戶服務
    ├── finance-accounting/      # 金融與會計
    ├── general-professional/    # 一般專業
    ├── hospitality-dining/      # 住宿與餐飲
    ├── human-resources/         # 人力資源
    ├── legal-compliance-safety/ # 法務合規與安全
    ├── marketing-sales/         # 行銷與銷售
    ├── meetings-presentations/  # 會議與簡報
    ├── office-daily/            # 辦公日常
    ├── operations-management/   # 營運管理
    ├── property-real-estate/    # 物業與不動產
    ├── purchasing-logistics/    # 採購與物流
    ├── technology-support/      # 科技與技術支援
    └── travel-transportation/   # 旅遊與交通
```

### 說明
* **`index.html` & `Assets/`**：負責多益單字網頁的介面呈現與搜尋/篩選功能。
* **`Data/toeic_vocabulary.json`**：將所有分類彙整後的結構化資料，供網頁直接載入。
* **`Wordlists/`**：依 15 個職場主題分類的原始 `.csv` 單字檔，每個主題皆依考頻星等（1★～5★）拆分為 4 個等級檔案（註：`customer-service` 目前包含 3★～5★ 檔案）。

---

## 🗂️ `Wordlists/` 商務主題資料夾導覽（點擊直接開啟）

| 資料夾連結 | 對應商務主題 | 內容涵蓋情境 |
| :--- | :--- | :--- |
| [`communication`](./Wordlists/communication) | 溝通互動 | 商務書信、電子郵件、電話溝通與協商討論 |
| [`customer-service`](./Wordlists/customer-service) | 客戶服務 | 售後支援、客訴處理、產品保固與服務諮詢 |
| [`finance-accounting`](./Wordlists/finance-accounting) | 金融與會計 | 財務報表、預算編列、銀行業務、投資與稅務 |
| [`general-professional`](./Wordlists/general-professional) | 一般專業 | 通用商務與職場核心高頻詞彙 |
| [`hospitality-dining`](./Wordlists/hospitality-dining) | 住宿與餐飲 | 飯店住宿、商務宴請、餐廳訂位與餐飲服務 |
| [`human-resources`](./Wordlists/human-resources) | 人力資源 | 招募面試、薪資福利、員工培訓與績效考核 |
| [`legal-compliance-safety`](./Wordlists/legal-compliance-safety) | 法務合規與安全 | 商業合約、智慧財產、法規遵循與職場安全規範 |
| [`marketing-sales`](./Wordlists/marketing-sales) | 行銷與銷售 | 市場調查、廣告推廣、產品定價與業務開發 |
| [`meetings-presentations`](./Wordlists/meetings-presentations) | 會議與簡報 | 會議議程、報告發表、圖表分析與決議紀錄 |
| [`office-daily`](./Wordlists/office-daily) | 辦公日常 | 辦公室設備、日常行政、文書與工作流程 |
| [`operations-management`](./Wordlists/operations-management) | 營運管理 | 公司經營、策略規劃、專案管理與企業發展 |
| [`property-real-estate`](./Wordlists/property-real-estate) | 物業與不動產 | 辦公室租賃、房地產買賣、設施維護與空間規劃 |
| [`purchasing-logistics`](./Wordlists/purchasing-logistics) | 採購與物流 | 供應鏈、採購訂單、庫存管理、運輸與報關 |
| [`technology-support`](./Wordlists/technology-support) | 科技與技術支援 | 資訊系統、軟硬體維護、網路通訊與技術故障排除 |
| [`travel-transportation`](./Wordlists/travel-transportation) | 旅遊與交通 | 商務出差、航班訂位、大眾運輸與行程安排 |

---

## ⭐ 子檔案分級說明（每個主題資料夾內部）

每個主題資料夾內皆依重要度星級分為 4 個 CSV 檔案（註：`customer-service` 僅收錄 3★～5★ 字彙，故僅有 `01` 至 `03` 檔案）：

* `01-5star-essential.csv`：**5 星超高頻核心字**（基礎且最常考的職場必備單字）
* `02-4star-core.csv`：**4 星高頻核心字**（突破 600～750 分的關鍵詞彙）
* `03-3star-advanced.csv`：**3 星進階補強字**（衝刺 750～850 分的實用詞彙）
* `04-1to2star-rare.csv`：**1～2 星冷門高難字**（900 分以上滿分向字彙，可最後再看）

---

## 📊 CSV 表格欄位說明

| 欄位名稱 | 說明 |
| :--- | :--- |
| `id` | 該分級內的單字流水編號 |
| `word` | 英文單字 |
| `pos` | 詞性（如 `noun`, `verb`, `adjective`, `adverb`） |
| `stars` | 重要度星級（`1`～`5`） |
| `score_range` | 對應多益分數區間 |
| `definition_zh` | 繁體中文釋義 |
| `example_en` | 商務情境英文例句 |
| `example_zh` | 例句繁體中文翻譯 |
