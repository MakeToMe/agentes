import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST() {
    try {
        const cookieStore = cookies();

        cookieStore.delete('sb-access-token');
        cookieStore.delete('sb-refresh-token');

        return NextResponse.json(
            { message: 'Logout realizado com sucesso' },
            { status: 200 }
        );
    } catch (error) {
        return NextResponse.json(
            { error: 'Erro ao conectar ao servidor' },
            { status: 500 }
        );
    }
}
