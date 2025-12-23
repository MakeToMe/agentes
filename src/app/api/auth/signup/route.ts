import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

export async function POST(request: Request) {
    try {
        const { email, password, fullName } = await request.json();

        if (!email || !password || !fullName) {
            return NextResponse.json(
                { error: 'Nome, email e senha são obrigatórios.' },
                { status: 400 }
            );
        }

        // 1. Criar usuário no Auth do Supabase
        const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
            email,
            password,
            email_confirm: true, // Auto-confirmar para simplificar o teste, ajuste conforme necessidade de prod
            user_metadata: { full_name: fullName }
        });

        if (authError) {
            return NextResponse.json({ error: authError.message }, { status: 400 });
        }

        if (!authData.user) {
            return NextResponse.json({ error: 'Erro ao criar usuário.' }, { status: 500 });
        }

        // 2. Criar perfil na tabela ag_profiles
        const { error: profileError } = await supabaseAdmin
            .from('ag_profiles')
            .insert({
                id: authData.user.id,
                email: email,
                full_name: fullName
            });

        if (profileError) {
            // Rollback: deletar usuário se falhar na criação do perfil para manter consistência
            await supabaseAdmin.auth.admin.deleteUser(authData.user.id);
            return NextResponse.json(
                { error: 'Erro ao criar perfil do usuário: ' + profileError.message },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { message: 'Usuário criado com sucesso!', user: authData.user },
            { status: 201 }
        );

    } catch (error: any) {
        return NextResponse.json(
            { error: 'Erro interno do servidor.' },
            { status: 500 }
        );
    }
}
