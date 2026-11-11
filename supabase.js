// Endereço principal do projeto
const SUPABASE_URL = 'https://nnqashemjwbqkwgqhfwn.supabase.co';

// Chave pública do projeto
const SUPABASE_ANON_KEY = 'sb_publishable__YdNYIzobkD-282_WV8I9w_t1PtPMRP';

// Criar a conexão com o Supabase
const clienteSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);