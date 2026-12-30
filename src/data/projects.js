// 프로젝트 정리
export const projects = [
  // 드루어리
  {
    title: 'Drewary',
    type: '팀 프로젝트 · 2026',
    description: 'Drewary는 사용자가 작성한 일기를 바탕으로 AI가 감정을 분석하고, 일기 내용을 대표하는 그림을 자동 생성해주는 AI 기반 그림일기 웹 서비스입니다.',
    period: '',
    teamSize: '',
    keyFeatures: ['그림 일기 생성', '감정 분석', '캘린더 기록', '챗봇 코멘트'],
    responsibilities: ['ERD 설계', '챗봇 기능 구현', '일기 분석 프롬프트 작성','QA'],
    tags: ['React', 'Vite', 'FastAPI', 'PostgreSQL', 'LLM', 'OpenAI'],
    githubUrl: 'https://github.com/CHOI-HYUNGSEUNG/Drewary',
    demoUrl: 'https://drawry-frontend.onrender.com/',
    imageUrl: `${import.meta.env.BASE_URL}projects/images/Drewary.png`,
    imageFit: 'contain',
    pdfUrl: '',
  },
  // 피부종양분석
  {
    title: 'AI 피부질환 분석 서비스',
    type: '팀 프로젝트 · 2026',
    description: '피부 이미지를 올리거나 웹캠으로 찍으면 15개 피부종양 클래스 중 상위 5개 예측과 질환 안내를 보여주는 서비스',
    keyFeatures: ['이미지 분류', '분석 모델 선택', '질환 정보 안내'],
    responsibilities: ['데이터 전처리', 'YOLO모델 학습', 'Streamlit 페이지 구현'],
    tags: ['YOLO', 'Streamlit'],
    githubUrl: 'https://github.com/CHOI-HYUNGSEUNG/SkinCare_Project',
    demoUrl: 'https://skincareproject.streamlit.app/',
    imageUrl: `${import.meta.env.BASE_URL}projects/images/Skincare_Project.png`,
    imageFit: 'contain',
    pdfUrl: `${import.meta.env.BASE_URL}projects/pdf_files/SkinCare_Project_report.pdf`,
  },

  {
    title: '5tory', 
    type: '팀 프로젝트 · 2026',
    description: 'Flask 기반 SNS 웹 서비스\n(테스트 계정 ID: test, PW: 1234)',
    keyFeatures: ['게시물·스토리·릴스 공유','소통 기능','실시간 DM','회원·친구 관리'],
    responsibilities: ['회원가입,탈퇴,로그인 기능', '게시물,회원 검색 및 친구 추가 기능'],
    tags: ['Python', 'Flask'],
    githubUrl: 'https://github.com/CHOI-HYUNGSEUNG/story',
    demoUrl: 'https://flask-story-1-0.onrender.com/',
    imageUrl: `${import.meta.env.BASE_URL}projects/images/Story.png`,
    imageFit: 'contain',
    pdfUrl: `${import.meta.env.BASE_URL}projects/pdf_files/5tory_report.pdf`,
  },

  {
    title: '수치학습 기반 자세 인식 시스템',
    type: '개인 프로젝트 · 2025',
    description: '8가지의 자세를 수치학습 후 의자에 연결된 압력 센서를 통해 사용자의 자세를 인식하고 진동 및 LCD 피드백을 제공하는 프로그램.',
    responsibilities: '',
    tags: ['Python', 'DeepLearning', 'Arduino'],
    githubUrl: '',
    demoUrl: '',
    pdfUrl: '',
  },

  {
    title: '이미지 학습을 통한 의류 재질 분류 프로그램',
    type: '개인 프로젝트 · 2025',
    description: '다양한 재질을 가진 의류의 재질을 학습하여 판별하는 모델',
    responsibilities: '',
    tags: ['Python', 'Pytorch', 'DeepLearning'],
    githubUrl: '',
    demoUrl: '',
    pdfUrl: '',
  },
];
