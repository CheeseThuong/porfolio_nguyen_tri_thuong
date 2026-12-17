# PORTFOLIO AUDIT — `nguyentrithuong.cv`

- **Ngày kiểm toán:** 2026-12-16
- **Mục tiêu vị trí:** AI/ML Engineer (Speech, NLP/RAG, Applied AI)
- **Ngôn ngữ hiển thị mục tiêu:** Song ngữ Việt – Anh (hiện tại chỉ có Tiếng Việt)
- **Phạm vi quét:** Toàn bộ 40 thư mục trong `D:\Projects` (read-only) đối chiếu với mã nguồn hiện tại của `d:\Projects\Portfolio_nguyen_tri_thuong`.
- **Nguyên tắc kiểm chứng:** Mọi tech stack, kiến trúc và chỉ số định lượng đều trích xuất trực tiếp từ mã nguồn, README, test report và evaluation log thực tế. Không đọc secret/dataset nhạy cảm.

---

## 1. Phân hạng toàn bộ dự án trong `D:\Projects`

### Tier 1 — Flagship (Ưu tiên hiển thị nổi bật trên `Selected Work`)

| # | Dự án & Thư mục nguồn | Phân loại | Tech stack thực tế | Chỉ số / Bằng chứng định lượng (trích từ repo) | Trạng thái & Cờ bảo mật |
|---|---|---|---|---|---|
| 1 | **VietASR Pro** (`Do_an_tri_tue_nhan_tao` · `CheeseThuong/Vietnamese-asr`) | Speech Recognition / Deep Learning | Python, PyTorch, Hugging Face Transformers/Datasets, Wav2Vec 2.0 (CTC), Librosa, JiWER, Flask, FastAPI, Uvicorn, ONNX/Quantization | **Best WER 13.31%** tại step 15,000 trên VIVOS (~15h) + VLSP 2020/`viet_bud500` (`audio_stats.json`: 12,420 mẫu); cải thiện 2.26 điểm % so với step 1,000 (15.57%), kèm phân tích ca thất bại 100% WER trên CPU. | Completed / Research · **Public an toàn** |
| 2 | **TBD RAG Chatbot** (`a3_emergin_technologies/tbd-rag-chatbot` · `CheeseThuong/TBD-RAG-Chatbot`) | Applied NLP / RAG System | Python, FastAPI, ChromaDB, Google GenAI (`gemini-embedding-001`), Grok + Ollama (`qwen3:8b`) LLM Router, scikit-learn, React 18, TypeScript, Vite | Query-Understanding **v6** (11 lớp, train 29,118 mẫu, ~1.96 ms/câu): **90.00%** trên Challenge-300 (vs 52.33% heuristic v1), **99.27%** trên Situational-10k holdout (1,500 câu), **98.58%** Context-5k holdout, **32/37** ca đổi chủ đề; corpus offline **14,903 chunks** từ 369 văn bản. | Completed / Local-first Prototype · **Public an toàn** |
| 3 | **Chu Dịch Thư Viện — Cross-Lingual Hybrid RAG & Local AI** (`kinh_dich` · `CheeseThuong/Interpretation-of-the-I-Ching`) | Cross-Lingual RAG & Local AI | React 19, TypeScript, Vite 8, Tailwind v4, Vitest, Ollama (`qwen3:8b`, `qwen3-embedding:0.6b` 1024d), `@mlc-ai/web-llm`, `@huggingface/transformers`, Zod, SSE | Hybrid RRF (BM25 + Dense Vector) trên **36,443 chunks**: **97.22% Hit@10** (**91.67% Hit@5**, nDCG@10 **0.7674**, 100% Domain Routing, 0% Tarot Leakage) trên Holdout-50; **94.44% Hit@10 / MRR 0.8704** (V3) trên Eval-120; **208/208 tests PASS** (gồm 5,110 property charts); `0/314` remote API leaks. | Completed / Local AI PWA · **Public an toàn** |
| 4 | **Dealership Operations & Hybrid RAG / Safe Text-to-SQL Assistant** (`thuc_tap/project_thuc_tap` & `chatbot_ban_xe/chatbot_phuc_vu_ban_xe_may`) | Enterprise AI / RAG + Text-to-SQL | **V1 (Internship):** Python, Flask, MariaDB 10.4, `sqlglot` AST validator, Groq, RBAC, MySQL→Excel worker. **V2:** FastAPI, PostgreSQL 17 + `pgvector`, `fastembed`, Ollama `qwen3:8b`, scikit-learn, React 19, TypeScript, Docker Compose | **V1:** **415 passed pytest** (5 skipped offline LLM), **200/200 (100%)** intent/route/SQL-plan baseline. **V2:** **306/306** unified GD6+GD7 regression tests, **10/10** TC021–TC030 acceptance cases (lưu ý bản V2 đang ở giai đoạn nghiệm thu nội bộ, chưa public). | Internship / Capstone · **Cần ẩn danh NDA** (bỏ tên doanh nghiệp/đại lý cụ thể, dùng dữ liệu mô phỏng, không gắn link repo private) |
| 5 | **Responsible AI — Model Fairness & Explainability Monitor** (`HỆ THỐNG MMonitor...`) | Responsible AI / ML Governance | Python, scikit-learn, Jupyter Notebook, Model Card, SHA-256 verification | Random Forest trên UCI Adult Income: **Accuracy 0.8696**, **F1 0.6882**, **ROC-AUC 0.9217**; threshold tuning giảm **TPR gap theo giới tính từ 0.0958 xuống 0.0264** (~72.4% giảm chênh lệch). | Completed / Academic Prototype · **Cần xác nhận repo public** (hoặc trình bày dạng case study không link repo) |

