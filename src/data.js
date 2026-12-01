/* ════════════════════════════════════════════════════════════
   화면에 보이는 내용은 모두 이 파일에서 수정합니다.
   색과 글꼴: src/styles/global.css 맨 위
   사진: public/img (faces = 동그란 아바타, photos = 사진 묶음·폴라로이드,
   stickers = 누끼 사진, projects = 프로젝트 화면)
   ════════════════════════════════════════════════════════════ */

export const profile = {
  name: '김민희',
  full: '김민희',
  role: '백엔드 개발자',
  email: 'alsgmlwin513@gmail.com',
  intro: '기능을 만든 뒤 동시 요청과 쌓인 데이터로 직접 재현하고, 측정한 근거로 고칩니다.',
  github: 'https://github.com/kimini02',
  blog: 'https://mini-0923.tistory.com',
  resume: '', // 공개 배포에서는 숨김 (원본: private-pdfs/resume.pdf, 휴대폰 번호 포함)
  avatar: 'img/faces/minhee.jpg',
}

// 소개 문구 아래 숫자
export const heroCounts = [
  { value: '6건', label: '문제 해결 사례' },
  { value: '960시간', label: '웹 개발 과정 수료' },
  { value: '최우수상', label: '루키즈 최종 프로젝트' },
]

// 세잎클로버 콘셉트 (PDF 포트폴리오 1쪽). **별표 두 개** 사이 글자는 초록색으로 강조됩니다
export const concept = {
  title: ['세잎클로버 같이', '초록색의 사람.'],
  items: [
    {
      q: ['왜 ', '세잎클로버', '인가요?'],
      paragraphs: [
        '세잎클로버의 꽃말은 행복입니다.',
        '저는 개발하고 문제를 해결하는 과정에서 행복을 느낍니다. 제가 좋아하는 일을 즐겁게 하면서, 누군가에게 실질적인 도움을 줄 수 있는 개발자가 되고 싶습니다.',
        '그런 저의 마음을 **행복을 상징하는 세잎클로버**에 담았습니다.',
      ],
    },
    {
      q: ['왜 ', '초록색', '인가요?'],
      paragraphs: [
        '초록색은 다양한 색과 자연스럽게 어우러져 조화를 이루는 색입니다.',
        '하나의 서비스를 완성하기 위해서는 개발자뿐 아니라 기획자, 디자이너 등 다양한 직무의 사람들이 서로 의견을 나누고 협력해야 합니다.',
        '저 역시 서로의 생각을 존중하고 적극적으로 소통하며, **다양한 사람들과 조화를 이루어 더 나은 결과를 만들어가는 개발자**가 되고 싶습니다.',
      ],
    },
  ],
}

export const clover = 'img/clover/clover.webp'

export const about = {
  photo: 'img/photos/minhee-portrait.jpg',
  role: ['저는', '백엔드 개발자'], // 사진 아래 [작은 글씨, 큰 글씨]
  // 첫 문단은 크게, 나머지는 본문 크기. **별표 두 개** 사이 글자는 굵게 표시됩니다
  paragraphs: [
    '저는 좋은 개발이 누군가의 불편을 이해하는 것에서 시작된다고 생각합니다.',
    '1년간 소품샵에서 아르바이트하며 사장님의 반복적인 매입·재고 관리 업무를 줄이고자 직접 프로그램을 개발했습니다.',
    '그 결과 매입 준비 시간은 약 60% 단축되었고, 도입 후 3개월간 매출도 약 15% 증가했습니다. 무엇보다 사장님의 일이 편해졌다는 말이 가장 큰 보람이었습니다.',
    '이 경험을 바탕으로 현재는 ERP와 그룹웨어를 개발하며, 실제 사용자의 업무를 더 편리하게 만드는 백엔드 개발자로 성장하고 있습니다.',
  ],
}

