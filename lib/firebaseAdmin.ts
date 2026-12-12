import { cert, getApps, initializeApp } from 'firebase-admin/app'
import { getAuth } from 'firebase-admin/auth'
import { getFirestore } from 'firebase-admin/firestore'

/* FIREBASE_SERVICE_ACCOUNT_KEY = Firebase 콘솔 › 프로젝트 설정 › 서비스 계정에서 받은 JSON 전체 */
export function getAdmin() {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_KEY
  if (!raw) return null
  try {
    const app = getApps()[0] ?? (() => {
      const sa = JSON.parse(raw)
      return initializeApp({
        credential: cert({ projectId: sa.project_id, clientEmail: sa.client_email, privateKey: sa.private_key }),
      })
    })()
    return { auth: getAuth(app), db: getFirestore(app) }
  } catch (err) {
    console.error('[firebaseAdmin] FIREBASE_SERVICE_ACCOUNT_KEY를 읽지 못함', err)
    return null
  }
}
