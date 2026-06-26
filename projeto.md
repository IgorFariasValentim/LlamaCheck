🔌 LlamaCheck
Problema: Descobrir se seu PC rola LLMs locais (Llama 3, Phi-3 etc.) sem instalar nada ou adivinhar requisitos confusos.
MVP em 2 horas:
- Detecta RAM/VRAM/CPU via systeminformation (WASM no browser)
- Compara com tabela pré-definida de requisitos (ex: Llama 3 8B = 8GB VRAM + AVX2)
- Mostra checklist claro: ✅ VRAM: 8GB necessários → Sua: 6GB → ❌ Não rola
- Sugere modelo máximo compatível (ex: "Use Phi-3 min GGUF Q4_K_M")
Por que impressiona: Resolve dor universal de devs; README com GIF de specs → resultado imediato prova você traduz complexidade técnica em decisão clara (valor para infra/ML ops).

🚀 LlamaCheck: Seu Checker Prático de Compatibilidade LLM Local
(Inspirado no "Can I Run AI?", mas focado no que importa para seu portfólio)
🔑 O Que Faz (MVP em 4-6 Horas)
Uma página web única onde você:
1️⃣ Seleciona seu hardware (GPU via dropdown, RAM/CPU via campos simples)
→ Ou deixa detectar automaticamente (usando systeminformation via WASM no browser)
2️⃣ Vê um relatório instantâneo com:
✅/❌ Para cada modelo popular (Llama 3 8B/70B, Phi-3, Mistral, Gemma etc.)
Explicação clara do porquê (ex: "VRAM necessária: 12GB → Sua: 8GB → ❌")
Sugestão otimizada (ex: "Use Llama 3 8B quantizado Q4_K_M → ~25 tok/s")
3️⃣ Aprende enquanto usa: Seção "O que significam os B?" com exemplos reais do seu hardware
💡 Por Que é Perfeito para Seu GitHub (Resumo Honesto para Recruiters)
O Que Você Demonstra Como o Projeto Prova Isso Por Que Importa para Recruiters
Tradução de complexidade em decisão clara Transforma specs confusos de LLMs em ✅/❌ acionáveis Habilidade-chave para SRE/DevOps: tornar requisitos técnicos acessíveis a times
Domínio de hardware/browser APIs Usa systeminformation (WASM) para detectar specs locais sem instalação Mostra que você entende limites do browser e soluções criativas (valor para frontend/infra)
UX focada em resultado imediato Zero cadastro, zero texto excessivo — specs → resultado em <10s Prova que você respeita o tempo do usuário (critério para produto sênior)
Stack moderno mas enxuto Vite + React/Tailwind (ou Svelte se preferir) + lógica pura de comparação Demonstrou que você escolhe ferramentas adequadas ao problema, não só as mais populares
📱 Fluxo do Usuário (O Que Vai no GIF do README)
[ Tela inicial: Selecione GPU (RTX 3060) → RAM 32GB → CPU Ryzen 5 ]
        ↓
[ Clica "Verificar Compatibilidade" → loading sutil ]
        ↓
[ Relatório: 
   Llama 3 8B: ✅ VRAM 12GB → Sua: 12GB → ~35 tok/s 
   Llama 3 70B: ❌ VRAM 80GB → Sua: 12GB → ❌ (use offload ou quantização)
   Phi-3 mini: ✅ Roda bem no CPU → ~12 tok/s 
]
        ↓
[ Seção educacional expande: 
   "Seu GTX 3060 tem 12GB VRAM → rola modelos até 13B bem quantizados. 
   Para 70B+, precisa de GPU de servidor ou offload em disco (mais lento)."
]

⚙️ Como Construir (MVP Realista para Fim de Semana)
Stack Recomendado (Escolha um baseado no que você quer destacar):
Frontend: svelte + typescript (mostra versatilidade além do React)
OU react + tailwindcss (mais comum em vagas)
Detecção de Hardware: systeminformation (funciona no browser via WASM — zero instalação necessária)
Lógica de Comparação: Objeto JS simples com requisitos dos modelos (ex: { "llama3-8b": { vram: 12, ram: 8, cpu_avx2: true } })
Deploy: vercel (gratuito, build em 1 comando)s