// detail: 카드를 눌렀을 때 열리는 상세 화면의 내용
export const projects = [
  {
    title: 'WorkFlow',
    slug: 'workflow',
    tag: '개인 프로젝트 · AWS EC2 배포',
    image: 'img/projects/workflow.jpg',
    text: '결재·근태·연차·업무를 한 곳에서 처리하는 사내 그룹웨어입니다. 요구사항 정의부터 ERD·API 설계, 화면 설계, 개발, AWS EC2 배포·운영까지 혼자 진행하고 있습니다.',
    tech: ['Java 17', 'Spring Boot 3.5', 'Spring Security', 'JdbcTemplate', 'MariaDB', 'Redis', 'React', 'AWS EC2'],
    links: [
      ['GitHub', 'https://github.com/kimini02/workflow-groupware'],
      ['문제 해결 기록 (Notion)', 'https://www.notion.so/425af86352e2816e8549d470d2acd691'],
    ],
    color: '#E3F3E8',
    detail: {
      subtitle: '결재·근태·연차·업무를 한 곳에서 처리하는 사내 그룹웨어',
      summary: '결재·근태·연차·업무를 한 곳에서 처리하는 사내 그룹웨어를 개인 프로젝트로 기획부터 개발·배포까지 진행하고 운영했습니다. 요구사항 정의 → 설계(ERD·API) → 화면 설계(Figma) → 개발 → 배포·운영 순으로 진행했습니다.',
      meta: [
        ['기간', '2026.10 ~ 현재'],
        ['인원', '1인 (개인 프로젝트)'],
        ['담당', '기획 · 설계 · 개발 · 배포 · 운영'],
        ['배포', 'AWS EC2'],
      ],
      screens: [
        { src: 'img/projects/workflow/screen-home.jpg', title: '직원 홈', text: '오늘 근태, 결재 대기, 할 일을 한 화면에 모았습니다.' },
        { src: 'img/projects/workflow/screen-leave.jpg', title: '휴가 신청', text: '결재선과 남은 연차를 보며 신청합니다.' },
        { src: 'img/projects/workflow/screen-approval.jpg', title: '결재 문서', text: '결재선 진행 상태와 처리 이력을 확인합니다.' },
        { src: 'img/projects/workflow/screen-attendance.jpg', title: '월간 근태', text: '날짜별 판정과 판정 근거를 보여 줍니다.' },
        { src: 'img/projects/workflow/screen-kanban.jpg', title: '칸반 보드', text: '업무 카드를 끌어 상태를 옮깁니다.' },
        { src: 'img/projects/workflow/screen-department.jpg', title: '부서 관리', text: '부서별 근무시간 등 관리자 설정을 다룹니다.' },
      ],
      architecture: [
        {
          title: '시스템 구조',
          text: '화면 요청은 Nginx를 거쳐 Spring Boot API로 들어오고, 업무 데이터는 MariaDB에 저장됩니다. SQL을 직접 작성하는 JdbcTemplate 중심 저장 계층에 JPA는 일부만 사용하고, Redis에는 초대·계정 복구처럼 만료되는 값만 둡니다. 알림은 업무와 같은 트랜잭션에 저장하고, 메일은 커밋 뒤 발송합니다.',
          image: 'img/projects/workflow/system.jpg',
        },
        {
          title: '배포 구조',
          text: 'AWS EC2 한 대에 Nginx·Spring Boot·MariaDB·Redis를 systemd로 운영합니다. Let\'s Encrypt TLS와 로그인 요청 횟수 제한을 두고, 매일 DB 백업 7세트와 스키마가 바뀌는 배포 전 사전 백업을 남깁니다. 로컬 스크립트로 배포한 뒤 헬스 체크를 하고, PR마다 GitHub Actions 테스트를 실행합니다.',
          image: 'img/projects/workflow/deploy.jpg',
        },
      ],
      stackNote: '아래 기술은 모두 직접 사용했습니다.',
      stack: [
        { group: 'Backend', mine: true, items: ['Java 17', 'Spring Boot 3.5', 'Spring Security', 'JWT', 'JdbcTemplate', 'JPA (일부)', 'Flyway'] },
        { group: 'Data', mine: true, items: ['MariaDB 10.11', 'Redis'] },
        { group: 'Frontend', mine: true, items: ['React 18', 'Vite', 'Zustand', 'Axios'] },
        { group: 'Infra', mine: true, items: ['AWS EC2', 'Nginx', 'systemd', "Let's Encrypt", 'GitHub Actions', 'Gmail SMTP'] },
      ],
      work: [
        {
          group: '주요 기능',
          items: [
            ['전자결재', '양식별 결재선 자동 구성, 승인·반려·회수, 결재함'],
            ['근태·연차', '출퇴근 기록, 월간 근태 판정과 근거, 연차 자동 부여'],
            ['조직·권한', '부서·직급·역할, 메뉴·데이터 범위별 접근 제어'],
            ['업무 관리', '프로젝트 칸반 보드, 기한 알림'],
            ['계정', '초대 메일 가입, 비밀번호 재설정'],
          ],
        },
        {
          group: '배포·운영',
          items: [
            ['한 대에 모두', 'Nginx·Spring Boot·MariaDB·Redis를 systemd로 운영'],
            ['보안 기본', "Let's Encrypt TLS, 로그인 요청 횟수 제한"],
            ['백업', '매일 DB 백업 7세트, 스키마가 바뀌는 배포 전 사전 백업'],
            ['배포·검증', '로컬 스크립트 배포와 헬스 체크, PR마다 GitHub Actions 테스트'],
          ],
        },
      ],
      troubles: [
        {
          title: '잠금을 적용했는데도 연차가 -2일이 된 이유',
          image: ['img/projects/workflow/case-lock-table.jpg', 'img/projects/workflow/case-lock-timeline.jpg'],
          problem: '같은 문서에 승인 요청이 동시에 들어오면 두 요청이 모두 승인에 성공하는 문제를 재현했습니다(10회 중 10회).',
          solution: '동시 요청이 같은 승인 상태를 확인할 수 있었고, REPEATABLE READ에서는 잠금 전에 읽은 스냅샷으로 연차를 계산해 잔여 초과가 생겼습니다. 잠금 순서를 사용자 → 문서번호 → 문서 행으로 통일하고, 조건부 갱신과 version 검증으로 중복 승인을 막고, READ COMMITTED로 잠금 뒤 최신 잔여를 확인했습니다.',
          result: '잠금 장치를 하나씩 뺀 6개 변형 × 5개 시나리오 × 10회 실험에서 현재 구성의 연차 정합성 위반은 0건이었습니다. 교착은 여전히 재현되어 후속 과제로 남겼습니다.',
          numbers: [['연차 정합성 위반', '10회 중 10회', '0건']],
          condition: '실험 조건: 6개 변형 × 5개 시나리오 × 10회 · 실제 HTTP 동시 요청',
          link: 'https://www.notion.so/425af86352e281d684a5d13f1546a4e8',
          linkLabel: '노션에서 문제 해결 과정 보기',
        },
        {
          title: '60초마다 반복되는 결재함 배지의 대량 조회 문제',
          problem: '로그인 중 60초마다 호출되는 배지 API가 결재함 6개의 문서 수를 모두 집계했습니다. 배지 1회 조회에 행 읽기 368,346회. 6개의 COUNT 서브쿼리 중 진행·완료·참조함이 문서 3.2만 건과 결재선 6.9만 줄을 거의 전부 읽고 있었습니다(실행 계획 확인).',
          solution: '6개 배지를 유지하는 방법 4가지를 같은 데이터로 측정했습니다(결재선 복합 인덱스 140,540 · SQL 재작성 90,610 · SQL 재작성 + 인덱스 45,490 · 복합 인덱스 2개 87,254). 가장 나은 안도 결재선 INSERT의 redo가 약 23% 늘고 데이터가 쌓일수록 읽기가 늘었습니다. 그래서 업무에서 바로 확인해야 하는 대기함 건수만 주기적으로 집계하도록 바꿨습니다. COUNT 6개 → 대기함 1개, API 응답은 todo 하나로, 나머지 5개 탭의 배지는 제거하고 결재함 목록·전체 건수 조회는 그대로 두었습니다.',
          result: '배지 1회 행 읽기가 368,346 → 326이 됐습니다. 대신 나머지 탭의 배지 숫자는 주지 않는 절충을 선택했습니다. 쿼리를 빠르게 만드는 것보다, 불필요한 조회를 없애는 방법을 선택했습니다.',
          numbers: [['배지 1회 행 읽기', '368,346', '326']],
          condition: '측정 조건: 배지 API 1회의 Handler_read_* 합계 · MariaDB 10.11 · 5년 치 합성 데이터(문서 32,592건) · 대표 계정 · 로컬 측정',
          link: 'https://www.notion.so/427af86352e281af88affa7c5320002b',
          linkLabel: '노션에서 문제 해결 과정 보기',
        },
        {
          title: '본인 결재선이 제거되자 문서가 즉시 승인된 문제',
          image: 'img/projects/workflow/case-self-approve.jpg',
          problem: '기안자가 자신을 결재자로 지정하면 본인 제외 규칙으로 그 단계가 건너뛰어져, 승인자 없이 문서가 즉시 승인됐습니다. 단계마다 skip_self를 적용했지만 해석이 끝난 뒤 승인할 사람이 남았는지는 확인하지 않았고, USER·ROLE 규칙에서도 승인자 0명이 생겼습니다.',
          solution: '입력 검사만으로는 USER·ROLE 규칙의 0명을, 최종 검사만으로는 ‘본인 + 타인’ 직접 지정을 막지 못해 두 검사를 함께 두었습니다. validateManualApprovers()는 직접 지정에 본인이 있으면 400으로 거절하고(본인 + 타인도 거절), validateRemainingApprovers()는 승인자가 0명이면 현재 조직을 다시 읽어 재직 중이고 소속~최상위 부서장이 모두 본인일 때만 즉시 승인, 아니면 422로 거절합니다.',
          result: '수정 전 33개 중 26개 실패 → 최종 34개 모두 통과. 두 검사를 하나씩 끄면 15개·11개가 다시 실패해 서로 대신할 수 없음을 확인했습니다.',
          numbers: [['결재선 검증 테스트', '33개 중 26개 실패', '34개 모두 통과']],
          condition: '검증 환경: 로컬 환경 · 가상 인물',
          link: 'https://www.notion.so/425af86352e28155bdf4c1c03710bd1a',
          linkLabel: '노션에서 문제 해결 과정 보기',
        },
      ],
    },
  },
  {
    title: 'ForenShield AI',
    slug: 'forenshield-ai',
    tag: '6인 팀 프로젝트 · 최우수상',
    image: 'img/projects/forenshield.jpg',
    text: 'AI 딥페이크 탐지부터 디지털 증거 무결성 검증, 검토·승인과 보고서 발행까지 연결한 플랫폼입니다. 사건 목록 조회, 검토·승인, 보고서 승인·발행 백엔드를 맡았습니다.',
    tech: ['Java', 'Spring Boot', 'JPA', 'PostgreSQL', 'RabbitMQ', 'Redis', 'AWS', 'Docker'],
    video: 'jiSKK2kp57U', // 상세 화면 위에 바로 보이는 YouTube 시연 영상
    links: [
      ['시연 영상', 'https://www.youtube.com/watch?v=jiSKK2kp57U'],
      ['GitHub', 'https://github.com/kimini02/forenshield-ai-portfolio'],
    ],
    color: '#E6F2EA',
    detail: {
      subtitle: 'AI 딥페이크 탐지 및 디지털 증거 무결성 검증 플랫폼',
      summary: '증거 등록부터 AI 분석, 검토·승인, PDF 보고서 발행과 외부 해시 검증까지 하나로 연결했습니다. 분석과 검토, 발행 단계가 나뉘어 대응이 늦어지던 과정을 하나의 플랫폼으로 통합했습니다.',
      meta: [
        ['기간', '2026.05.15 ~ 2026.07.31 (2.5개월)'],
        ['인원', '6인 팀'],
        ['담당', 'Backend · Frontend'],
        ['과정', 'SK쉴더스 루키즈 개발 트랙 5기 최종 프로젝트'],
        ['성과', '최우수상'],
      ],
      screens: [
        { src: 'img/projects/forenshield.jpg', title: 'AI 분석 결과', text: '원본·오버레이·히트맵을 같은 위치에서 비교하고, 위험 구간과 탐지 근거를 확인합니다.' },
        { src: 'img/projects/forenshield/screen-viewer.jpg', title: '증거 열람', text: 'HLS 스트리밍과 동적 워터마크로 원본 파일을 노출하지 않고 영상을 열람합니다.' },
        { src: 'img/projects/forenshield/screen-integrity.jpg', title: '무결성 검증 결과', text: '원본 해시, 전자서명, 블록체인 앵커링, 증거 이력을 한 화면에서 확인합니다.' },
        { src: 'img/projects/forenshield/screen-coc.jpg', title: 'CoC 로그', text: '증거 등록 이후의 처리 이력을 단계별 해시와 함께 조회합니다.' },
        { src: 'img/projects/forenshield/screen-review.jpg', title: '검토 승인', text: '검토자가 분석 결과를 확인하고 의견과 승인 이력을 기록합니다.' },
        { src: 'img/projects/forenshield/screen-report.jpg', title: 'AI 분석 종합 보고서', text: '분석 결과, 검토 승인, 발행 이력을 PDF로 통합합니다.' },
        { src: 'img/projects/forenshield/screen-verify.jpg', title: 'QR 발행 등록 조회', text: 'QR로 발행 일시와 등록 정보를 조회합니다. 사용자가 가진 PDF는 별도 단계에서 SHA-256으로 비교합니다.' },
      ],
      architecture: [
        {
          title: '서비스 구성도',
          text: '증거 등록·보존 → AI 분석·XAI → 검토·승인 → 통합 보고서 발행 순으로 구성했습니다. 주요 해시와 검증 이력은 블록체인에 앵커링하고, 비교 검증으로 원본과 제출본의 무결성을 확인합니다.',
          image: 'img/projects/forenshield/service.jpg',
        },
        {
          title: '시스템 아키텍처',
          text: '실시간 API와 고비용 AI 분석을 같은 흐름에 두면 응답 지연과 장애 전파 가능성이 있어, Spring Boot와 AI Worker를 RabbitMQ로 분리했습니다. 데이터는 특성에 따라 PostgreSQL·S3·Redis·Fabric으로 나눴습니다.',
          image: 'img/projects/forenshield/system.jpg',
        },
        {
          title: '데이터 모델링',
          text: '총 19개 엔티티 중 핵심 9개입니다. 분석을 증거 → 요청 → 결과 → 모듈 결과로 나눠 특정 단계만 재시도하거나 모델을 추가할 수 있게 했고, 분석 결과와 발행물을 분리해 이미 발행된 문서는 스냅샷으로 보존합니다.',
          image: 'img/projects/forenshield/data-model.jpg',
        },
        {
          title: '배포 구조',
          text: '팀이 함께 AWS 서울 리전에 구축한 배포 구조입니다. EKS 위에 화면·백엔드·RabbitMQ·AI 서버를 각각 Pod로 두고 ALB로 들어오며, PostgreSQL(RDS)·Redis는 Private 서브넷에 둡니다. AI 추론은 VPN으로 사내 GPU 서버를 호출하고, 배포는 GitHub Actions → ECR → GitOps 저장소 → Argo CD → EKS 롤링 업데이트로 진행됩니다.',
          image: 'img/projects/forenshield/deploy.jpg',
        },
      ],
      stackNote: 'AI 분석 지연과 대용량 증거 파일이 웹 서비스 응답에 영향을 주지 않도록, 분석 작업은 RabbitMQ로 비동기화하고 영상은 S3에 분리 저장했습니다. 아래는 팀 전체 기술 스택이며, 직접 다룬 영역에 담당 표시를 했습니다.',
      stack: [
        { group: 'Backend', mine: true, items: ['Java 17', 'Spring Boot 3', 'Spring Security', 'JWT', 'Spring Data JPA', 'PostgreSQL', 'JUnit 5', 'MockMvc', 'OpenAPI'] },
        { group: 'Frontend', mine: true, items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Chart.js'] },
        { group: 'Messaging·Storage', items: ['RabbitMQ', 'Redis', 'Amazon S3', 'Hyperledger Fabric'] },
        { group: 'AI', items: ['FastAPI', 'PyTorch', 'OpenCV', 'Xception', 'TimeSformer', 'GMFlow', 'TruFor'] },
        { group: 'Infra', items: ['AWS EKS', 'ELB', 'ECR', 'RDS', 'Route 53', 'Argo CD', 'Terraform', 'Docker', 'GitHub Actions'] },
      ],
      work: [
        {
          group: 'Backend',
          // [이름, 한 줄 설명, API (여러 개면 배열)]
          items: [
            ['사건 목록 조회', '권한·검색·정렬을 DB에서 적용해 필요한 사건만 페이징합니다. p95 3.2초 → 0.4초', 'GET /api/v1/cases/me'],
            ['검토 승인', 'PDF·Blockchain 발급을 트랜잭션 밖 Worker로 분리했습니다. 승인 트랜잭션 5,172ms → 16ms', 'POST /api/v1/cases/review-decision'],
            ['대시보드 통계', 'COUNT 4개를 FILTER 집계 하나로 합치고, 동시 요청은 Single-flight로 결과를 공유합니다. SQL 40회 → 1회', 'GET /api/v1/evidences/stats'],
            ['보고서 공개 검증', 'QR로 발행 등록을 조회하는 단계와 사용자 PDF 해시를 비교하는 단계를 나눴습니다.', ['GET /api/v1/public/reports/verify', 'POST /api/v1/public/reports/verify-file-hash']],
          ],
        },
        {
          group: 'Frontend',
          items: [
            ['업무 화면', '사건·증거 관리, AI 분석 결과, 검토·승인, 관리자, 보고서·비교검증 화면을 구현했습니다.'],
            ['분석 진행 상태', '2초 polling, 숨김 탭 요청 생략, 연속 실패·timeout 안내, 완료 후 결과 재조회를 구현했습니다.'],
            ['PDF 무결성 비교', 'Web Crypto API로 브라우저에서 SHA-256을 계산해 파일 대신 해시만 서버로 보냅니다.'],
          ],
        },
        {
          group: '협업',
          items: [
            ['요구사항 추적', 'RQ-ID와 FN-ID를 WBS·Jira에 연결하고 2주 단위 Sprint로 범위와 진행 상황을 공유했습니다.'],
          ],
        },
      ],
      workNote: '영상 업로드, S3, RabbitMQ 파이프라인, AI 모델, AWS 인프라는 팀 구현 범위라 제외했습니다.',
      troubles: [
        {
          title: '10건을 보여 주려고 157,500행을 읽던 사건 목록 조회',
          image: 'img/projects/forenshield/case-list.jpg',
          problem: 'API는 page·size를 받았지만 Repository에는 페이지 조건이 적용되지 않아, 접근 가능한 데이터를 전부 가져온 뒤 Java에서 그룹화·검색·정렬·페이징을 수행했습니다. 요청당 SELECT는 약 7회로 N+1이 아니었고, 병목은 과도한 조회 범위와 객체 변환 비용이었습니다.',
          solution: '사건 식별자 우선 페이징, 단일 DTO Projection, Case Read Model을 비교했습니다. DTO Projection은 SQL과 DTO의 결합도가 커지고 Read Model은 변경 범위가 커서, 기존 Page·DTO 계약을 유지하며 전체 조회만 제거할 수 있는 사건 키 페이징과 상세 Batch 조회를 선택했습니다.',
          result: 'SELECT는 약 7회에서 약 8회로 늘었지만 응답 시간은 크게 줄었습니다. 쿼리 수만으로 목록 API 성능을 판단할 수 없다는 점을 확인했습니다.',
          numbers: [
            ['p95 응답 시간', '3.234초', '0.401초'],
            ['처리 도메인 행', '157,500건', '139건'],
            ['요청당 JVM Allocation', '276.3MiB', '0.933MiB'],
          ],
          condition: '측정 환경: PostgreSQL 16 · 사건 1만 건 · k6 3회 실행 중앙값',
          link: 'https://mini-0923.tistory.com/9',
        },
        {
          title: '외부 응답을 기다리며 DB 연결을 잡고 있던 승인 트랜잭션',
          image: 'img/projects/forenshield/case-approve.jpg',
          problem: '승인 상태 변경부터 PDF 생성, Blockchain 호출까지 하나의 @Transactional 안에서 실행되어, 외부 응답을 기다리는 동안에도 트랜잭션과 DB 연결이 유지됐습니다. DB가 롤백돼도 이미 만든 PDF와 외부 요청은 되돌릴 수 없어 정합성 문제도 남았습니다.',
          solution: '범용 브로커나 Outbox를 새로 도입하는 대신 필요한 발급 작업만 DB에 남겼습니다. 승인 트랜잭션은 상태 변경과 ReportIssueTask(PENDING) 등록만 처리하고, Worker가 FOR UPDATE SKIP LOCKED로 작업을 가져가 PDF·Blockchain 작업을 트랜잭션 밖에서 수행합니다. 실패 시 attemptCount, lastError, nextRetryAt을 남기고, 성공 여부가 불확실한 Blockchain 호출은 무조건 재시도하지 않게 했습니다.',
          result: 'pg_stat_activity와 Hikari 지표로 외부 응답 대기 중 DB 연결이 유지되지 않는 것을 확인했습니다. 이 수치는 승인 트랜잭션 시간이며 전체 발급 완료 시간은 아닙니다.',
          numbers: [['승인 트랜잭션 시간', '5,172ms', '16ms']],
          condition: '측정 환경: Blockchain 응답에 5초 지연을 준 환경',
          link: 'https://mini-0923.tistory.com/15',
        },
        {
          title: '캐시가 비어 있는 순간 몰린 통계 요청의 중복 계산',
          image: 'img/projects/forenshield/case-stats.jpg',
          problem: '대시보드 통계 4개를 각각 COUNT 쿼리로 계산했습니다. 30초 TTL Local Cache가 있어도 같은 사용자의 요청 10개가 동시에 캐시 MISS를 만나면 통계 SQL이 40회 실행됐습니다.',
          solution: '같은 테이블을 조건만 달리해 세는 COUNT 4개를 PostgreSQL FILTER 집계 하나로 합쳤습니다. 이미 계산 중이면 뒤따라온 요청이 CompletableFuture 결과를 공유하도록 userId 기반 Single-flight를 적용했습니다. Redis도 비교했지만 약 30초의 stale을 허용할 수 있는 파생 데이터여서, 네트워크 비용과 장애 대응이 추가되지 않는 Local Cache를 유지했습니다.',
          result: '기존 개별 쿼리와 통합 쿼리의 집계 결과가 같음을 검증했습니다. 프로세스 안의 중복 실행 제어이며, 여러 서버 사이의 전역 제어는 아닙니다.',
          numbers: [['통계 SQL 실행 횟수', '40회', '1회']],
          condition: '측정 환경: 동일 사용자 VU 10 · Cold Cache',
          link: 'https://mini-0923.tistory.com/14',
        },
        {
          title: '완료·실패한 분석까지 취소 경로에 들어가던 상태 조건',
          problem: '기존 로직은 COMPLETED만 취소 불가로 처리해 FAILED 같은 다른 종료 상태도 삭제 경로에 들어갈 수 있었습니다.',
          solution: '취소할 수 없는 상태를 나열하는 대신, 취소할 수 있는 상태를 QUEUED·ANALYZING으로 명시했습니다. 새로운 상태가 추가돼도 보수적으로 동작합니다.',
          result: '완료·실패 요청이 ANALYSIS_NOT_CANCELABLE로 거절되고 DB 상태가 보존되는 것을 MockMvc 테스트로 검증했습니다.',
        },
        {
          title: '역할만 확인하던 검토자 배정에 기관·부서 범위 검증 추가',
          problem: '승인된 reviewer 역할이면 사건 담당자와 다른 부서 사용자도 검토자로 배정될 수 있었습니다. 일부 배정 경로에 사용자와 사건의 기관·부서 관계 검증이 없었습니다.',
          solution: '기관 유형과 정규화한 부서를 함께 비교하는 공통 검증(UserScopeSupport)을 만들어 v2·legacy 배정 경로에 적용했습니다.',
          result: '다른 부서 reviewer 배정이 HTTP 400 INVALID_REVIEWER_SCOPE로 거절되는 것을 통합 테스트로 검증했습니다.',
        },
      ],
    },
  },
  {
    title: '한옥 건축 시뮬레이션 XR',
    slug: 'hanok-xr',
    tag: '개인 기획 · 메타버스·XR 공모전 장려상',
    status: '전북문화산업진흥원 · 2024.11',
    image: 'img/projects/hanok/start.jpg',
    text: '전주 한옥마을 방문객이 한옥을 직접 지으며 역사와 건축 양식을 배우는 XR 콘텐츠 기획입니다. 통계와 관광객 리뷰로 문제를 정의하고, 콘텐츠 흐름과 실현 방안을 혼자 설계했습니다.',
    tech: ['문제 정의', '리뷰 분석', '콘텐츠 설계', '생성형 AI'],
    links: [],
    color: '#E4F1E8',
    detail: {
      subtitle: 'MZ세대가 다시 찾는 한옥 · 생성형 AI를 활용한 XR 콘텐츠 기획',
      summary: '전주 한옥마을 방문객이 한옥의 역사와 건축 과정을 직접 체험하도록 설계한 XR 콘텐츠 기획서입니다.',
      meta: [
        ['공모전', '메타버스·XR 콘텐츠 아이디어 공모전'],
        ['성과', '장려상 (2024.11.07)'],
        ['주최', '전북문화산업진흥원'],
        ['인원', '개인'],
        ['역할', '기획서 작성 전체'],
      ],
      background: [
        ['문제', '전주 한옥마을은 먹거리, 한복 체험, 전동차, 소품숍 등 즐길 거리가 많지만, 정작 한옥 자체를 알리는 콘텐츠는 부족합니다.'],
        ['근거 ①', '지나친 상업화에 대한 부정 평가가 12%로 매년 제기되고, 전통문화 체험 프로그램 부족이 만족도 하락의 원인으로 언급됩니다.'],
        ['근거 ②', '한옥마을 연간 방문객 약 1,000만 명 중 역사관 방문객은 약 5만 명(0.5%)으로, 한옥의 유래와 가치를 알리는 공간이 제 역할을 못 하고 있습니다.'],
        ['근거 ③', '청소년 10명 중 8명 이상이 역사 수업을 다른 과목보다 중요하다고 답했습니다.'],
        ['방향', '한옥과 XR을 결합해 역사를 직접 체험하는 콘텐츠로 방문객의 관심을 한옥으로 이끕니다.'],
      ],
      architecture: [
        {
          title: '콘텐츠 흐름',
          text: '기존 VR·메타버스 콘텐츠가 관광지를 그대로 재현하는 데 초점을 둔다면, 이 콘텐츠는 이용자가 한옥을 직접 지으며 배우는 참여형 콘텐츠입니다.',
          flow: [
            ['시작 화면', '한옥마을 풍경과 튜토리얼'],
            ['기초 다지기', '돌·흙·목재를 고르며 자재 특징 학습'],
            ['뼈대 세우기', '흙벽돌과 나무 기둥 배치'],
            ['지붕 올리기', '기와 종류와 용도 학습'],
            ['완성·감상', '마을 안에 배치하고 감상'],
            ['확장', '경기전 부속 건물 짓기'],
          ],
        },
      ],
      screens: [
        { src: 'img/projects/hanok/start.jpg', title: '시작 화면', text: '전주 한옥마을을 배경으로 시작합니다.' },
        { src: 'img/projects/hanok/materials.jpg', title: '기초 다지기 시안', text: '돌·흙·목재 중 자재를 고릅니다. 화면 시안은 생성형 AI 이미지로 만들었습니다.' },
        { src: 'img/projects/hanok/frame.jpg', title: '뼈대 세우기 시안', text: '나무 기둥과 벽을 직접 배치하며 구조를 익힙니다.' },
        { src: 'img/projects/hanok/visitors.jpg', title: '관광객 현황 조사', text: '전주 한옥마을 연도별 관광객 수를 정리했습니다. (자료: 전주시)' },
        { src: 'img/projects/hanok/reviews.jpg', title: '관광객 리뷰 분석', text: '트립어드바이저와 구글 리뷰를 긍정·중립·부정으로 나눠 봤습니다.' },
        { src: 'img/projects/hanok/review-quotes.jpg', title: '부정 리뷰 키워드', text: '부정 리뷰에서 자주 나온 단어는 "체험"이었습니다.' },
      ],
      work: [
        {
          group: '개인 기획',
          items: [
            ['문제 정의', '관광객 통계, 리뷰, 청소년 역사 인식 조사로 근거를 모았습니다.'],
            ['콘텐츠 설계', '튜토리얼부터 경기전 부속 건물 확장까지 6단계 흐름을 설계했습니다.'],
            ['실현 방안', '기존 3D 모델 활용과 범위 축소로 제작 부담을 줄이고, 지역 사업과의 연계를 제안했습니다.'],
            ['화면 시안', '생성형 AI 이미지로 UI 시안을 만들었습니다.'],
          ],
        },
      ],
      troubles: [
        {
          title: '보는 VR이 아니라 직접 짓는 XR로',
          problem: '기존 VR·메타버스 관광 콘텐츠는 관광지를 그대로 재현하는 데 그쳤고, 지자체 메타버스가 찾는 사람 없이 방치된다는 지적도 나왔습니다.',
          solution: '이용자가 자재를 고르고 기둥과 지붕을 직접 올리며 배우는 참여형 시뮬레이션으로 설계했습니다.',
          result: '관광객 리뷰에서 "체험할 만한 것이 별로 없다"는 불만이 많았던 부분을 직접 해 보는 체험으로 채웠습니다.',
        },
        {
          title: '찾아가야 하는 역사관 대신 즐기며 배우는 체험으로',
          problem: '한옥마을 역사관은 연간 방문객 약 1,000만 명 중 약 5만 명(0.5%)만 찾을 정도로, 한옥의 가치를 알리는 역할을 못 하고 있습니다.',
          solution: '한옥의 역사와 건축 양식을 게임처럼 단계별로 배우는 XR 체험으로 바꾸고, 단계마다 자재 특징과 기와 종류 같은 학습 요소를 넣었습니다.',
          result: '먹거리·소품숍 위주라 한옥 자체를 알 기회가 없던 관광 경험에 한옥을 배우는 경험을 더했습니다.',
        },
        {
          title: '한옥마을 전체 대신 경기전 부속 건물부터',
          problem: '관광지 전체를 새로 3D로 만들면 제작 비용과 시간이 커서, 아이디어가 실제로 만들어지기 어렵습니다.',
          solution: '이미 제작된 한옥마을 메타버스의 3D 모델을 활용하고, 범위를 경기전 부속 건물 중심으로 좁혔습니다.',
          result: '한옥 한 채 모델로도 구현할 수 있게 해 제작 부담을 줄였고, 어진박물관 실감 콘텐츠나 초등 XR 교육으로 넓힐 수 있게 했습니다.',
        },
      ],
    },
  },
  {
    title: '전주비빔밥축제 웹사이트',
    slug: 'bibimbap-festival',
    tag: '미래내일 일경험 · 정글웹 서포터즈 우수상',
    image: 'img/projects/bibimbap/main.jpg',
    text: '미래내일 일경험으로 전주시청에서 2024 전주비빔밥축제 공식 웹사이트를 만들고 운영했습니다. 이 활동으로 정글웹 서포터즈 우수상을 받았습니다.',
    tech: ['웹 빌더(정글웹)', '사이트 구성', '운영·관리'],
    links: [],
    status: '전주시청 · 2024.05 ~ 2024.07',
    color: '#E6F2EA',
    detail: {
      subtitle: '2024 전주비빔밥축제 공식 웹사이트 제작 및 관리',
      summary: '미래내일 일경험으로 전주시청에서 2024 전주비빔밥축제 공식 웹사이트를 만들고 운영했습니다. 이 활동으로 정글웹 서포터즈 우수상을 받았습니다.',
      meta: [
        ['기간', '2024.05 ~ 2024.07'],
        ['소속', '전주시청 · 미래내일 일경험'],
        ['도구', '웹 빌더(정글웹)'],
        ['성과', '정글웹 서포터즈 우수상'],
      ],
      screens: [
        { src: 'img/projects/bibimbap/main.jpg', title: '메인 화면', text: '웹 빌더로 만든 메인 화면입니다.' },
        { src: 'img/projects/bibimbap/notice.jpg', title: '공지사항 게시판', text: '축제 공지사항을 게시했습니다.' },
        { src: 'img/projects/bibimbap/admin.jpg', title: '관리자 · 상점 기본 설정', text: '상점(예약) 기본 정보 등 관리자 화면을 설정했습니다.' },
      ],
      work: [
        {
          group: '담당 업무',
          items: [
            ['사이트 구성', '메인·축제 소개·프로그램·커뮤니티 페이지 제작'],
            ['운영·관리', '공지사항 게시와 사이트 내용 수정'],
            ['관리자 설정', '상점(예약) 기본 정보 등 관리자 화면 설정'],
          ],
        },
      ],
    },
  },
  {
    title: 'FPS 패치 데일리',
    slug: 'fps-patch-daily',
    hidden: true, // 잠시 숨김. 이 줄을 지우면 다시 보입니다
    tag: '개인 프로젝트',
    image: 'img/projects/fps.jpg',
    text: '오버워치 2·발로란트·배틀그라운드의 공식 한국어 패치 노트를 모아 6개 테마와 상향·하향으로 분류합니다. Node.js로 수집기를 만들고, 매일 실행되는 GitHub Actions 워크플로를 구성했습니다.',
    tech: ['Node.js', 'GitHub Actions', 'GitHub Pages'],
    links: [],
    status: '배포 준비 중',
    color: '#E3F0E7',
    detail: {
      subtitle: '공식 패치 노트 자동 수집·테마 분류 사이트',
      summary: '게임마다 형식이 다른 공식 패치 노트를 매일 모아, 무엇이 상향·하향됐고 이벤트·스킨은 무엇이 나왔는지 한 화면에서 볼 수 있게 정리합니다.',
      meta: [
        ['기간', '2026.10.19 ~ 2026.10.21'],
        ['인원', '1인'],
        ['담당', '기획 · 수집기 · 분류 규칙 · 화면 · 자동화'],
        ['상태', '배포 준비 중'],
      ],
      screens: [
        { src: 'img/projects/fps.jpg', title: '최근 패치 브리핑', text: '게임별 최신 패치의 변경 수, 상향·하향, 많이 바뀐 분야를 먼저 보여 줍니다.' },
        { src: 'img/projects/fps/feed.jpg', title: '패치 상세', text: '영웅·스킬별 변경 내용과 수치, 상향·하향 판단을 확인합니다.' },
        { src: 'img/projects/fps/pubg.jpg', title: '게임·테마 필터', text: '게임과 6개 테마를 조합해 필요한 변경 사항만 봅니다.' },
      ],
      architecture: [
        {
          title: '수집부터 화면까지의 흐름',
          text: '데이터가 하루 한 번만 바뀌므로 서버와 DB 없이 예약 실행 작업, JSON 파일, 정적 페이지로 구성했습니다. 워크플로는 작성을 마쳤고, 저장소 공개 전이라 지금까지는 로컬에서 수집을 실행해 확인했습니다.',
          flow: [
            ['GitHub Actions', '매일 09:00(KST) 실행'],
            ['게임별 수집기', '공식 한국어 페이지 3곳을 요청 간격 0.8초로 수집'],
            ['분류 규칙', '6개 테마 분류, 상향·하향과 수치 추출'],
            ['patches.json', '패치 ID로 합쳐 최근 120건 보관'],
            ['GitHub Pages', '빌드 없는 정적 화면으로 제공'],
          ],
        },
      ],
      stackNote: '수집 프로그램과 화면 모두 설치할 패키지 없이 Node.js 표준 기능과 HTML·CSS·JavaScript로 만들었습니다.',
      stack: [
        { group: '수집·분류', mine: true, items: ['Node.js 20', 'fetch', '정규식 규칙'] },
        { group: '화면', mine: true, items: ['HTML', 'CSS', 'JavaScript'] },
        { group: '자동화·배포', mine: true, items: ['GitHub Actions', 'GitHub Pages'] },
      ],
      work: [
        {
          group: '수집·분류',
          items: [
            ['게임별 수집기 3종', '오버워치는 페이지 구조, 발로란트는 사이트맵과 페이지 데이터, 배틀그라운드는 뉴스 목록을 읽어 같은 형식으로 변환합니다.'],
            ['HTML 파서', '외부 라이브러리 없이 제목과 목록을 문서 순서대로 뽑습니다.'],
            ['테마·상향/하향 분류', '변경 항목을 6개 테마로 나누고, 밸런스 항목의 방향과 수치를 추출합니다.'],
            ['누적 저장', '패치 ID로 중복을 합치고, 처음 발견한 날짜를 유지합니다.'],
          ],
        },
        {
          group: '화면·자동화',
          items: [
            ['패치 피드', '날짜별 피드, 게임·테마 필터, 영웅·요원 검색, 최근 2주 밸런스 요약을 구현했습니다.'],
            ['매일 수집 워크플로', '수집, 변경 데이터 커밋, GitHub Pages 배포를 순서대로 실행하도록 작성했습니다.'],
          ],
        },
      ],
      troubles: [
        {
          title: '‘증가’가 항상 상향은 아니었던 밸런스 판단',
          problem: '“재사용 대기시간이 12초에서 13초로 증가”처럼 값이 커질수록 손해인 능력치가 있고, “피해 감소 효과가 35%에서 40%로 증가”처럼 증가와 감소가 한 문장에 함께 나오기도 합니다.',
          solution: '한국어는 서술어가 문장 끝에 오므로 마지막에 나온 증가·감소를 기준으로 보고, 주어가 재사용 대기시간·비용·반동 같은 능력치면 방향을 뒤집었습니다. 판단 이유를 설명할 수 있도록 키워드 규칙으로 구성했습니다.',
          result: '위 두 문장은 각각 하향과 상향으로 판단됩니다. 2026.10.19 수집 기준 패치 11건, 변경 항목 648개를 분류했습니다. 표현이 특이한 문장은 어긋날 수 있어 규칙을 계속 보강해야 합니다.',
        },
        {
          title: '분류 이름이 변경 사항으로 집계되던 문제',
          problem: '패치 노트의 “경쟁전” 같은 짧은 줄은 하위 목록의 제목인데, 변경 항목 1건으로 집계되고 화면에도 변경 내용처럼 표시됐습니다.',
          solution: '바로 아래에 더 깊이 들여쓴 항목이 있는 14자 이하의 줄은 변경 사항에서 빼고, 하위 항목의 대상 이름으로 옮겼습니다.',
          result: '분류 이름은 화면에서 소제목으로 표시되고 변경 수에서 제외됩니다.',
        },
        {
          title: '한 게임의 수집 실패가 전체 갱신을 막지 않게',
          problem: '공식 사이트 구조가 바뀌면 해당 게임의 수집이 실패할 수 있고, 매일 같은 글을 다시 읽으면 오래된 글이 새 글로 표시될 수 있습니다.',
          solution: '게임별로 실패를 따로 처리해 나머지 결과는 저장하고 이전 데이터는 유지합니다. 세 게임이 모두 실패하면 실행을 실패로 끝내고, 패치 ID로 합칠 때 처음 발견한 날짜는 그대로 둡니다.',
          result: '게임별 수집 상태를 화면 상단에 정상·실패로 표시합니다.',
        },
      ],
    },
  },
].filter((p) => !p.hidden)

// photo가 없으면 fill 글자가 폴라로이드에 표시됩니다
export const journey = [
  { year: '2026', title: 'Java · Spring 보안 웹개발 과정', org: 'SK쉴더스 루키즈 개발 트랙 5기', text: '최종 프로젝트 ForenShield AI에서 사건 목록 조회, 검토·승인, 보고서 승인·발행 백엔드를 맡아 최우수상을 받았습니다.', photo: 'img/projects/forenshield.jpg', note: '최우수상' },
  { year: '2024', title: '백엔드 인턴', org: '(주)펀웨이브', text: '방치형 게임의 백엔드 기능을 PHP·SQL로 구현했습니다. 게임 운영 데이터를 확인하는 운영 대시보드, 아이템 강화 처리 로직, 아이템 구매·판매와 데이터 정합성 처리를 맡았습니다.', photo: 'img/photos/game-intern.jpg', note: '보안 유지를 위해 화면을 비식별 처리했습니다.', noteSmall: true },
  { year: '2024', title: '전주비빔밥축제 웹사이트 제작 및 관리', org: '미래내일 일경험 · 전주시청', text: '웹 빌더(정글웹)로 2024 전주비빔밥축제 공식 웹사이트의 메인·축제 소개·프로그램·커뮤니티 페이지를 만들고, 공지사항 게시와 관리자 설정을 맡았습니다. 이 활동으로 정글웹 서포터즈 우수상을 받았습니다.', photo: 'img/photos/bibimbap-festival.jpg', note: '정글웹 서포터즈 우수상' },
  { year: '2024', title: '서비스 기획 · PM 실무 교육', org: 'VR·AR·AI PM 양성과정', text: '서비스 기획과 프로젝트 관리 실무를 학습했습니다.', photo: 'img/photos/pm-certificate.jpg', note: 'PM 과정' },
  { year: '2021', title: '게임콘텐츠(디지털콘텐츠)학과', org: '원광대학교', text: '디지털콘텐츠학과 입학 후 학과명이 변경되어 게임콘텐츠학과를 전공했습니다.', doodle: 'cap' },
]

export const skills = [
  'Java 17', 'Spring Boot', 'Spring Security', 'JdbcTemplate', 'JPA',
  'MariaDB', 'PostgreSQL', 'Redis', 'JUnit 5', 'Testcontainers',
  'AWS EC2', 'Nginx', 'GitHub Actions', 'RabbitMQ', 'React',
]

// 숫자로 보기: value가 굴러가며 표시됩니다
export const scoreboard = [
  { label: '사건 목록 조회 p95', note: '3,234ms에서 단축', value: 401, suffix: 'ms' },
  { label: '승인 트랜잭션', note: '5,172ms에서 단축', value: 16, suffix: 'ms' },
  { label: '통계 SQL 실행', note: '40회에서 감소', value: 1, suffix: '회' },
  { label: '결재함 배지 행 읽기', note: '368,346에서 감소', value: 326, suffix: '행' },
]

// [수상명, 주최, 날짜, 사진]
export const certifications = [
  ['루키즈 개발 트랙 5기 최우수상', 'SK쉴더스', '2026.07.31', 'img/awards/rookies.jpg'],
  ['대한민국 대학생 광고대회(KOSAC) 코삭챌린저상', '문화체육관광부', '2025.05.22', 'img/awards/kosac.jpg'],
  ['미래수송기기 아이디어 해커톤 우수상', 'JST 공유대학', '2025.02.12', 'img/awards/hackathon.jpg'],
  ['메타버스·XR 콘텐츠 아이디어 공모전 장려상', '전북문화산업진흥원', '2024.11.07', 'img/awards/hanok.jpg'],
  ['정글웹 서포터즈 우수상', '전주비빔밥축제 웹사이트 제작', '2024', 'img/photos/bibimbap-festival.jpg'],
]

// 첫 화면 누끼 사진. 고개 돌리는 영상 프레임을 넣으면 from/to 범위를 늘리면 됩니다
export const lookFrames = { from: 0, to: 0 }
export const contactSticker = 'img/stickers/lg/f000.webp'
