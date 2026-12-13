import Script from 'next/script'

/* 글이 있는 공개 페이지에만 넣을 것. 로그인 화면·여행 편집 화면처럼 콘텐츠가 없는 곳에
   자동 광고가 뜨면 애드센스 정책 위반("콘텐츠 없는 화면의 광고")이라 전역 layout에 두지 않음 */
export function AdSenseScript() {
  return (
    <Script
      id="google-adsense"
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6889911728160635"
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  )
}
