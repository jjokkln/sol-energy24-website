import { NextResponse, type NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  // Ein Backslash im Pfad (`/%5C`, meist Scanner) lässt Next nach der Datei
  // `.next/server/pages/%5C.js` suchen und mit 500 abbrechen. Hier endet er als 404.
  if (/%5c|\\/i.test(request.nextUrl.pathname)) {
    return new NextResponse(null, { status: 404 })
  }
  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|images|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
