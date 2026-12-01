import { NextResponse } from 'next/server';
import { getSemuaMenu, setSemuaMenu } from '@/app/lib/MenuStore';

// GET /api/menu/:id
export async function GET(_request: any, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params; // Wajib await params di Next.js 16
    const menu = (getSemuaMenu() ?? []).find((m: { id: number; }) => m.id === Number(id));

    if (!menu) {
        return NextResponse.json(
            { pesan: `Menu dengan ID ${id} tidak ditemukan.` },
            { status: 404 }
        );
    }

    return NextResponse.json({ data: menu }, { status: 200 });
}

// PATCH /api/menu/:id
export async function PATCH(request: { json: () => Promise<any>; }, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const menu = (getSemuaMenu() ?? []).find((m: { id: number; }) => m.id === Number(id));

    if (!menu) {
        return NextResponse.json(
            { pesan: `Menu dengan ID ${id} tidak ditemukan.` },
            { status: 404 }
        );
    }

    try {
        const body = await request.json();
        if (typeof body.tersedia === 'boolean') menu.tersedia = body.tersedia;
        if (typeof body.harga === 'number' && body.harga > 0) menu.harga = body.harga;

        return NextResponse.json(
            { pesan: 'Data menu berhasil diperbarui.', data: menu },
            { status: 200 }
        );
    } catch {
        return NextResponse.json(
            { pesan: 'Format JSON tidak valid.' },
            { status: 400 }
        );
    }
}

// DELETE /api/menu/:id
export async function DELETE(_request: any, { params }: any) {
    const { id } = await params;
    const daftarMenu = getSemuaMenu() ?? [];
    const ada = daftarMenu.some((m: { id: number; }) => m.id === Number(id));

    if (!ada) {
        return NextResponse.json(
            { pesan: `Menu dengan ID ${id} tidak ditemukan.` },
            { status: 404 }
        );
    }

    setSemuaMenu(daftarMenu.filter((m: { id: number; }) => m.id !== Number(id)));
    return NextResponse.json(
        { pesan: `Menu dengan ID ${id} berhasil dihapus.` },
        { status: 200 }
    );
}