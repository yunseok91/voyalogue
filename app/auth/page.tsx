'use client'

import { useState, useEffect, Suspense } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { Globe, ArrowLeft, Sparkles, Map as MapIcon, Wallet, ArrowLeftRight } from 'lucide-react'
import { motion } from 'motion/react'
import { signInWithPopup, signInWithRedirect, getRedirectResult, GoogleAuthProvider, signOut } from 'firebase/auth'
import { auth } from '@/lib/firebase'
import { useAuthStore } from '@/features/auth/store'

const googleProvider = new GoogleAuthProvider()
googleProvider.setCustomParameters({ prompt: 'select_account' })

function AuthPageInner() {
  const router       = useRouter()
  const searchParams = useSearchParams()
  const redirectTo   = searchParams.get('redirect') ?? '/trips'
  const errorParam   = searchParams.get('error')
  const suspendedParam = searchParams.get('suspended')

  const { user, resolvedPhotoURL, loading: authLoading } = useAuthStore()
  const [loading,     setLoading]     = useState(false)
  const [error,       setError]       = useState<{ title: string; desc: string } | null>(null)
  const [switching,   setSwitching]   = useState(false)

  /* 리디렉트 로그인 결과 처리 (Safari 등 팝업 차단 브라우저 대응) */
  useEffect(() => {
    getRedirectResult(auth)
      .then(result => { if (result?.user) router.push(redirectTo) })
      .catch(() => {})
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /* 이미 로그인된 경우: switching 모드가 아닐 때만 바로 리다이렉트 */
  useEffect(() => {
    if (!authLoading && user && !switching) router.replace(redirectTo)
  }, [user, authLoading, router, redirectTo, switching])

  const handleGoogle = async () => {
    setError(null)
    setLoading(true)
    setSwitching(true)
    try {
      await signOut(auth).catch(() => {})
      await signInWithPopup(auth, googleProvider)
      router.push(redirectTo)
    } catch (err: unknown) {
      const code = (err as { code?: string }).code ?? ''
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setLoading(false)
        return
      }
      if (code === 'auth/popup-blocked') {
        /* 팝업 차단 시 리디렉트 방식으로 재시도 (Safari iPhone 대응) */
        try {
          await signInWithRedirect(auth, googleProvider)
        } catch {
          setError({ title: '로그인 창을 열지 못했어요', desc: '팝업 차단을 풀고 아래 버튼을 다시 눌러 주세요.' })
          setLoading(false)
        }
        return
      }
      console.error('[auth] Google 로그인 실패', code)
      setError(
        code === 'auth/network-request-failed'
          ? { title: '인터넷 연결을 확인해 주세요', desc: '연결된 뒤 아래 버튼을 다시 눌러 주세요.' }
          : code === 'auth/unauthorized-domain' || code === 'auth/operation-not-allowed'
            ? { title: '지금은 로그인할 수 없어요', desc: '잠시 뒤 다시 시도하거나 문의하기로 알려 주세요.' }
            : { title: '로그인하지 못했어요', desc: '아래 버튼을 다시 눌러 주세요.' }
      )
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex break-keep">

      {/* ── 왼쪽 패널: 브랜드 (컴퓨터) ── */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col justify-between p-14 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1D4ED8 0%, #1e3a8a 100%)' }}
      >
        <div className="absolute -top-20 -left-20 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, #60A5FA20 0%, transparent 70%)' }} />

        <div className="flex items-center gap-2.5 relative z-10">
          <Globe className="w-6 h-6 text-white" />
          <span className="font-black text-xl text-white">Voyalogue</span>
        </div>

        <div className="flex flex-col relative z-10">
          <h2 className="text-4xl xl:text-5xl font-black text-white leading-[1.25] mb-4">
            여행 준비,<br />여기서 시작해요
          </h2>
          <p className="text-[#BFDBFE] text-lg leading-relaxed max-w-md mb-8">
            도시를 고르면 AI가 일정 초안을 짜 주고,<br />같이 가는 사람과 바로 함께 고쳐요.
          </p>
          <div className="flex flex-col gap-3.5">
            {[...FEATURES, FX_FEATURE].map(f => (
              <span key={f.label} className="flex items-center gap-3.5 text-[#DBEAFE] text-[17px] font-bold">
                <FeatureIcon f={f} />
                {f.label}
              </span>
            ))}
          </div>
        </div>

        <Link href="/" className="relative z-10 flex items-center gap-2 h-12 text-[#BFDBFE] hover:text-white text-base font-bold transition-colors w-fit">
          <ArrowLeft className="w-5 h-5" /> 홈으로
        </Link>
      </div>

      {/* ── 오른쪽 패널 ── */}
      <div className="w-full lg:w-1/2 flex flex-col lg:justify-center px-5 sm:px-10 md:px-16 lg:px-24 bg-white min-h-screen lg:min-h-0 pt-2 pb-10 lg:py-0">
        <Link href="/" className="lg:hidden flex items-center gap-1.5 h-12 pr-2 text-gray-700 hover:text-gray-900 text-base font-bold self-start transition-colors">
          <ArrowLeft className="w-5 h-5" /> 홈으로
        </Link>
        <div className="lg:hidden flex items-center gap-2 mt-6 mb-7">
          <Globe className="w-6 h-6 text-blue-700" />
          <span className="font-black text-xl text-blue-700">Voyalogue</span>
        </div>

        <motion.div
          className="max-w-[440px] w-full mx-auto flex flex-col gap-5"
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex flex-col gap-2.5">
            <h1 className="text-[30px] lg:text-[32px] font-black text-gray-900 leading-[1.3]">
              <span className="lg:hidden">여행 준비,<br />여기서 시작해요</span>
              <span className="hidden lg:inline">시작해볼까요?</span>
            </h1>
            <p className="text-base text-gray-600 leading-relaxed">
              Google 계정 하나로 가입과 로그인을 함께 해요.
            </p>
          </div>

          <div className="lg:hidden flex flex-col gap-3 my-1">
            {FEATURES.map(f => (
              <span key={f.label} className="flex items-center gap-3.5 text-base font-bold text-gray-800">
                <FeatureIcon f={f} />
                {f.label}
              </span>
            ))}
          </div>

          {errorParam === 'beta_full' && (
            <Notice tone="orange" title="지금은 새 가입을 받지 않아요" desc="자리가 생기면 다시 열어요." />
          )}

          {suspendedParam === '1' && (
            <Notice tone="red" title="이용이 정지된 계정이에요"
              desc={<><Link href="/contact" className="underline font-bold">문의하기</Link>에서 알려 주시면 확인해 드려요.</>} />
          )}

          {/* 이미 로그인된 경우: 현재 계정 표시 */}
          {user && !authLoading && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 border border-gray-200 rounded-2xl px-4 py-3.5">
                {resolvedPhotoURL
                  ? <img src={resolvedPhotoURL} alt="" className="w-11 h-11 rounded-full flex-shrink-0" referrerPolicy="no-referrer" />
                  : <div className="w-11 h-11 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 text-white font-black text-lg">
                      {(user.displayName ?? user.email ?? '?')[0].toUpperCase()}
                    </div>
                }
                <div className="flex-1 min-w-0">
                  <p className="text-base font-bold text-gray-900 truncate">{user.displayName ?? '사용자'}</p>
                  <p className="text-[15px] text-gray-500 truncate">{user.email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => router.push(redirectTo)}
                className="w-full h-14 bg-blue-600 hover:bg-blue-700 rounded-2xl text-[17px] font-bold text-white transition-colors"
              >
                이 계정으로 계속하기
              </button>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-[15px] text-gray-500">다른 계정으로 로그인</span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>
            </div>
          )}

          {error && <Notice tone="red" title={error.title} desc={error.desc} />}

          <button
            type="button"
            onClick={handleGoogle}
            disabled={loading}
            className="w-full h-14 border border-gray-300 rounded-2xl text-[17px] font-bold text-gray-900 bg-white hover:bg-gray-50 transition-colors flex items-center justify-center gap-3 disabled:opacity-60 shadow-sm"
          >
            {loading
              ? <span className="w-5 h-5 border-2 border-gray-300 border-t-gray-600 rounded-full animate-spin" />
              : <>
                  <svg className="w-[22px] h-[22px] flex-shrink-0" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  {user ? '다른 Google 계정으로 로그인' : 'Google로 계속하기'}
                </>
            }
          </button>

          <p className="text-sm text-gray-500 text-center leading-relaxed -mt-1">
            계속하면 <Link href="/terms" className="underline text-gray-700">이용약관</Link>과{' '}
            <Link href="/privacy" className="underline text-gray-700">개인정보처리방침</Link>에 동의하는 것으로 봐요.
          </p>
        </motion.div>
      </div>
    </div>
  )
}

type Feature = { label: string; color: string; Icon: typeof Sparkles }
const FEATURES: Feature[] = [
  { label: 'AI가 일정 초안을 짜 줘요',     color: '#7C3AED', Icon: Sparkles },
  { label: '하루 동선을 지도로 봐요',       color: '#0D9488', Icon: MapIcon },
  { label: '같이 쓴 돈은 자동으로 나눠요',  color: '#EA580C', Icon: Wallet },
]
const FX_FEATURE: Feature = { label: '엔·달러로 써도 원화로 보여줘요', color: '#DB2777', Icon: ArrowLeftRight }

function FeatureIcon({ f }: { f: Feature }) {
  return (
    <span className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-[0_2px_6px_rgba(0,0,0,0.18)]"
      style={{ background: f.color }}>
      <f.Icon className="w-5 h-5 text-white" strokeWidth={2.2} />
    </span>
  )
}

function Notice({ tone, title, desc }: { tone: 'red' | 'orange'; title: string; desc: React.ReactNode }) {
  const c = tone === 'red'
    ? { box: 'bg-red-50 border-red-200', t: 'text-red-800', d: 'text-red-700', dot: 'bg-red-600' }
    : { box: 'bg-orange-50 border-orange-200', t: 'text-orange-800', d: 'text-orange-700', dot: 'bg-orange-600' }
  return (
    <div role="alert" className={`flex items-start gap-3 border rounded-2xl px-4 py-3.5 ${c.box}`}>
      <span className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-white text-sm font-black mt-px ${c.dot}`}>!</span>
      <div className="min-w-0">
        <p className={`text-base font-bold ${c.t}`}>{title}</p>
        <p className={`text-[15px] mt-0.5 leading-relaxed ${c.d}`}>{desc}</p>
      </div>
    </div>
  )
}

export default function AuthPage() {
  return (
    <Suspense>
      <AuthPageInner />
    </Suspense>
  )
}
