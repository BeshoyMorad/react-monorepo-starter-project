import { NextResponse } from 'next/server';
import { userById } from '@/data/users';

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return NextResponse.json(userById(id));
}
