# Project catalog

Catalog này là nguồn nội dung đã xác minh cho portfolio `nguyentrithuong.cv` sau kiểm toán toàn bộ `D:\Projects` (`PORTFOLIO_AUDIT.md`). Mọi số liệu đều trích từ mã nguồn, README hoặc báo cáo thực nghiệm thật.

## Tier 1 — Flagship AI/ML Systems

### 1. VietASR Pro
- Repo: https://github.com/CheeseThuong/Vietnamese-asr
- Vietnamese ASR dùng Wav2Vec 2.0 (CTC), PyTorch, Hugging Face, Flask Demo, FastAPI và ONNX quantization.
- Metric đã xác minh: Best WER **13.31%** tại 15,000 steps trên VIVOS (~15h) + VLSP 2020 / `viet_bud500` (`audio_stats.json`: 12,420 mẫu); giảm 2.26 điểm % so với step 1,000 (15.57%).

### 2. TBD RAG Chatbot & Query-Understanding Engine
- Repo: https://github.com/CheeseThuong/TBD-RAG-Chatbot
- Local-first Hybrid RAG cho tuyển sinh dùng FastAPI, ChromaDB, Multi-LLM Router (Gemini → Grok → Ollama), React 18/TypeScript.
- Metric đã xác minh (`QUERY_MODEL_V6_REPORT.md` & `PROJECT_STATUS.md`): Query-Understanding v6 (11 lớp, train 29,118 mẫu, 1.96 ms/câu) đạt **90.00%** Challenge-300 (vs 52.33% baseline), **99.27%** Situational-10k holdout, **32/37** topic switches; 14,903 chunks.

### 3. Chu Dịch Thư Viện — Cross-Lingual Hybrid RAG & Local AI
- Repo: https://github.com/CheeseThuong/Interpretation-of-the-I-Ching
- Offline PWA tra cứu cổ thư Trung–Việt và lịch pháp cục bộ dùng React 19, TypeScript, Ollama (`qwen3:8b`, `qwen3-embedding:0.6b`), WebGPU (`@mlc-ai/web-llm`), Hybrid RRF (BM25 + Dense Vector).
- Metric đã xác minh (`RAG_EVALUATION_REPORT.md` & `TEST_REPORT.md`): **97.22% Hit@10** (**91.67% Hit@5**, nDCG@10 **0.7674**, 100% Domain Routing, 0% Tarot Leakage) trên Holdout-50 across 36,443 chunks; **208/208 tests PASS** (gồm 5,110 property charts), `0/314` remote API leaks.

### 4. Enterprise Dealership — Hybrid RAG & Safe Text-to-SQL Assistant (NDA Anonymized)
- Trạng thái: **Anonymized Case Study (NDA)** — không gắn link repo private, không nêu tên đại lý/doanh nghiệp.
- Kiến trúc V1 (Flask, MariaDB 10.4, `sqlglot` AST validator, RBAC, MySQL→Excel worker) & V2 (FastAPI, PostgreSQL 17 + `pgvector`, `fastembed`, Ollama `qwen3:8b`, scikit-learn, React 19/TS).
- Metric đã xác minh: **415 passed pytest** & **200/200 (100%)** AI routing baseline (V1); **306/306** unified regression tests & **10/10** acceptance cases (V2).

### 5. Responsible AI — Model Fairness & Explainability Monitor
- Trạng thái: **Research Case Study** (bản phát triển mới nhất chưa gắn repo public; bản lab nền tảng nằm tại `LAB-05-AI-Ethics-Responsible-AI`).
- Kiểm toán thiên kiến trên UCI Adult Income dùng Python, scikit-learn (Random Forest + Reweighting + Threshold Tuning), Model Card, SHA-256 manifest.
- Metric đã xác minh: **Accuracy 0.8696**, **F1 0.6882**, **ROC-AUC 0.9217**; threshold tuning giảm **TPR gap theo giới tính từ 0.0958 xuống 0.0264** (~72.4%).

## Tier 2 — Supporting Archive

6. **Sentiment Analysis: RNN vs. LSTM vs. BERT** (`sentiment-analysis-rnn-lstm-bert`): 49,582 IMDB samples — BERT **89.23% Acc (F1 0.8949)** vs LSTM 86.10%, RNN 77.95%.
7. **Retail Customer Analytics & Recommendation** (`Technical Summary`): 525,461 giao dịch — RFM K-Means (4 cụm), FP-Growth, Random Forest 93.73% Acc.
8. **CartPole-v1 Tabular Q-Learning** (`LAB04-CartPole-Qlearning`): **494.45 ± 24.82** mean eval reward (95% đạt 500 max, gấp 18.4× random baseline 26.80).
9. **U-Net Image Segmentation & Transfer Learning** (`Technical Summary`): Oxford-IIIT Pet Val Dice **0.9069** (epoch 19) + ResNet18/VGG16 CIFAR-10.
10. **Fish Pond Water Level Prediction** (`Predicting-water-levels-using-Linear-Regression`): Linear/Ridge/Polynomial Regression, 800 simulated samples, Streamlit.
11. **BotChat Support Students TBD** (`BotChat-Support-Students-TBD`): TF-IDF, Cosine Similarity, NLTK, Tkinter.
12. **Ellamy Nails** (`Client Delivery`): React 19, TypeScript, Tailwind v4, Firebase, Motion.
13. **TBD Bank** (`TBD-Bank`): ASP.NET Core 9, EF Core, Identity, Clean Architecture.
14. **KPI Grading System** (`KPI-GRADING-SYSTEM`): Node.js, Express, MongoDB, EJS, Chart.js.
15. **Flask CI/CD App** (`flask-cicd-app`): Flask, pytest, Docker, GitHub Actions, Docker Hub, Ubuntu.
16. **Student GitHub Actions Lab** (`student-github-actions-lab`): Node.js, Jest, GitHub Actions CI artifacts.

## Loại bỏ khỏi portfolio
- `student-docker-devops-lab`, `ForgeOps-Aegis`, `xác suất thống kê`, `Hello-world`, `qnailsummerwood-main`, `travel_plan`, `nt-web-solutions` và các bài tập/trùng lặp Tier 3 trong `PORTFOLIO_AUDIT.md`.
