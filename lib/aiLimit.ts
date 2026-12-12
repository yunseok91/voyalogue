export const AI_DAILY_LIMIT = 3

/* 한국 사용자 기준으로 자정에 횟수가 초기화되도록 KST 날짜를 씀 */
export function kstToday(): string {
  return new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10)
}
