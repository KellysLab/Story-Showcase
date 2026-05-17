import { getSupabaseClient } from '@/storage/database/supabase-client';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const client = getSupabaseClient();
  const { searchParams } = new URL(request.url);
  const target_id = searchParams.get('target_id');
  const target_type = searchParams.get('target_type');
  const type = searchParams.get('type');

  try {
    let query = client
      .from('interactions')
      .select('*')
      .order('created_at', { ascending: false });

    if (target_id) {
      query = query.eq('target_id', target_id);
    }
    if (target_type) {
      query = query.eq('target_type', target_type);
    }
    if (type) {
      query = query.eq('type', type);
    }

    const { data, error } = await query.limit(100);
    if (error) throw new Error(`查询失败: ${error.message}`);
    return NextResponse.json({ data });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const client = getSupabaseClient();
  try {
    const body = await request.json();
    const { data, error } = await client
      .from('interactions')
      .insert(body)
      .select();
    if (error) throw new Error(`插入失败: ${error.message}`);
    return NextResponse.json({ data });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
