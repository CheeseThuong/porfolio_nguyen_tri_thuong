(function definePortfolioI18n(global) {
  'use strict';

  const translations = Object.freeze({
    vi: {
      page_title: 'Nguyễn Trí Thượng | AI/ML Engineer & Web Developer',
      page_desc: 'Nguyễn Trí Thượng, Kỹ sư AI/ML và Lập trình Web. Xây dựng hệ thống nhận dạng tiếng nói tiếng Việt, chatbot tài liệu RAG, AI chạy offline và website hoàn chỉnh.',
      skip_link: 'Bỏ qua đến nội dung chính',
      nav_aria: 'Điều hướng chính',
      brand_aria: 'Nguyễn Trí Thượng, về đầu trang',
      lang_group_aria: 'Chọn ngôn ngữ',
      menu_toggle_aria: 'Mở menu điều hướng',
      nav_work: 'Dự án',
      nav_archive: 'Kho lưu trữ',
      nav_expertise: 'Kỹ năng',
      nav_about: 'Kinh nghiệm',
      nav_contact: 'Liên hệ',
      new_tab_sr: '(mở trong tab mới)',
      hero_eyebrow: 'AI/ML & Web Developer',
      hero_lead: 'Nhận dạng tiếng nói, Chatbot tài liệu & Lập trình Web',
      hero_bio: 'Chào bạn, mình là Thượng. Mình chuyên xây dựng các hệ thống AI thực tế như nhận dạng tiếng nói tiếng Việt, chatbot tài liệu chạy cục bộ, đồng thời trực tiếp lập trình giao diện và backend web. Với mình, một sản phẩm tốt không chỉ có mô hình chính xác mà còn phải chạy ổn định và dễ dùng.',
      hero_cta_aria: 'Liên kết chính',
      hero_cta_work: 'Xem dự án',
      hero_cta_contact: 'Liên hệ',
      avatar_alt: 'Chân dung Nguyễn Trí Thượng, Kỹ sư AI/ML và Lập trình Web',
      snapshot_aria: 'Hồ sơ nhanh',
      snapshot_title: 'Hồ sơ nhanh',
      snapshot_focus_label: 'Chuyên môn',
      snapshot_focus_val: 'Nhận dạng tiếng nói (ASR), Chatbot RAG, Lập trình Web',
      snapshot_stack_label: 'Công nghệ',
      snapshot_stack_val: 'PyTorch, FastAPI, React, TypeScript, pgvector, Ollama',
      snapshot_rigor_label: 'Cách làm',
      snapshot_rigor_val: 'Ưu tiên sản phẩm chạy ổn định, giao diện gọn và dễ kiểm thử',
      work_title: 'Dự án tiêu biểu',
      work_desc: 'Những hệ thống AI và ứng dụng web mình trực tiếp xây dựng, có bài toán cụ thể và kết quả đo đạc rõ ràng.',
      work_list_aria: 'Danh sách dự án tiêu biểu',
      archive_title: 'Kho dự án',
      archive_desc: 'Các dự án AI, mô hình học máy, ứng dụng web và bài thực hành triển khai hệ thống khác mình đã làm.',
      filter_aria: 'Bộ lọc dự án',
      archive_list_aria: 'Kho dự án',
      expertise_title: 'Mảng kỹ thuật chính',
      expertise_desc: 'Những kỹ năng mình làm việc thường xuyên, kết hợp giữa xây dựng mô hình AI và phát triển ứng dụng web hoàn chỉnh.',
      exp_web_title: 'Lập trình Web & Giao diện (Full-stack Web)',
      exp_web_desc: 'Thiết kế và lập trình website sản phẩm, trang giới thiệu dịch vụ và ứng dụng web tương tác mượt mà. Làm trọn quy trình từ giao diện responsive, quản lý dữ liệu, đặt lịch đến triển khai lên tên miền thực tế.',
      exp_rag_title: 'Chatbot tài liệu & Local AI (RAG)',
      exp_rag_desc: 'Xây dựng hệ thống hỏi đáp có trích dẫn nguồn, tìm kiếm kết hợp từ khóa và ngữ nghĩa, nhận diện đổi chủ đề nhiều lượt và chạy mô hình cục bộ ngay trên thiết bị (Ollama, WebGPU).',
      exp_speech_title: 'Xử lý giọng nói & Học máy (Speech & ML)',
      exp_speech_desc: 'Làm trọn quy trình nhận dạng tiếng nói tiếng Việt (Wav2Vec 2.0, ONNX), giải các bài toán phân loại, phân cụm khách hàng, học tăng cường, phân đoạn ảnh và kiểm tra độ công bằng của mô hình.',
      exp_sys_title: 'Backend AI & Kiểm thử hệ thống',
      exp_sys_desc: 'Xây dựng API ổn định bằng FastAPI/Flask, kiểm soát truy vấn SQL an toàn, phân quyền người dùng (RBAC), đóng gói Docker và viết bộ kiểm thử tự động trước khi đưa vào sử dụng.',
      about_title: 'Kinh nghiệm & Học vấn',
      about_subtitle: 'Quá trình mình đi từ nghiên cứu mô hình đến xây dựng sản phẩm AI và ứng dụng web hoàn chỉnh.',
      exp_heading: 'Kinh nghiệm làm việc',
      exp_1_role: 'Thực tập sinh Kỹ sư AI/ML (12 tuần)',
      exp_1_org: 'Dự án doanh nghiệp bán lẻ (ẩn danh NDA)',
      exp_1_desc: 'Tham gia xây dựng và kiểm thử trợ lý AI nội bộ hỗ trợ tra cứu tồn kho, tài liệu và nhập liệu qua chat. Tập trung vào tìm kiếm tài liệu (pgvector), truy vấn SQL an toàn (sqlglot), phân quyền người dùng và bộ kiểm thử tự động (415 pytest, 306 regression tests).',
      exp_2_role: 'Phát triển Sản phẩm AI & Lập trình Web',
      exp_2_org: 'Speech, RAG & Full-stack Web',
      exp_2_desc: 'Tự thiết kế và hoàn thiện trọn vẹn nhiều ứng dụng AI lẫn website thực tế: hệ thống nhận dạng tiếng Việt VietASR Pro (13.31% WER), chatbot tuyển sinh (99.27% bài test), ứng dụng web PWA chạy offline trên 36.443 đoạn tài liệu và các website dịch vụ/quản lý bằng React, Firebase, Node.js.',
      edu_heading: 'Học vấn',
      edu_degree: 'Cử nhân Công nghệ Thông tin, chuyên ngành Trí tuệ nhân tạo',
      edu_school: 'Trường Đại học Thái Bình Dương, Nha Trang, Việt Nam',
      edu_focus_title: 'Hướng quan tâm chính',
      edu_focus_1: 'Nhận dạng tiếng nói và xử lý ngôn ngữ tiếng Việt',
      edu_focus_2: 'Chatbot hỏi đáp tài liệu (RAG) và truy vấn dữ liệu an toàn',
      edu_focus_3: 'Xây dựng ứng dụng web hiện đại tích hợp AI chạy cục bộ',
      contact_title: 'Liên hệ',
      contact_intro: 'Nếu bạn đang tìm kỹ sư AI/ML cho đội ngũ, cần làm website sản phẩm hoặc muốn tích hợp AI vào hệ thống hiện có, cứ nhắn cho mình qua form bên dưới hoặc email nhé.',
      form_success: 'Tin nhắn đã được gửi. Cảm ơn bạn đã liên hệ.',
      form_help: 'Các trường đều bắt buộc. Dùng email bạn có thể nhận phản hồi.',
      form_name_label: 'Họ và tên',
      form_name_help: 'Nhập ít nhất 2 ký tự.',
      form_email_label: 'Email',
      form_email_help: 'Dùng địa chỉ email bạn có thể nhận phản hồi.',
      form_msg_label: 'Lời nhắn',
      form_msg_help: 'Nêu ngắn gọn nội dung cần trao đổi, tối thiểu 10 ký tự.',
      form_submit: 'Gửi lời nhắn',
      form_submitting: 'Đang gửi…',
      form_err_name: 'Nhập họ và tên với ít nhất 2 ký tự.',
      form_err_email: 'Nhập địa chỉ email hợp lệ.',
      form_err_msg: 'Lời nhắn cần có ít nhất 10 ký tự.',
      form_err_summary: 'Vui lòng kiểm tra lại các trường được đánh dấu.',
      form_fallback_prefix: 'Không thể gửi tự động vào lúc này. Gửi trực tiếp qua ',
      footer_role: 'AI/ML Engineer & Web Developer',
      footer_nav_aria: 'Điều hướng cuối trang',
      footer_back_to_top: 'Về đầu trang',
      back_to_top_aria: 'Về đầu trang'
    },
    en: {
      page_title: 'Nguyễn Trí Thượng | AI/ML Engineer & Web Developer',
      page_desc: 'Nguyễn Trí Thượng, AI/ML Engineer and Web Developer building Vietnamese speech recognition, document RAG chatbots, local-first AI apps, and complete web products.',
      skip_link: 'Skip to main content',
      nav_aria: 'Primary navigation',
      brand_aria: 'Nguyễn Trí Thượng, back to top',
      lang_group_aria: 'Language switcher',
      menu_toggle_aria: 'Toggle navigation menu',
      nav_work: 'Projects',
      nav_archive: 'Archive',
      nav_expertise: 'Skills',
      nav_about: 'Experience',
      nav_contact: 'Contact',
      new_tab_sr: '(opens in a new tab)',
      hero_eyebrow: 'AI/ML & Web Developer',
      hero_lead: 'Speech Recognition, RAG Chatbots & Web Development',
      hero_bio: "Hi, I'm Thuong. I build practical AI systems, from Vietnamese speech recognition to local RAG chatbots, and develop full-stack web apps to bring them to users. I care most about shipping software that is reliable, clean, and genuinely useful.",
      hero_cta_aria: 'Primary links',
      hero_cta_work: 'View Projects',
      hero_cta_contact: 'Get in Touch',
      avatar_alt: 'Portrait of Nguyễn Trí Thượng, AI/ML Engineer and Web Developer',
      snapshot_aria: 'Quick profile',
      snapshot_title: 'Quick Profile',
      snapshot_focus_label: 'Focus',
      snapshot_focus_val: 'Speech Recognition (ASR), RAG Chatbots, Web Dev',
      snapshot_stack_label: 'Core Stack',
      snapshot_stack_val: 'PyTorch, FastAPI, React, TypeScript, pgvector, Ollama',
      snapshot_rigor_label: 'Approach',
      snapshot_rigor_val: 'Reliable systems, clean UI, automated verification',
      work_title: 'Selected Work',
      work_desc: 'AI systems and web apps I built hands-on, each solving a clear problem with measured results.',
      work_list_aria: 'Featured projects',
      archive_title: 'Project Archive',
      archive_desc: 'Additional AI models, machine learning studies, web apps, and deployment projects I have built.',
      filter_aria: 'Project category filters',
      archive_list_aria: 'Project archive',
      expertise_title: 'Core Technical Areas',
      expertise_desc: 'What I work on day to day, combining practical AI modeling with full-stack web engineering.',
      exp_web_title: 'Web Development & UI (Full-stack Web)',
      exp_web_desc: 'Designing and building product websites, service showcases, and interactive web apps. Comfortable owning everything from responsive UI and booking/data flows to live domain deployment.',
      exp_rag_title: 'Document Chatbots & Local AI (RAG)',
      exp_rag_desc: 'Building grounded Q&A chatbots with source citations, hybrid keyword-plus-vector search, multi-turn topic tracking, and private local inference via Ollama and WebGPU.',
      exp_speech_title: 'Speech & Machine Learning',
      exp_speech_desc: 'End-to-end Vietnamese speech recognition (Wav2Vec 2.0, ONNX), plus classification, customer segmentation, reinforcement learning, image segmentation, and model fairness checks.',
      exp_sys_title: 'AI Backends & Testing',
      exp_sys_desc: 'Shipping steady FastAPI and Flask APIs with safe SQL validation (sqlglot), role-based access control (RBAC), Docker packaging, and automated test suites before release.',
      about_title: 'Experience & Education',
      about_subtitle: 'Moving from model research into building complete AI tools and everyday web products.',
      exp_heading: 'Work Experience',
      exp_1_role: 'AI/ML Engineer Intern (12 Weeks)',
      exp_1_org: 'Retail Enterprise Project (NDA Anonymized)',
      exp_1_desc: 'Helped build and test an internal AI assistant for checking inventory, searching docs, and logging updates through chat. Focused on pgvector search, safe SQL checks (sqlglot), role permissions, and automated tests (415 pytest, 306 regression tests).',
      exp_2_role: 'AI Products & Full-stack Web Development',
      exp_2_org: 'Speech, RAG & Full-stack Web',
      exp_2_desc: 'Designed and shipped end-to-end AI tools and real websites: VietASR Pro Vietnamese speech-to-text (13.31% WER), an admissions chatbot (99.27% test accuracy), an offline PWA searching 36,443 passages, and client/management web apps using React, Firebase, and Node.js.',
      edu_heading: 'Education',
      edu_degree: 'B.Sc. in Information Technology, Artificial Intelligence Major',
      edu_school: 'Pacific University (Đại học Thái Bình Dương), Nha Trang, Vietnam',
      edu_focus_title: 'Main Interests',
      edu_focus_1: 'Vietnamese speech recognition and natural language processing',
      edu_focus_2: 'Document Q&A chatbots (RAG) and safe database querying',
      edu_focus_3: 'Modern web apps powered by private, local-first AI',
      contact_title: 'Contact',
      contact_intro: "If you're hiring an AI/ML engineer, need a product website built, or want to add AI into an existing app, feel free to drop a message below or send me an email.",
      form_success: 'Message sent. Thanks for reaching out!',
      form_help: 'All fields are required. Please use an email where I can reply.',
      form_name_label: 'Full Name',
      form_name_help: 'Enter at least 2 characters.',
      form_email_label: 'Email',
      form_email_help: 'Use an email address where you can receive replies.',
      form_msg_label: 'Message',
      form_msg_help: 'Share a quick note about what you have in mind (at least 10 characters).',
      form_submit: 'Send Message',
      form_submitting: 'Sending…',
      form_err_name: 'Please enter your name (at least 2 characters).',
      form_err_email: 'Please enter a valid email address.',
      form_err_msg: 'Please write at least 10 characters.',
      form_err_summary: 'Please double-check the highlighted fields.',
      form_fallback_prefix: 'Could not send automatically right now. You can email me directly at ',
      footer_role: 'AI/ML Engineer & Web Developer',
      footer_nav_aria: 'Footer navigation',
      footer_back_to_top: 'Back to top',
      back_to_top_aria: 'Back to top'
    }
  });

  let currentLang = 'vi';
  const listeners = new Set();

  function resolveInitialLang() {
    try {
      const params = new URLSearchParams(global.location.search);
      const paramLang = params.get('lang');
      if (paramLang === 'en' || paramLang === 'vi') {
        return paramLang;
      }
    } catch {
      // Fallback to default 'vi'
    }
    return 'vi';
  }

  function t(key) {
    return translations[currentLang]?.[key] ?? translations.vi[key] ?? '';
  }

  function applyDomTranslations() {
    const dict = translations[currentLang] || translations.vi;
    document.documentElement.lang = currentLang;
    document.title = dict.page_title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.page_desc);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (dict[key] !== undefined) el.setAttribute('alt', dict[key]);
    });

    document.querySelectorAll('.lang-switcher__btn[data-lang]').forEach((btn) => {
      const isMatch = btn.getAttribute('data-lang') === currentLang;
      btn.setAttribute('aria-pressed', String(isMatch));
      btn.classList.toggle('is-active', isMatch);
    });
  }

  function updateQueryParam(lang) {
    try {
      const url = new URL(global.location.href);
      if (lang === 'en') {
        url.searchParams.set('lang', 'en');
      } else {
        url.searchParams.delete('lang');
      }
      global.history.replaceState(null, '', url.toString());
    } catch {
      // Ignore if history API unavailable
    }
  }

  function setLanguage(lang, { syncUrl = true } = {}) {
    if (lang !== 'vi' && lang !== 'en') return;
    currentLang = lang;
    applyDomTranslations();
    if (syncUrl) updateQueryParam(lang);
    listeners.forEach((cb) => {
      try {
        cb(currentLang);
      } catch {
        // Isolate subscriber errors
      }
    });
  }

  function getLanguage() {
    return currentLang;
  }

  function onChange(callback) {
    if (typeof callback === 'function') listeners.add(callback);
  }

  function init() {
    currentLang = resolveInitialLang();
    applyDomTranslations();

    const switcher = document.querySelector('.lang-switcher');
    if (switcher && switcher.dataset.i18nInitialized !== 'true') {
      switcher.dataset.i18nInitialized = 'true';
      switcher.addEventListener('click', (event) => {
        const button = event.target.closest('button[data-lang]');
        if (!button) return;
        const targetLang = button.getAttribute('data-lang');
        if (targetLang && targetLang !== currentLang) {
          setLanguage(targetLang, { syncUrl: true });
        }
      });
    }
  }

  global.PortfolioI18n = Object.freeze({
    init,
    setLanguage,
    getLanguage,
    onChange,
    t
  });
})(window);