### Tier 2 — Supporting (Đưa vào Kho dự án / Archive có chọn lọc)

| # | Dự án & Thư mục nguồn | Phân loại | Tech stack & Bằng chứng tóm tắt | Ghi chú đề xuất |
|---|---|---|---|---|
| 1 | **Sentiment Analysis: RNN vs. LSTM vs. BERT** (`học sâu 2/de_tai_cuoi_ky` · `sentiment-analysis-rnn-lstm-bert`) | Deep Learning / NLP | PyTorch, Hugging Face, IMDB 49,582 samples (34,707/7,437/7,438): RNN **77.95%** (F1 0.7810), LSTM **86.10%** (F1 0.8591), BERT **89.23%** (F1 0.8949). | Chuyển từ Featured xuống Tier 2 + bổ sung bảng metric thật từ `final_summary.txt`. |
| 2 | **Retail Customer Analytics & Recommendation** (`a3_hoc_may_va_khai_pha_du_lieu`) | Data Mining / ML | Python, scikit-learn, `mlxtend` (FP-Growth), K-Means (4 cụm RFM), Random Forest (93.73% acc trên 718 mẫu test) trên 525,461 giao dịch Kaggle Online Retail. | Mới phát hiện — nên thêm vào Archive (`Machine Learning`). |
| 3 | **CartPole-v1 Tabular Q-Learning** (`LAB04_CartPole_Qlearning_deliverables`) | Reinforcement Learning | Python, Gymnasium, NumPy; 2,000 episodes/agent; `C_slow_exploration` đạt **494.45 ± 24.82** mean reward (95% đạt max 500, gấp **18.4×** random baseline 26.80). | Mới phát hiện — nên thêm vào Archive (`Machine Learning`). |
| 4 | **U-Net Segmentation & Transfer Learning** (`học sâu 2`) | Computer Vision | PyTorch/Keras; U-Net Oxford-IIIT Pet (Combined BCE+Dice Loss đạt Val Dice **0.9069** ở epoch 19) và ResNet18/VGG16 trên CIFAR-10. | Tùy chọn đưa vào Archive nếu muốn có thêm bằng chứng CV. |
| 5 | **Fish Pond Water Level Prediction** (`Project Dự đoán mực nước...` · `Predicting-water-levels-using-Linear-Regression`) | Machine Learning | Python, scikit-learn (Linear, Ridge, Polynomial Regression), Streamlit, 800 simulated samples. | Hạ từ Featured xuống Archive (vì là dataset mô phỏng nhỏ). |
| 6 | **BotChat Support Students TBD** (`Bài tập A3...` · `BotChat-Support-Students-TBD`) | NLP Retrieval | Python, TF-IDF, Cosine Similarity, NLTK, pandas, Tkinter. | Giữ nguyên ở Archive (`Speech & NLP`). |
| 7 | **TBD Bank** (`TBDBank` · `TBD-Bank`) | Full-stack Systems | ASP.NET Core 9, Entity Framework Core, Identity, Clean Architecture. | Giữ nguyên ở Archive (`Full-stack Systems`). |
| 8 | **KPI Grading System** (`KPI-GRADING-SYSTEM`) | Full-stack Systems | Node.js, Express, MongoDB, EJS, Chart.js. | Giữ nguyên ở Archive (`Full-stack Systems`). |
| 9 | **Flask CI/CD App & GitHub Actions Lab** (`CI_CD`, `lab CI_CD` · `flask-cicd-app`, `student-github-actions-lab`) | DevOps & Labs | Flask, pytest, Docker, GitHub Actions, Docker Hub, Node.js, Jest. | Giữ lại 2 lab có README/pipeline rõ; **loại bỏ** `student-docker-devops-lab` vì đang để `stack: []` và `"Chưa mô tả sâu"`. |
| 10 | **Big Data ETL Benchmark (NYC Taxi)** (`Big Data Systems`) | Data Engineering | Python, pandas, DuckDB, Polars, PyArrow (`yellow_tripdata_2024-01.parquet`; DuckDB aggregation 0.065s vs pandas 0.116s). | Tùy chọn đưa vào Archive nếu muốn thể hiện xử lý Parquet/ETL. |
| 11 | **Client / Web Production Projects** (`Ellamy_Nails`, `qnailsummerwood-main`, `nt-web-solutions`, `travel_plan`) | Applied Web (tùy chọn) | `Ellamy_Nails`: React 19, Vite, Tailwind v4, Firebase, Motion, `@google/genai`; `nt-web-solutions`: multi-page static HTML/CSS/JS; `qnailsummerwood-main`: Vanilla JS + Firebase (chưa hoàn tất kết nối); `travel_plan`: Next.js 16 + Three.js + Supabase (early preview G3). | **Khuyến nghị cân nhắc:** Không đưa lên Tier 1 để tránh loãng định vị AI/ML Engineer; chỉ đưa `Ellamy_Nails` hoặc `nt-web-solutions` vào Tier 2 nếu bạn muốn thể hiện kinh nghiệm làm web thực tế và có quyền công khai. |
| 12 | **ForgeOps Aegis** (`tools_bug/ForgeOps-Aegis`) | Systems / Security Tooling | Pure Rust (0 external crates), 152-byte binary journal, open-addressing hash index, SplitMix64 trace, SHA-256 provenance. | **Cần ẩn danh nếu dùng:** Có tên target bug bounty (`coinbase-tier0`, `v4lend`) và README ghi chưa chạy `cargo test` trên máy tạo gói. |

