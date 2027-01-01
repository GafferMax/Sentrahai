// Switched off on 2026-12-30: no page uses this endpoint. It calls no AI model and reads no key or request body.
// Before it answers again it needs sign-in, a limit per account and a daily budget, as the Sentrapedia workspace has.
export function POST() {
  return Response.json(
    {
      status: 'DISABLED',
      error: 'sentra_assist_disabled',
      message: 'Sentra Assist di situs ini dinonaktifkan.',
    },
    { status: 503, headers: { 'Cache-Control': 'no-store' } },
  )
}
