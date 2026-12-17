(function defineProjectCatalog(global) {
  'use strict';

  const projects = [
    // ========================
    // TIER 1: FLAGSHIP (5)
    // ========================
    {
      id: 'vietasr-pro',
      featured: true,
      category: 'speech-nlp',
      status: 'research',
      badge: { vi: 'Speech AI', en: 'Speech AI' },
      repository: 'https://github.com/CheeseThuong/Vietnamese-asr',
      title: {
        vi: 'VietASR Pro: Nhận dạng tiếng nói tiếng Việt',
        en: 'VietASR Pro: Vietnamese Speech Recognition'
      },
      summary: {
        vi: 'Ứng dụng chuyển giọng nói tiếng Việt thành văn bản, xử lý tốt 6 thanh điệu và nhiều giọng vùng miền. Có sẵn giao diện web để thử trực tiếp và API để tích hợp vào ứng dụng khác.',
        en: 'Converts spoken Vietnamese into text while handling all 6 tones and regional accents. Ships with a live web demo for quick testing and a REST API ready for other apps.'
      },
      problem: {
        vi: 'Huấn luyện lại mô hình Wav2Vec 2.0 trên dữ liệu âm thanh 16kHz, tối ưu kích thước mô hình bằng ONNX để phản hồi nhanh và nhẹ hơn.',
        en: 'Fine-tuned Wav2Vec 2.0 on 16kHz audio and optimized the model with ONNX for faster, lighter inference.'
      },
      metric: {
        vi: {
          label: 'Tỷ lệ lỗi từ (WER): 13.31%',
          context: 'Đo trên 12.420 mẫu từ bộ dữ liệu VIVOS và VLSP 2020, giảm 2.26% lỗi so với giai đoạn đầu huấn luyện.'
        },
        en: {
          label: 'Word Error Rate (WER): 13.31%',
          context: 'Evaluated on 12,420 samples from VIVOS and VLSP 2020, cutting error by 2.26 percentage points from early training.'
        }
      },
      stack: ['PyTorch', 'Wav2Vec 2.0', 'Hugging Face', 'FastAPI', 'Flask', 'ONNX']
    },
    {
      id: 'tbd-rag-chatbot',
      featured: true,
      category: 'rag-ai-app',
      status: 'prototype',
      badge: { vi: 'RAG & Web App', en: 'RAG & Web App' },
      repository: 'https://github.com/CheeseThuong/TBD-RAG-Chatbot',
      title: {
        vi: 'TBD RAG Chatbot: Trợ lý hỏi đáp tuyển sinh',
        en: 'TBD RAG Chatbot: Admissions Q&A Assistant'
      },
      summary: {
        vi: 'Chatbot giải đáp câu hỏi tuyển sinh dựa trên 369 văn bản chính thức của trường, đi kèm giao diện web chat trực quan. Mỗi câu trả lời đều trích dẫn nguồn rõ ràng để tránh AI tự bịa thông tin.',
        en: 'Answers university admissions questions from 369 official documents inside a clean web chat UI. Every reply cites its source directly so the bot does not make up facts.'
      },
      problem: {
        vi: 'Xây dựng giao diện React + TypeScript kết nối backend FastAPI và ChromaDB; huấn luyện bộ hiểu ý định (11 nhóm câu hỏi) giúp bot nhớ mạch trò chuyện nhiều lượt và tự nhận ra khi người dùng đổi chủ đề.',
        en: 'Built a React + TypeScript frontend connected to FastAPI and ChromaDB, plus an 11-class intent model that tracks multi-turn context and detects topic switches.'
      },
      metric: {
        vi: {
          label: '90% trên bộ câu hỏi khó | 99.27% bài test thực tế',
          context: 'Phân loại ngữ cảnh trong dưới 2 mili-giây và xử lý đúng 32/37 tình huống đổi chủ đề giữa chừng.'
        },
        en: {
          label: '90% on hard benchmark | 99.27% real-world test',
          context: 'Classifies query intent in under 2 ms and correctly handles 32/37 mid-conversation topic switches.'
        }
      },
      stack: ['FastAPI', 'ChromaDB', 'scikit-learn', 'React 18', 'TypeScript', 'Ollama']
    },
    {
      id: 'chu-dich-hybrid-rag',
      featured: true,
      category: 'rag-ai-app',
      status: 'completed',
      badge: { vi: 'Web PWA & Local AI', en: 'Web PWA & Local AI' },
      repository: 'https://github.com/CheeseThuong/Interpretation-of-the-I-Ching',
      title: {
        vi: 'Chu Dịch Thư Viện: Ứng dụng Web tra cứu & AI chạy offline',
        en: 'Classical Library: Offline Web Search & Local AI'
      },
      summary: {
        vi: 'Ứng dụng web (PWA) giúp tra cứu tài liệu cổ Trung - Việt và tính toán lịch pháp hoàn toàn ngay trên thiết bị cá nhân, không gửi dữ liệu người dùng ra máy chủ bên ngoài.',
        en: 'An offline-ready Progressive Web App for searching Chinese-Vietnamese classical texts and lunar calendars entirely on your own device, without sending user data to external servers.'
      },
      problem: {
        vi: 'Thiết kế giao diện responsive bằng React 19, TypeScript và Tailwind CSS; kết hợp tìm kiếm từ khóa và ngữ nghĩa (BM25 + Vector) trên 36.443 đoạn tài liệu cùng mô hình Qwen3 chạy cục bộ qua Ollama và WebGPU.',
        en: 'Designed a responsive React 19, TypeScript, and Tailwind UI backed by hybrid keyword and vector search (BM25 + embeddings) across 36,443 passages and local Qwen3 via Ollama and WebGPU.'
      },
      metric: {
        vi: {
          label: '97.22% độ chính xác tìm kiếm | 208/208 bài test đạt',
          context: 'Kiểm chứng 0 dữ liệu gửi ra API ngoài và chạy kiểm thử tự động trên hơn 5.100 trường hợp tính toán.'
        },
        en: {
          label: '97.22% search hit rate | 208/208 tests passing',
          context: 'Verified zero external API calls and validated over 5,100 automated calendrical test cases.'
        }
      },
      stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Ollama / Qwen3', 'WebGPU', 'Vitest']
    },
    {
      id: 'dealership-rag-text2sql',
      featured: true,
      category: 'rag-ai-app',
      status: 'nda',
      badge: { vi: 'Dự án thực tập (NDA)', en: 'Internship (NDA)' },
      repository: null,
      caseBadge: {
        vi: 'Dự án thực tập (NDA)',
        en: 'Internship Project (NDA)'
      },
      title: {
        vi: 'Trợ lý AI nội bộ cho Đại lý bán lẻ',
        en: 'Internal AI Assistant for Retail Dealership'
      },
      summary: {
        vi: 'Trợ lý web hỗ trợ nhân viên hỏi nhanh tồn kho, tra bảng giá, tìm tài liệu quy trình và cập nhật dữ liệu ngay trên khung chat bằng tiếng Việt tự nhiên.',
        en: 'An internal web assistant that lets staff check inventory, look up prices, search internal policies, and log catalog updates using plain Vietnamese right in the chat window.'
      },
      problem: {
        vi: 'Chuyển câu hỏi thành truy vấn cơ sở dữ liệu an toàn nhờ bộ kiểm tra cú pháp SQL (sqlglot), phân quyền theo từng vai trò (RBAC) và luôn yêu cầu xác nhận trước khi đồng bộ dữ liệu sang Excel/DB.',
        en: 'Translates questions into safe database queries using SQL syntax checks (sqlglot), enforces role permissions (RBAC), and requires user confirmation before syncing updates to Excel and DB.'
      },
      metric: {
        vi: {
          label: '415 bài test tự động | 100% đúng luồng xử lý',
          context: 'Đạt 200/200 kịch bản hỏi đáp chuẩn ở bản Flask/MariaDB và 306/306 bài kiểm thử hồi quy ở bản nâng cấp FastAPI/pgvector.'
        },
        en: {
          label: '415 automated tests | 100% routing accuracy',
          context: 'Passed 200/200 standard Q&A flows on Flask/MariaDB and 306/306 regression tests on the FastAPI/pgvector upgrade.'
        }
      },
      stack: ['FastAPI', 'PostgreSQL + pgvector', 'Flask', 'sqlglot', 'Ollama', 'React 19']
    },
    {
      id: 'responsible-ai-fairness',
      featured: true,
      category: 'machine-learning',
      status: 'case-study',
      badge: { vi: 'ML Fairness', en: 'ML Fairness' },
      repository: null,
      caseBadge: {
        vi: 'Case Study',
        en: 'Case Study'
      },
      title: {
        vi: 'Responsible AI: Kiểm tra độ công bằng của mô hình',
        en: 'Responsible AI: Model Fairness Checker'
      },
      summary: {
        vi: 'Công cụ kiểm tra xem mô hình dự đoán thu nhập có đang thiên vị theo giới tính hay không, sau đó điều chỉnh lại để kết quả công bằng và dễ giải thích hơn.',
        en: 'Checks whether an income prediction model treats demographic groups unfairly by gender, then tunes the model so its decisions are more balanced and transparent.'
      },
      problem: {
        vi: 'Đo chênh lệch tỷ lệ dự đoán giữa các nhóm trên dữ liệu UCI Adult Income, áp dụng cân bằng trọng số và tinh chỉnh ngưỡng phân loại kèm tài liệu giải thích rõ ràng (Model Card).',
        en: 'Measured prediction-rate gaps on the UCI Adult Income dataset, applied sample reweighting and group threshold tuning, and documented behavior in a clear Model Card.'
      },
      metric: {
        vi: {
          label: 'ROC-AUC 0.9217 | Giảm 72.4% độ chênh lệch',
          context: 'Đưa mức chênh lệch công bằng giữa hai nhóm giới tính từ 0.0958 xuống 0.0264 trong khi vẫn giữ độ chính xác 86.96%.'
        },
        en: {
          label: 'ROC-AUC 0.9217 | 72.4% smaller fairness gap',
          context: 'Reduced the gender fairness gap from 0.0958 down to 0.0264 while keeping 86.96% overall accuracy.'
        }
      },
      stack: ['Python', 'scikit-learn', 'Fairness Audit', 'Threshold Tuning', 'Model Card']
    },

    // ========================
    // TIER 2: ARCHIVE (11)
    // ========================
    {
      id: 'sentiment-rnn-lstm-bert',
      featured: false,
      category: 'speech-nlp',
      status: 'academic',
      repository: 'https://github.com/CheeseThuong/sentiment-analysis-rnn-lstm-bert',
      title: {
        vi: 'Phân loại cảm xúc đánh giá phim (RNN, LSTM, BERT)',
        en: 'Movie Review Sentiment (RNN, LSTM, BERT)'
      },
      summary: {
        vi: 'So sánh trực tiếp 3 mô hình RNN, LSTM và BERT trên 49.582 bài đánh giá IMDB để thấy rõ sự đánh đổi giữa tốc độ và độ chính xác: BERT đạt 89.23% (F1 0.8949), vượt LSTM (86.10%) và RNN (77.95%).',
        en: 'Side-by-side comparison of RNN, LSTM, and BERT across 49,582 IMDB movie reviews: fine-tuned BERT reaches 89.23% accuracy (F1 0.8949), ahead of LSTM (86.10%) and RNN (77.95%).'
      },
      stack: ['PyTorch', 'Hugging Face', 'BERT / LSTM', 'Kaggle GPU']
    },
    {
      id: 'retail-customer-analytics',
      featured: false,
      category: 'machine-learning',
      status: 'academic',
      repository: null,
      caseBadge: {
        vi: 'Tóm tắt kỹ thuật',
        en: 'Technical Summary'
      },
      title: {
        vi: 'Phân tích khách hàng & Gợi ý sản phẩm bán lẻ',
        en: 'Retail Customer Analytics & Product Recommendations'
      },
      summary: {
        vi: 'Phân tích 525.461 giao dịch bán lẻ để chia 4 nhóm khách hàng theo hành vi mua (RFM + K-Means), tìm combo bán chéo bằng FP-Growth và dự đoán khả năng mua lại với Random Forest (93.73% accuracy trên 718 mẫu test).',
        en: 'Analyzed 525,461 retail transactions to segment buyers into 4 RFM clusters (K-Means), discover cross-sell bundles (FP-Growth), and predict repeat purchases with Random Forest (93.73% accuracy on 718 test records).'
      },
      stack: ['Python', 'scikit-learn', 'mlxtend', 'K-Means / RFM']
    },
    {
      id: 'cartpole-qlearning',
      featured: false,
      category: 'machine-learning',
      status: 'academic',
      repository: 'https://github.com/CheeseThuong/LAB04-CartPole-Qlearning',
      title: {
        vi: 'Huấn luyện Agent giữ thăng bằng CartPole (Q-Learning)',
        en: 'CartPole Balancing Agent (Tabular Q-Learning)'
      },
      summary: {
        vi: 'Thử nghiệm rời rạc hóa trạng thái và điều chỉnh tốc độ khám phá trong 2.000 lượt học: agent đạt trung bình 494.45 ± 24.82 điểm (95% lượt chạm mức tối đa 500, gấp 18.4 lần chạy ngẫu nhiên).',
        en: 'Discretized continuous pole states and tuned exploration decay over 2,000 episodes: the best agent averages 494.45 ± 24.82 reward (95% hitting the 500 max, 18.4x random play).'
      },
      stack: ['Python', 'Gymnasium', 'NumPy', 'Q-Learning']
    },
    {
      id: 'unet-segmentation-transfer',
      featured: false,
      category: 'machine-learning',
      status: 'academic',
      repository: null,
      caseBadge: {
        vi: 'Tóm tắt kỹ thuật',
        en: 'Technical Summary'
      },
      title: {
        vi: 'Tách nền thú cưng bằng U-Net & Transfer Learning',
        en: 'Pet Image Segmentation (U-Net) & Transfer Learning'
      },
      summary: {
        vi: 'Huấn luyện mạng U-Net tách vật thể trên bộ ảnh Oxford-IIIT Pet bằng hàm loss kết hợp BCE+Dice đạt Val Dice 0.9069 ở epoch 19, kèm thực nghiệm tinh chỉnh ResNet18 và VGG16 trên CIFAR-10.',
        en: 'Trained a U-Net model on Oxford-IIIT Pet with combined BCE+Dice loss reaching 0.9069 validation Dice at epoch 19, plus ResNet18 and VGG16 transfer learning tests on CIFAR-10.'
      },
      stack: ['PyTorch', 'U-Net', 'ResNet18 / VGG16', 'Computer Vision']
    },
    {
      id: 'fish-pond-water-level',
      featured: false,
      category: 'machine-learning',
      status: 'academic',
      repository: 'https://github.com/CheeseThuong/Predicting-water-levels-using-Linear-Regression',
      title: {
        vi: 'Ứng dụng dự đoán mực nước ao nuôi cá',
        en: 'Fish Pond Water Level Prediction App'
      },
      summary: {
        vi: 'So sánh hồi quy tuyến tính, Ridge và đa thức trên 800 mẫu dữ liệu mô phỏng, sau đó đóng gói thành giao diện web Streamlit cho phép kéo thanh trượt để dự đoán và xem biểu đồ ngay.',
        en: 'Compared Linear, Ridge, and Polynomial Regression on 800 simulated pond readings, wrapped in an interactive Streamlit app with sliders and live prediction charts.'
      },
      stack: ['Python', 'scikit-learn', 'Streamlit']
    },
    {
      id: 'botchat-support-students-tbd',
      featured: false,
      category: 'speech-nlp',
      status: 'academic',
      repository: 'https://github.com/CheeseThuong/BotChat-Support-Students-TBD',
      title: {
        vi: 'BotChat tra cứu câu hỏi thường gặp (TF-IDF)',
        en: 'FAQ Support Desktop Chatbot (TF-IDF)'
      },
      summary: {
        vi: 'Chatbot tìm nhanh câu trả lời từ kho hỏi đáp bằng phương pháp TF-IDF và Cosine Similarity (không cần gọi LLM), đóng gói thành ứng dụng desktop nhẹ bằng Tkinter.',
        en: 'Lightweight Tkinter desktop chatbot that matches user questions against an FAQ base using classic TF-IDF and Cosine Similarity. Fast and completely LLM-free.'
      },
      stack: ['Python', 'TF-IDF', 'NLTK', 'Tkinter']
    },
    {
      id: 'ellamy-nails',
      featured: false,
      category: 'full-stack',
      status: 'client',
      repository: null,
      caseBadge: {
        vi: 'Sản phẩm cho khách hàng',
        en: 'Client Website'
      },
      title: {
        vi: 'Ellamy Nails: Website giới thiệu & đặt lịch tiệm nail',
        en: 'Ellamy Nails: Salon Showcase & Booking Website'
      },
      summary: {
        vi: 'Website dịch vụ hoàn chỉnh với trang bảng giá, thư viện mẫu, đặt lịch hẹn và trang quản trị nội dung đăng nhập qua Firebase, xây dựng bằng React 19, TypeScript và Tailwind CSS.',
        en: 'Complete salon website featuring service menus, photo gallery, online booking, and a Firebase-powered admin panel built with React 19, TypeScript, and Tailwind CSS.'
      },
      stack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Firebase']
    },
    {
      id: 'tbd-bank',
      featured: false,
      category: 'full-stack',
      status: 'academic',
      repository: 'https://github.com/CheeseThuong/TBD-Bank',
      title: {
        vi: 'TBD Bank: Ứng dụng web mô phỏng giao dịch ngân hàng',
        en: 'TBD Bank: Clean Architecture Banking Web App'
      },
      summary: {
        vi: 'Web quản lý tài khoản ngân hàng viết bằng ASP.NET Core 9 và Entity Framework Core theo Clean Architecture, hỗ trợ nạp/rút, chuyển khoản, xem lịch sử và trang quản trị.',
        en: 'Banking web application written in ASP.NET Core 9 and EF Core using Clean Architecture for deposits, withdrawals, transfers, transaction logs, and admin tools.'
      },
      stack: ['ASP.NET Core 9', 'EF Core', 'Clean Architecture']
    },
    {
      id: 'kpi-grading-system',
      featured: false,
      category: 'full-stack',
      status: 'academic',
      repository: 'https://github.com/CheeseThuong/KPI-GRADING-SYSTEM',
      title: {
        vi: 'KPI Grading System: Web quản lý & chấm điểm KPI',
        en: 'KPI Grading System: Faculty Evaluation Dashboard'
      },
      summary: {
        vi: 'Ứng dụng web giúp quản lý và tổng hợp KPI với phân quyền đăng nhập, biểu đồ thống kê trực quan bằng Chart.js và chức năng xuất báo cáo định kỳ.',
        en: 'Web dashboard for tracking and grading faculty KPIs with login roles, interactive Chart.js summaries, and report generation.'
      },
      stack: ['Node.js', 'Express', 'MongoDB', 'Chart.js']
    },
    {
      id: 'flask-cicd-app',
      featured: false,
      category: 'devops-labs',
      status: 'lab',
      repository: 'https://github.com/CheeseThuong/flask-cicd-app',
      title: {
        vi: 'Flask CI/CD: Tự động kiểm thử & triển khai Docker',
        en: 'Flask CI/CD: Automated Testing & Docker Deploy'
      },
      summary: {
        vi: 'Thiết lập quy trình tự động chạy pytest, build Docker image lên Docker Hub và cập nhật ứng dụng lên máy chủ Ubuntu qua GitHub Actions mỗi khi có code mới.',
        en: 'Automated delivery pipeline that runs pytest, builds and pushes Docker images to Docker Hub, and deploys updates to an Ubuntu server via GitHub Actions.'
      },
      stack: ['Flask', 'pytest', 'Docker', 'GitHub Actions']
    },
    {
      id: 'student-github-actions-lab',
      featured: false,
      category: 'devops-labs',
      status: 'lab',
      repository: 'https://github.com/CheeseThuong/student-github-actions-lab',
      title: {
        vi: 'Node.js CI Workflow: Kiểm thử tự động với GitHub Actions',
        en: 'Node.js CI Workflow: Jest & GitHub Actions'
      },
      summary: {
        vi: 'Cấu hình luồng kiểm thử tự động bằng Jest cho ứng dụng Node.js, lưu trữ gói build (artifacts) và kiểm tra bước phát hành trên GitHub Actions.',
        en: 'Configured a GitHub Actions workflow for Node.js that runs Jest tests, archives build artifacts, and checks deployment readiness automatically.'
      },
      stack: ['Node.js', 'Jest', 'GitHub Actions']
    }
  ];

  global.PORTFOLIO_PROJECTS = Object.freeze(projects);
})(window);
