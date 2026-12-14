# Voyalogue 작업 규칙

이 문서는 매 세션 자동으로 로드됩니다. 이전 세션에서 반복됐던 실수와 사용자 피드백을 반영한 표준 작업 방식입니다.

## 배포 정책 (반드시 지킬 것)

**push(=배포 트리거) 전에는 항상 "배포할까요?"라고 먼저 묻고, 사용자가 동의한 뒤에만 push합니다. 예외 없이 항상.** 수정/커밋까지는 알아서 진행해도 되지만, 그 다음 push는 반드시 확인을 받습니다.

- 기본값은 "모아서 배포"입니다 — 요청마다 바로 push하지 마세요.
- 사용자가 연속으로 여러 개의 수정 요청을 보내는 중이면, 각각 로컬에서 수정 + 타입체크(`npx tsc --noEmit -p .`) + 빌드(`npm run build`) + 커밋까지만 하고, **몇 개 모였거나 자연스러운 끊는 지점에서 "지금까지 N개 고쳤는데 배포할까요?"라고 물어본 뒤 동의하면 push**합니다.
- 블로킹 이슈(AI 생성 실패, 결제 실패 등)를 고친 경우도 마찬가지로 먼저 물어보고 push — 급한 건이면 질문과 동시에 바로 답이 올 테니 그래도 반드시 묻고 넘어갈 것.
- 프로덕션 curl 검증(Monitor로 폴링하는 것 포함)도 매 수정마다 하지 말고, 배포 직후 한 번에 묶어서 확인하세요. 외부 API(Gemini, Google Places) 관련 변경처럼 로컬에서 재현 안 되는 것만 예외적으로 프로덕션에서 직접 검증합니다.
- 커밋은 기능 단위로 쪼개도 되지만, **push는 항상 사용자 확인 후 배치로** — "커밋 여러 개 → 확인 질문 → push 한 번"이 기본 패턴입니다.

## UX — 물어보지 않아도 항상 고려할 것

사용자가 매번 "UX 고려해서 수정해줘"라고 말하게 하지 말 것. 아래는 기본으로 항상 체크합니다.

- **모바일 레이아웃**: 새 UI 요소를 추가하거나 기존 요소를 건드릴 때, 좁은 뷰포트(~390px)에서 내용이 잘리거나 넘치지 않는지 확인. `overflow-x-hidden`이 걸린 컨테이너 안의 flex row는 내용 길이가 가변적이면 `flex-wrap`을 기본으로 고려.
- **모달**: 제목 + 닫기(X) 버튼은 본문과 분리된 고정(sticky/flex-shrink-0) 헤더에 둘 것. 본문만 스크롤되게.
- **삭제 동작**: 파괴적 액션은 전체 모달을 띄우기보다 가벼운 인라인 확인("삭제할까요? 취소/삭제")을 우선 고려. 같은 화면에 삭제 버튼이 여러 종류(개별/일괄) 있으면 라벨로 명확히 구분.
- **배너/조건부 UI**: 배너 노출 조건이 실제로 그 배너 문구가 말하는 것과 정확히 일치하는지 확인. 간접 지표(금액 차이 등)로 직접적인 조건("참여자가 다름")을 대신 판단하지 말 것 — 나중에 둘이 어긋나는 버그가 됨.
- 작은 수정이라도 "기능은 되는데 보기 불편한" 상태로 끝내지 말고, 위 체크리스트를 거친 뒤 완료로 간주.

## 알려진 함정 (같은 실수 반복 금지)