### Tier 3 — Skip (Loại bỏ khỏi Portfolio)

- **Trùng lặp / bản cũ / hỏng git:** `do_an_ttnt_2` (bản tiền thân của `TBD-RAG-Chatbot`), `do_an_ttnt_2_wrong_git_20260726_153637`, `Dự đoán mực nước...` (bản notebook trùng), `LAB 05 – AI Ethics & Responsible AI` (tiền thân của `HỆ THỐNG MMonitor...`), `LAB4`, `thực hành a3`, `student-docker-devops-lab`.
- **Bài tập nhỏ / sơ khai / chưa hoàn thiện:** `a2_hoc_may_khai_pha_du_liẹu` (chỉ có `.docx`), `Hello world`, `Giay_khen_web`, `Học sâu`, `Advanced Machine Learning`, `chatbot_CLI_basic` (CSV eval có nhiều `[Model returned an empty response]`), `tien_viet_thuc_hanh`, `google_form_direct_filler_source`.
- **Không phù hợp / Bên thứ ba / Rủi ro:**
  - `xác suất thống kê` ("Tài Xỉu Analytics Pro v2"): **Khuyến nghị loại bỏ tuyệt đối** vì nội dung phân tích trò chơi cờ bạc/tài xỉu gây bất lợi lớn với nhà tuyển dụng.
  - `bug-bounty-sources` (`IPOR`), `SecurityResearch` (`v4lend-pinned`), `portfolio_quoc_an` (portfolio của người khác), `Claude cli` (công cụ local chứa file key cấu hình — không đụng vào).

---

## 2. Gap Analysis: Hiện tại trên `nguyentrithuong.cv` vs. Đề xuất nâng cấp

