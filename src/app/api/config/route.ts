import { getSupabaseClient } from '@/storage/database/supabase-client';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const client = getSupabaseClient();
  const { searchParams } = new URL(request.url);
  const key = searchParams.get('key');

  try {
    if (key) {
      const { data, error } = await client
        .from('site_config')
        .select('*')
        .eq('key', key)
        .maybeSingle();
      if (error) throw new Error(`查询失败: ${error.message}`);
      return NextResponse.json({ data });
    }

    const { data, error } = await client
      .from('site_config')
      .select('*');
    if (error) throw new Error(`查询失败: ${error.message}`);
    return NextResponse.json({ data });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
