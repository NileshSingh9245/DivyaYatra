import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const requestUrl = new URL(request.url)
  const code = requestUrl.searchParams.get('code')
  const next = requestUrl.searchParams.get('next') || '/user/dashboard'

  if (code) {
    const supabase = await createClient()
    
    try {
      const { error } = await supabase.auth.exchangeCodeForSession(code)
      
      if (error) {
        // Even if there's an error, the user might already be verified
        // Check if they have a session
        const { data: { session } } = await supabase.auth.getSession()
        
        if (session) {
          // User is authenticated, redirect with success message
          return NextResponse.redirect(
            new URL(`${next}?verified=true`, requestUrl.origin)
          )
        }
        
        // Genuine error, redirect to login with error
        return NextResponse.redirect(
          new URL(`/auth/login?error=verification_failed`, requestUrl.origin)
        )
      }
      
      // Successfully exchanged code for session
      return NextResponse.redirect(
        new URL(`${next}?verified=true`, requestUrl.origin)
      )
    } catch (error) {
      console.error('Auth callback error:', error)
      return NextResponse.redirect(
        new URL('/auth/login?error=callback_error', requestUrl.origin)
      )
    }
  }

  // No code provided, redirect to home
  return NextResponse.redirect(new URL('/', requestUrl.origin))
}