| Hạng mục | Hiện tại trên `nguyentrithuong.cv` | Lỗ hổng phát hiện từ mã nguồn | Đề xuất cập nhật (Giai đoạn 2) |
|---|---|---|---|
| **Ngôn ngữ hiển thị** | Chỉ có Tiếng Việt (`<html lang="vi">`), label hard-code trong `index.html`, `projects.js`, `contact.js`. | Chưa đáp ứng yêu cầu **Song ngữ Việt – Anh** cho cả nhà tuyển dụng trong nước và quốc tế. | Thêm bộ chuyển đổi ngôn ngữ `VI / EN` ngay trên navbar (không dùng `localStorage theme`, giữ nguyên 1 light theme theo `AGENTS.md`), dịch đồng bộ toàn bộ UI, projects, navigation, form validation & aria-labels. |
| **Danh sách Dự án nổi bật (Tier 1)** | 4/5 dự án là `VietASR Pro`, `TBD RAG Chatbot`, `Sentiment Analysis`, `Fish Pond`, `I Ching` (mock/TODO). | 1) `I Ching` bị mô tả sai/lỗi thời (thực tế đã là Hybrid RRF RAG 36,443 chunks + 208 tests). 2) Thiếu dự án thực tập **Hybrid RAG + Safe Text-to-SQL** (`415 pytest`, `sqlglot`, `pgvector`). 3) Thiếu **Responsible AI Fairness** (`ROC-AUC 0.9217`, giảm TPR gap 72.4%). 4) `Fish Pond` & `Sentiment` còn thiếu/yếu về quy mô hoặc chưa show metric thật. | Thay 5 dự án Tier 1 thành: **1. VietASR Pro**, **2. TBD RAG Chatbot (v6 metrics)**, **3. Chu Dịch Thư Viện (Cross-Lingual Hybrid RAG & Local AI)**, **4. Dealership Hybrid RAG & Safe Text-to-SQL (ẩn danh NDA)**, **5. Responsible AI Fairness Monitor**. Đưa `Sentiment (kèm metric BERT 89.23%)`, `Retail Analytics`, `CartPole RL`, `Fish Pond` xuống Tier 2 Archive. |
| **Dữ liệu lỗi thời / Placeholder** | `student-docker-devops-lab` có `stack: []` và tag `"Chưa mô tả sâu"`; `TBD RAG Chatbot` chưa ghi số liệu v6 (90% Challenge-300, 99.27% Situational-10k). | Để tag `"Chưa mô tả sâu"` trên portfolio live làm giảm độ chỉn chu kỹ thuật; bỏ sót các con số benchmark mạnh nhất vừa đạt được. | Xóa `student-docker-devops-lab`, cập nhật metric đã xác minh cho `TBD RAG Chatbot`, `Interpretation of the I Ching`, `Sentiment Analysis`, và thêm các dự án ML/RL mới. |
| **Kỹ năng & Năng lực (`#expertise` & Hero Snapshot)** | Hero chỉ ghi `PyTorch, Hugging Face, Flask/FastAPI`; `#expertise` chia 3 khối theo tên repo cũ, thiếu nhiều kỹ năng lõi đã dùng trong code. | Thiếu **Vector DB (`pgvector`, `ChromaDB`)**, **Hybrid Retrieval (BM25 + Dense RRF)**, **Safe Text-to-SQL (`sqlglot`)**, **Local LLM (`Ollama/Qwen3`, `WebGPU`)**, **PostgreSQL / MariaDB**, **Evaluation & Fairness**, **Playwright / pytest / Vitest**. | Tổ chức lại `#expertise` thành 3–4 nhóm năng lực AI/ML Engineering mạch lạc (Speech & ASR, RAG & Applied NLP, ML/Fairness & Modeling, Backend AI & Verification) gắn trực tiếp với bằng chứng dự án và tech stack thật. |
| **Bio / Experience & Timeline (`#about`)** | Chỉ có 2 cột "Hướng phát triển" và "Thông tin học tập"; footer ghi `"AI/ML developer in training"`. | Chưa thể hiện **kinh nghiệm thực tập 12 tuần** xây dựng hệ thống AI nội bộ (`thuc_tap`) và lộ trình phát triển từ ML/DL đến hệ thống RAG/Text-to-SQL có test suite tự động. | Nâng cấp phần `#about` bổ sung **Experience / Timeline** ngắn gọn, trung thực (AI/ML Engineer Intern – 12 tuần xây dựng hệ thống RAG & Text-to-SQL có RBAC & 415 pytest; ĐH Thái Bình Dương – Ngành Trí tuệ nhân tạo). Điều chỉnh title/footer chuyên nghiệp hơn (`AI/ML Engineer`). |
| **SEO, OpenGraph & Structured Data** | `og:image` và `twitter:image` dùng relative path `images/avatar.jpg`; thiếu `canonical`, `og:url`, `JSON-LD`. | Link ảnh tương đối có thể không parse chuẩn trên một số crawler mạng xã hội; thiếu schema `Person` cho tìm kiếm tên Nguyễn Trí Thượng. | Chuẩn hóa URL tuyệt đối `https://nguyentrithuong.cv/...`, thêm `<link rel="canonical">`, `og:url`, `og:locale` (`vi_VN` / `en_US`), và `<script type="application/ld+json">` schema `Person`. |

