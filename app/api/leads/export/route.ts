import { NextResponse } from 'next/server';
import { exportLeadsCsvString, verifyAdminSession } from '@/actions/admin-leads';

export async function GET() {
  try {
    const auth = await verifyAdminSession();
    if (!auth.authorized) {
      return new NextResponse('Unauthorized access', { status: 401 });
    }

    const csvContent = await exportLeadsCsvString();
    const dateStr = new Date().toISOString().split('T')[0];

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="kelvyra-leads-${dateStr}.csv"`,
        'Cache-Control': 'no-store, max-age=0',
      },
    });
  } catch (error) {
    console.error('Error generating CSV export:', error);
    return new NextResponse('Failed to export leads', { status: 500 });
  }
}
