import { NextResponse } from 'next/server';

import { getDb } from 'src/lib/firebase/firebase-admin';

export async function GET() {
  try {
    const db = getDb();

    const snapshot = await db.collection('vendors').get();

    const items = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    let activeCount = 0;
    for (const item of items) {
      if (item.isActive === true) {
        activeCount += 1;
      }
    }

    console.log(`[GET /api/assignment5/partC] found ${items.length} items`);

    return NextResponse.json({
      count: items.length,
      activeCount,
      items: items.map((i) => ({
        id: i.id,
        name: i.name || 'Untitled',
      })),
    });
  } catch (error) {
    console.error('[GET /api/assignment5/partC] error =', error);
    return NextResponse.json(
      { error: error.message || 'Unknown error' },
      { status: 500 }
    );
  }
}