- **Firestore 문서를 로컬 객체로 읽을 때는 항상 `{ ...d.data(), id: d.id }` 순서로 쓸 것 (`id`를 스프레드 뒤에).** `{ id: d.id, ...d.data() }`처럼 앞에 쓰면, 혹시라도 저장된 데이터 안에 `id`라는 필드가 섞여 있을 경우(예: 문서를 복사해서 새로 만들 때 기존 객체를 통째로 스프레드하는 실수) 그 오염된 값이 실제 문서 id를 덮어써버림 — 실제 문서 id가 항상 최종적으로 이기도록 순서를 고정해두는 게 안전함. (2026-10-03, Day 이동 기능의 `addDoc`이 `id` 필드까지 복사해서 저장한 게 원인 — 복사된 것처럼 보이거나 삭제해도 되살아나는 증상으로 나타남. `addDoc` 쪽도 `id` 제외하도록 고쳤지만, 읽는 쪽도 항상 이 순서를 지켜서 비슷한 실수가 또 나도 방어되게 할 것. `app/trips/[tripId]/page.tsx`, `app/trips/[tripId]/overview/page.tsx`, `app/share/[code]/page.tsx`의 PlanItem 로드 지점 전부 이 순서로 통일함.)
- **Firestore `updateDoc`/`addDoc` payload에 `undefined` 값이 들어가면 조용히 실패함.** 사용자가 안 건드린 필드(예: 메모, 통화)가 초기값부터 `undefined`일 수 있으니 항상 `?? ''`/`?? 0`/`?? null` 폴백을 걸 것. 실패를 사용자가 알 수 있게 `try/catch` + 에러 알림도 항상 추가.
- **Gemini 모델명을 특정 날짜 스냅샷으로 하드코딩하지 말 것.** 구글이 예고 없이 단종시킴(`gemini-2.0-flash` 단종 경험). `-latest` 계열 별칭을 쓰되, 구조화 출력(responseSchema) 요청에서 유독 503(과부하)이 날 수 있으니 `app/api/ai-trip-plan/route.ts`의 다중 모델 폴백 체인(`MODEL_CHAIN`) 패턴을 유지/확장할 것.
- **Gemini 429는 두 종류로 구분할 것.** 결제·선불 크레딧 문제(`prepayment`/`billing`/`credits`)는 프로젝트 전체가 막힌 것이라 즉시 포기. 그 외 429(모델별 하루 무료 한도 초과)는 무료 한도가 모델마다 따로라서 `MODEL_CHAIN`의 다음 모델로 넘기면 됨. `thinkingLevel: LOW`는 품질 차이 없이 응답을 약 2배 빠르게 함(2026-12 측정).
- **AI 하루 사용 횟수는 서버가 `aiUsage/{uid}`(보안 규칙에 없어서 브라우저 접근 불가)에 세고 제한함.** `users/{uid}.aiUsageDate/aiUsageCount`는 화면 표시용 사본일 뿐 — 사용자가 직접 고칠 수 있으니 절대 제한 판단에 쓰지 말 것. 날짜는 `lib/aiLimit.ts`의 `kstToday()`(한국 자정 기준). 서버 판단엔 `FIREBASE_SERVICE_ACCOUNT_KEY`(서비스 계정 JSON 전체)가 필요하고, 없으면 AI 생성이 503으로 막힘 — Vercel에 먼저 넣고 배포할 것.
- **`firebase-admin`은 v13으로 유지.** v14는 Node 22 이상이 필요해서 로컬(Node 21)에서 `@google-cloud/firestore`가 설치되지 않아 빌드가 깨짐. `next.config.ts`의 `serverExternalPackages: ['firebase-admin']`도 지우지 말 것(없으면 jose 번들 오류).
- **Gemini API 키와 Firebase 프로젝트는 같은 Google Cloud 프로젝트일 필요가 없음.** `GEMINI_API_KEY`는 결제 계정이 아예 안 걸린 프로젝트([voyageup 쪽과 별개])에 둬야 진짜 무료 티어로 동작. Firebase Storage(`voyageup-1ab49`)는 결제 켜져 있어야 함. 둘을 같은 프로젝트로 맞추려고 하지 말 것.
- **Vercel 서버리스 함수에서 외부 API(Google Places 등) 호출 시 타임아웃을 넉넉히 줄 것.** 로컬에서는 즉시 성공해도 Vercel의 콜드 네트워크 지연 때문에 짧은 `AbortSignal.timeout`으로는 실패함. `export const maxDuration`도 함께 고려.
- **`app/trips/[tripId]/page.tsx`와 `app/share/[code]/page.tsx`는 ItemRow/StarRow 같은 UI 컴포넌트를 각자 독립적으로 중복 구현하고 있음(공유 모듈 아님).** 한쪽에서 레이아웃/스타일 버그를 고치면 다른 쪽엔 자동 반영 안 됨 — 카드 UI 관련 수정은 두 파일 다 grep해서 똑같은 패턴이 있는지 확인하고 같이 고칠 것. (2026-10-03, 별점 줄바꿈 수정이 trips 페이지에만 들어가고 share 페이지엔 안 들어가서 재발)
- **좌우 리사이즈 가능한 패널(`leftWidth`, `app/trips/[tripId]/page.tsx`)의 최소 너비는 카드 내용이 잘리지 않는 선에서 잡을 것.** `flex-wrap`만으론 한계가 있음 — 패널이 너무 좁아지면 결국 잘림. 최소값은 340px 이상 유지.

## 참고

- 작업 환경: 2026-12-14부터 맥북 프로에서만 작업 (Node 26, nvm으로 설치). SSH로 접속해서 쓰므로 키체인을 못 읽음 → GitHub push 인증은 `credential.helper store`(`~/.git-credentials`) 사용.
- 프로덕션: `voyalogue.vercel.app` (Vercel, GitHub `main` push 시 자동 배포)
- AI 일정 생성: `app/api/ai-trip-plan/route.ts`, 폼: `components/AiTripPlanner.tsx`
- 여행 상세 페이지: `app/trips/[tripId]/page.tsx` (대형 파일, 6000줄+ — 수정 전 관련 영역만 grep으로 찾아서 작업)
