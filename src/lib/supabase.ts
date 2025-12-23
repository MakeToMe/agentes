import { createClient } from '@supabase/supabase-js';

import fs from 'fs';
import path from 'path';

// Tenta pegar do process.env primeiro
let supabaseUrl = process.env.SUPABASE_URL;
let supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

// Fallback: Ler direto do arquivo .env se as variáveis não existirem
if (!supabaseUrl || !supabaseServiceKey) {
  try {
    const envPath = path.resolve(process.cwd(), '.env');
    if (fs.existsSync(envPath)) {
      const envContent = fs.readFileSync(envPath, 'utf8');
      const lines = envContent.split(/\r?\n/);
      for (const line of lines) {
        if (line.trim().startsWith('#')) continue;
        const parts = line.split('=');
        if (parts.length >= 2) {
          // Remove BOM (Byte Order Mark) e whitespace
          const key = parts[0].trim().replace(/^\uFEFF/, '');
          const value = parts.slice(1).join('=').trim();
          if (key === 'SUPABASE_URL') supabaseUrl = value;
          if (key === 'SUPABASE_SERVICE_ROLE_KEY') supabaseServiceKey = value;
        }
      }
    }
  } catch (e) {
    console.error('Erro ao ler .env manualmente:', e);
  }
}

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error('Missing Supabase Environment Variables');
}

export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});
