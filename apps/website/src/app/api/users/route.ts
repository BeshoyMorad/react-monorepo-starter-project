import { NextResponse } from 'next/server';
import { USERS } from '@/data/users';

export function GET() {
  return NextResponse.json(Object.values(USERS));
}