---

## 3. Đề xuất cấu trúc nội dung mới cho từng dự án Tier 1 (Song ngữ VI / EN)

1. **VietASR Pro** (`Speech & NLP`)
   - **Bài toán:** Xây dựng pipeline nhận dạng tiếng nói tiếng Việt (6 thanh điệu, đa phương ngữ) từ huấn luyện mô hình đến triển khai Web/API.
   - **Kiến trúc & Công nghệ:** Wav2Vec 2.0 base (`CTC`), PyTorch, Hugging Face Transformers/Datasets, Librosa, JiWER, Flask Demo, FastAPI + Uvicorn, ONNX / Dynamic Quantization.
   - **Điểm nhấn kỹ thuật:** Chuẩn hóa audio 16kHz mono và char-level vocabulary 110 tokens; đóng băng Feature Encoder khi fine-tuning; chẩn đoán nguyên nhân thất bại (WER 100% trên CPU/dữ liệu nhỏ) để tối ưu pipeline trên Kaggle GPU.
   - **Kết quả & Link:** Best **WER 13.31%** tại 15,000 steps trên VIVOS + VLSP 2020 (`viet_bud500`, 12,420 mẫu) · [GitHub](https://github.com/CheeseThuong/Vietnamese-asr).

2. **TBD RAG Chatbot** (`RAG & AI Applications`)
   - **Bài toán:** Trả lời chính xác câu hỏi tuyển sinh đại học từ văn bản chính thức, xử lý hội thoại nhiều lượt/đổi chủ đề và chống hallucination.
   - **Kiến trúc & Công nghệ:** FastAPI, ChromaDB, Google GenAI (`gemini-embedding-001`), Multi-LLM Fallback Router (Gemini → Grok → Ollama `qwen3:8b`), scikit-learn Query-Understanding & Topic Classifier, React 18 + TypeScript + Vite.
   - **Điểm nhấn kỹ thuật:** Huấn luyện classifier 11 nhãn tích hợp lịch sử 6 lượt hội thoại (`TOPIC_SWITCH`/`CONTINUE`/`NEW`, latency ~1.96 ms/câu); ingest local-first 369 văn bản (14,903 chunks) với trích dẫn nguồn và safe fallback.
   - **Kết quả & Link:** **90.00%** trên bộ Challenge-300 (tăng từ 52.33% heuristic baseline), **99.27%** trên Situational-10k holdout (1,500 câu), **32/37** ca đổi chủ đề · [GitHub](https://github.com/CheeseThuong/TBD-RAG-Chatbot).

3. **Chu Dịch Thư Viện — Cross-Lingual Hybrid RAG & Local AI** (`RAG & AI Applications`)
   - **Bài toán:** Truy xuất chính xác cổ thư Trung–Việt và tính toán các hệ thống lịch pháp/triết học cổ điển hoàn toàn cục bộ, không rò rỉ dữ liệu ra API ngoài.
   - **Kiến trúc & Công nghệ:** React 19, TypeScript, Vite 8, TailwindCSS v4, Ollama (`qwen3:8b`, `qwen3-embedding:0.6b` 1024d), `@mlc-ai/web-llm`, SSE `<think>` streaming parser, Vitest.
   - **Điểm nhấn kỹ thuật:** Hybrid Reciprocal Rank Fusion (BM25 + Dense Vector 1024d) ánh xạ khái niệm Việt ↔ Hán giản/phồn trên 36,443 chunks; kiến trúc offline PWA với 4 gói tri thức tĩnh kiểm tra SHA-256.
   - **Kết quả & Link:** **97.22% Hit Rate@10** (**91.67% Hit@5**, nDCG@10 **0.7674**, 0% leakage) trên Holdout-50; **208/208 automated tests PASS** (gồm 5,110 property-based charts) · [GitHub](https://github.com/CheeseThuong/Interpretation-of-the-I-Ching).

4. **Dealership Operations & Hybrid RAG / Safe Text-to-SQL Assistant** *(Đề xuất ẩn danh từ đồ án thực tập)* (`RAG & AI Applications` / `Enterprise AI`)
   - **Bài toán:** Tự động hóa tra cứu tồn kho, giá sản phẩm, tài liệu nội bộ và nhập liệu qua hội thoại tiếng Việt kèm kiểm soát phân quyền nghiêm ngặt (RBAC).
   - **Kiến trúc & Công nghệ:** Phiên bản Web Portal (Flask, MariaDB 10.4, `sqlglot` AST validator, Groq, outbox worker MySQL→Excel) và phiên bản nâng cấp (FastAPI, PostgreSQL 17 + `pgvector`, `fastembed`, Ollama `qwen3:8b`, scikit-learn Intent Classifier, React 19 + TypeScript, Docker Compose).
   - **Điểm nhấn kỹ thuật:** Chặn SQL injection/mutation bằng AST whitelist (`sqlglot`) + account read-only (`chatbot_ro`); luồng preview → confirm → idempotent two-target sync có khóa advisory & rollback an toàn.
   - **Kết quả & Link:** **415 passed pytest** & **200/200 (100%)** AI routing baseline (bản Flask/MariaDB); **306/306** regression tests & **10/10** acceptance cases (bản FastAPI/pgvector) · *Private / Anonymized Case Study*.

5. **Responsible AI — Model Fairness & Explainability Monitor** (`Machine Learning`)
   - **Bài toán:** Giám sát, đo lường thiên kiến (bias) theo thuộc tính nhạy cảm và nâng cao tính giải thích cho mô hình phân loại thu nhập (UCI Adult Income).
   - **Kiến trúc & Công nghệ:** Python, scikit-learn (Random Forest + Reweighting + Threshold Tuning), Jupyter Notebook, Model Card, SHA-256 artifact manifest.
   - **Điểm nhấn kỹ thuật:** Xây dựng pipeline kiểm toán công bằng nhóm (TPR/FPR gap theo giới tính) kèm quy trình hiệu chỉnh ngưỡng phân loại và tài liệu Model Card minh bạch giới hạn sử dụng.
   - **Kết quả & Link:** **Accuracy 0.8696**, **F1 0.6882**, **ROC-AUC 0.9217**; giảm **TPR gap theo giới tính từ 0.0958 xuống 0.0264** (~72.4%) · *Cần xác nhận link repo (hoặc Case Study)*.

---

## 4. Danh sách file dự kiến chỉnh sửa ở Giai đoạn 2

Tuân thủ `AGENTS.md` (giữ nguyên static HTML/CSS/JS, 1 light theme duy nhất, không thêm dependency):
1. `index.html` — Bổ sung nút chuyển đổi ngôn ngữ `VI / EN` trên navbar, metadata/SEO/JSON-LD, cập nhật Hero Snapshot, `#expertise`, `#about` (thêm Experience/Timeline) và toàn bộ nhãn giao diện hỗ trợ song ngữ.
2. `js/data/projects.js` — Cập nhật danh mục dự án Tier 1 & Tier 2 với cấu trúc song ngữ `vi` / `en`, metric có bằng chứng, bỏ `student-docker-devops-lab`.
3. `js/modules/projects.js` — Hỗ trợ render song ngữ, cấu trúc thẻ dự án (*Bài toán → Kiến trúc/Bằng chứng → Kết quả*), bộ lọc cập nhật theo ngôn ngữ đang chọn.
4. `js/modules/i18n.js` *(mới, vanilla JS IIFE)* hoặc tích hợp trong `js/main.js` — Quản lý chuyển đổi ngôn ngữ `VI / EN` (cập nhật DOM `[data-i18n]`, `document.documentElement.lang`, re-render projects & validation messages; **không dùng `localStorage` để giữ tuân thủ tuyệt đối nếu bạn muốn tránh lưu state browser hoặc chỉ dùng cho lang/URL param**).
5. `js/modules/contact.js` & `js/modules/navigation.js` — Hỗ trợ thông báo lỗi/trạng thái song ngữ theo ngôn ngữ đang kích hoạt.
6. `css/style.css` & `css/responsive.css` — Style cho language switcher trên navbar (đạt chuẩn WCAG AA, touch target ≥ 44px), layout timeline/experience và card metric rõ ràng trên mobile/desktop.
7. `docs/PROJECT_CATALOG.md` & `docs/WORK_LOG.md` — Cập nhật danh mục nguồn sự thật và nhật ký Phase 2 theo quy định `AGENTS.md`.

