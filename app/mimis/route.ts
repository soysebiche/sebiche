import { NextResponse } from 'next/server'

// Dynamic print-QR target for Mimi's Pizzeria event banners.
// The vinyl banner QR encodes https://www.sebiche.com/mimis
// To retarget it (menu, online ordering, a campaign, etc.), change
// DESTINATION below and deploy to production on the main branch.
// Keep this as a 302 (temporary) so scanners and browsers do not
// cache the old destination.
const DESTINATION = 'https://www.instagram.com/mimispizzeriadallas'

export function GET() {
  return NextResponse.redirect(DESTINATION, 302)
}

export function HEAD() {
  return NextResponse.redirect(DESTINATION, 302)
}
