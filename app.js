/* ==========================================================================
   LLAMACHECK - LOGIC, HARDWARE DETECTION & INTERACTIVE UTILITIES
   ========================================================================== */

// --- Models Database ---
const modelsDb = [
  {
    id: "deepseek-r1-1.5b",
    name: "DeepSeek R1 Distill Qwen 1.5B",
    publisher: "DeepSeek",
    tagline: "Raciocínio profundo ultra-rápido para hardware básico.",
    category: "lightweight",
    paramSize: 1.5,
    minVram: 1.4,
    minRam: 3.0,
    ollamaCmd: "ollama run deepseek-r1:1.5b",
    speedFactor: 1.8,
    description: "Modelo destilado do Qwen 1.5B treinado com Chain-of-Thought (CoT). Excelente velocidade de resposta mesmo em laptops modestos.",
    quants: { Q4_K_M: "1.1 GB", Q8_0: "1.6 GB", FP16: "3.0 GB" }
  },
  {
    id: "llama-3-2-1b",
    name: "Llama 3.2 1B Instruct",
    publisher: "Meta",
    tagline: "O menor modelo oficial da Meta, ideal para tarefas de texto simples.",
    category: "lightweight",
    paramSize: 1.2,
    minVram: 1.2,
    minRam: 2.0,
    ollamaCmd: "ollama run llama3.2:1b",
    speedFactor: 2.0,
    description: "Altamente otimizado para dispositivos móveis e CPUs. Consumo mínimo de recursos, ideal para classificação rápida de texto.",
    quants: { Q4_K_M: "0.9 GB", Q8_0: "1.3 GB", FP16: "2.5 GB" }
  },
  {
    id: "llama-3-2-3b",
    name: "Llama 3.2 3B Instruct",
    publisher: "Meta",
    tagline: "Excelente para escrita criativa e resumos em hardware leve.",
    category: "lightweight",
    paramSize: 3.2,
    minVram: 2.5,
    minRam: 6.0,
    ollamaCmd: "ollama run llama3.2:3b",
    speedFactor: 1.4,
    description: "Modelo ideal para dispositivos de borda, notebooks e CPUs. Entrega excelente fluidez de texto em português e raciocínio prático.",
    quants: { Q4_K_M: "2.0 GB", Q8_0: "3.4 GB", FP16: "6.4 GB" }
  },
  {
    id: "gemma-2-2b",
    name: "Gemma 2 2B Instruct",
    publisher: "Google",
    tagline: "Ultra-leve, inteligente e muito rápido em quase qualquer máquina.",
    category: "lightweight",
    paramSize: 2.6,
    minVram: 2.2,
    minRam: 4.0,
    ollamaCmd: "ollama run gemma2:2b",
    speedFactor: 1.5,
    description: "Desenvolvido com o rigor técnico do Google. Possui uma das melhores inteligências por parâmetro da atualidade.",
    quants: { Q4_K_M: "1.6 GB", Q8_0: "2.8 GB", FP16: "5.2 GB" }
  },
  {
    id: "phi-3-mini",
    name: "Phi-3 Mini 3.8B",
    publisher: "Microsoft",
    tagline: "Raciocínio lógico potente em tamanho super compacto.",
    category: "lightweight",
    paramSize: 3.8,
    minVram: 3.2,
    minRam: 8.0,
    ollamaCmd: "ollama run phi3",
    speedFactor: 1.2,
    description: "Foco em lógica e raciocínio avançado usando dados de treino sintéticos refinados. Roda muito bem na CPU.",
    quants: { Q4_K_M: "2.2 GB", Q8_0: "4.1 GB", FP16: "7.6 GB" }
  },
  {
    id: "qwen-2-5-coder-1-5b",
    name: "Qwen 2.5 Coder 1.5B",
    publisher: "Alibaba",
    tagline: "Autocompletar de código e edição veloz na sua máquina local.",
    category: "lightweight",
    paramSize: 1.5,
    minVram: 1.4,
    minRam: 4.0,
    ollamaCmd: "ollama run qwen2.5-coder:1.5b",
    speedFactor: 1.8,
    description: "Especializado em engenharia de software e programação. Excelente para extensões de VS Code e copilot local.",
    quants: { Q4_K_M: "1.1 GB", Q8_0: "1.6 GB", FP16: "3.0 GB" }
  },
  {
    id: "llama-3-1-8b",
    name: "Llama 3.1 8B Instruct",
    publisher: "Meta",
    tagline: "Modelo clássico com janela de contexto expandida de 128k.",
    category: "midweight",
    paramSize: 8.0,
    minVram: 5.5,
    minRam: 12.0,
    ollamaCmd: "ollama run llama3.1",
    speedFactor: 1.0,
    description: "Versão otimizada do Llama 3 com contexto muito maior. Ideal para análise de textos longos e PDFs em lote.",
    quants: { Q4_K_M: "4.7 GB", Q8_0: "8.5 GB", FP16: "16.0 GB" }
  },
  {
    id: "llama-3-8b",
    name: "Llama 3 8B Instruct",
    publisher: "Meta",
    tagline: "O padrão ouro para assistentes gerais de uso cotidiano.",
    category: "midweight",
    paramSize: 8.0,
    minVram: 5.5,
    minRam: 12.0,
    ollamaCmd: "ollama run llama3",
    speedFactor: 1.05,
    description: "Extremamente conversacional, ótimo suporte a formatações complexas e respostas expressivas.",
    quants: { Q4_K_M: "4.7 GB", Q8_0: "8.5 GB", FP16: "16.0 GB" }
  },
  {
    id: "deepseek-r1-8b",
    name: "DeepSeek R1 Distill Llama 8B",
    publisher: "DeepSeek",
    tagline: "Modelo de raciocínio lógico profundo destilado do Llama 3.",
    category: "midweight",
    paramSize: 8.0,
    minVram: 5.5,
    minRam: 12.0,
    ollamaCmd: "ollama run deepseek-r1:8b",
    speedFactor: 0.9,
    description: "Destilado usando a técnica de raciocínio profundo (Chain of Thought). Excelente para resolver problemas de matemática e lógica passo a passo.",
    quants: { Q4_K_M: "4.7 GB", Q8_0: "8.5 GB", FP16: "16.0 GB" }
  },
  {
    id: "qwen-2-5-7b",
    name: "Qwen 2.5 7B",
    publisher: "Alibaba",
    tagline: "Modelo multilíngue robusto com alta qualidade em português.",
    category: "midweight",
    paramSize: 7.2,
    minVram: 5.0,
    minRam: 12.0,
    ollamaCmd: "ollama run qwen2.5:7b",
    speedFactor: 1.05,
    description: "Muito competitivo com o Llama 3, com desempenho superior na tradução de idiomas e escrita criativa complexa.",
    quants: { Q4_K_M: "4.3 GB", Q8_0: "7.7 GB", FP16: "14.4 GB" }
  },
  {
    id: "qwen-2-5-coder-7b",
    name: "Qwen 2.5 Coder 7B",
    publisher: "Alibaba",
    tagline: "O melhor modelo de programação local da categoria 7B.",
    category: "midweight",
    paramSize: 7.2,
    minVram: 5.0,
    minRam: 12.0,
    ollamaCmd: "ollama run qwen2.5-coder:7b",
    speedFactor: 1.0,
    description: "Inteligência focada em código (Python, JS, C++, Go, etc.) que compete de perto com modelos proprietários muito maiores.",
    quants: { Q4_K_M: "4.3 GB", Q8_0: "7.7 GB", FP16: "14.4 GB" }
  },
  {
    id: "mistral-7b",
    name: "Mistral 7B Instruct v0.3",
    publisher: "Mistral AI",
    tagline: "Clássico, versátil e com excelente suporte a chamadas de função.",
    category: "midweight",
    paramSize: 7.2,
    minVram: 5.0,
    minRam: 12.0,
    ollamaCmd: "ollama run mistral",
    speedFactor: 1.0,
    description: "Modelo flexível que suporta function calling. Muito estável para integrações locais.",
    quants: { Q4_K_M: "4.1 GB", Q8_0: "7.7 GB", FP16: "14.4 GB" }
  },
  {
    id: "phi-4-14b",
    name: "Phi-4 14B",
    publisher: "Microsoft",
    tagline: "O modelo de raciocínio lógico de última geração da Microsoft.",
    category: "midweight",
    paramSize: 14.0,
    minVram: 9.8,
    minRam: 24.0,
    ollamaCmd: "ollama run phi4",
    speedFactor: 0.65,
    description: "Apresenta recursos de raciocínio de alta inteligência para resolução de problemas matemáticos e científicos difíceis.",
    quants: { Q4_K_M: "9.1 GB", Q8_0: "15.0 GB", FP16: "28.0 GB" }
  },
  {
    id: "qwen-2-5-14b",
    name: "Qwen 2.5 14B",
    publisher: "Alibaba",
    tagline: "O equilíbrio perfeito entre tamanho e inteligência avançada.",
    category: "midweight",
    paramSize: 14.0,
    minVram: 9.5,
    minRam: 24.0,
    ollamaCmd: "ollama run qwen2.5:14b",
    speedFactor: 0.65,
    description: "Modelo ideal para tarefas de programação mais complexas e escrita criativa longa. Exige GPUs parrudas de 12GB a 16GB de VRAM.",
    quants: { Q4_K_M: "9.0 GB", Q8_0: "15.0 GB", FP16: "28.0 GB" }
  },
  {
    id: "deepseek-r1-14b",
    name: "DeepSeek R1 Distill Qwen 14B",
    publisher: "DeepSeek",
    tagline: "Raciocínio lógico poderoso para desenvolvedores em setups médios.",
    category: "midweight",
    paramSize: 14.0,
    minVram: 9.5,
    minRam: 24.0,
    ollamaCmd: "ollama run deepseek-r1:14b",
    speedFactor: 0.6,
    description: "Destilado do Qwen 14B. Grande capacidade lógica para resolver algoritmos avançados e debugar código localmente.",
    quants: { Q4_K_M: "9.0 GB", Q8_0: "15.0 GB", FP16: "28.0 GB" }
  },
  {
    id: "deepseek-r1-32b",
    name: "DeepSeek R1 Distill Qwen 32B",
    publisher: "DeepSeek",
    tagline: "Inteligência soberba com raciocínio analítico para tarefas avançadas.",
    category: "heavy",
    paramSize: 32.5,
    minVram: 20.0,
    minRam: 48.0,
    ollamaCmd: "ollama run deepseek-r1:32b",
    speedFactor: 0.35,
    description: "O modelo destilado preferido da comunidade. Oferece inteligência de ponta para escrita técnica e matemática, equilibrando custo de hardware.",
    quants: { Q4_K_M: "19.5 GB", Q8_0: "34.0 GB", FP16: "65.0 GB" }
  },
  {
    id: "gemma-2-27b",
    name: "Gemma 2 27B Instruct",
    publisher: "Google",
    tagline: "Capacidade de nível comercial rodando diretamente no seu PC.",
    category: "heavy",
    paramSize: 27.0,
    minVram: 18.0,
    minRam: 32.0,
    ollamaCmd: "ollama run gemma2:27b",
    speedFactor: 0.4,
    description: "Inteligência soberba com custos de hardware pesados. Roda muito bem em setups Enthusiast (ex: RTX 4080/4090 ou Macs com Apple Silicon).",
    quants: { Q4_K_M: "16.0 GB", Q8_0: "29.0 GB", FP16: "54.0 GB" }
  },
  {
    id: "mixtral-8x7b",
    name: "Mixtral 8x7B (MoE)",
    publisher: "Mistral AI",
    tagline: "Mistura de Especialistas (MoE): rápido e altamente inteligente.",
    category: "heavy",
    paramSize: 46.7,
    minVram: 28.0,
    minRam: 48.0,
    ollamaCmd: "ollama run mixtral",
    speedFactor: 0.35,
    description: "Usa arquitetura MoE (Mixture of Experts), ativando apenas 12.9B parâmetros por token. Exige muita memória RAM/VRAM, mas é veloz.",
    quants: { Q4_K_M: "26.0 GB", Q8_0: "48.0 GB", FP16: "92.0 GB" }
  },
  {
    id: "llama-3-3-70b",
    name: "Llama 3.3 70B Instruct",
    publisher: "Meta",
    tagline: "O mais recente e poderoso modelo de 70B parâmetros da Meta.",
    category: "heavy",
    paramSize: 70.0,
    minVram: 45.0,
    minRam: 64.0,
    ollamaCmd: "ollama run llama3.3",
    speedFactor: 0.15,
    description: "Substitui o Llama 3 70B. Oferece inteligência corporativa excepcional e suporte a interações multi-agente e lógica de código avançada.",
    quants: { Q4_K_M: "42.0 GB", Q8_0: "77.0 GB", FP16: "140.0 GB" }
  },
  {
    id: "deepseek-r1-70b",
    name: "DeepSeek R1 Distill Llama 70B",
    publisher: "DeepSeek",
    tagline: "Raciocínio lógico de nível GPT-4o destilado no Llama 3.3.",
    category: "heavy",
    paramSize: 70.0,
    minVram: 45.0,
    minRam: 64.0,
    ollamaCmd: "ollama run deepseek-r1:70b",
    speedFactor: 0.12,
    description: "Inteligência analítica extrema com processos de pensamento de alta complexidade. Exige setups de nível servidor ou Macs integrados de alto desempenho.",
    quants: { Q4_K_M: "42.0 GB", Q8_0: "77.0 GB", FP16: "140.0 GB" }
  },
  {
    id: "command-r-plus",
    name: "Command R+ 104B",
    publisher: "Cohere",
    tagline: "Modelo focado em fluxos de trabalho empresariais e RAG avançado.",
    category: "heavy",
    paramSize: 104.0,
    minVram: 64.0,
    minRam: 128.0,
    ollamaCmd: "ollama run command-r-plus",
    speedFactor: 0.08,
    description: "Excelente para conectar com bancos de dados externos (RAG) e chamadas de ferramentas complexas.",
    quants: { Q4_K_M: "60.0 GB", Q8_0: "109.0 GB", FP16: "208.0 GB" }
  },
  {
    id: "deepseek-r1-671b",
    name: "DeepSeek R1 (Completo - 671B MoE)",
    publisher: "DeepSeek",
    tagline: "O modelo de raciocínio aberto mais inteligente e massivo do mundo.",
    category: "heavy",
    paramSize: 671.0,
    minVram: 380.0,
    minRam: 512.0,
    ollamaCmd: "ollama run deepseek-r1",
    speedFactor: 0.03,
    description: "O modelo completo original que bate o OpenAI o1. Usa arquitetura Mixture-of-Experts massiva. Requer várias GPUs Nvidia H100 ou Mac Studios linkados.",
    quants: { Q4_K_M: "380.0 GB", Q8_0: "700.0 GB", FP16: "1342.0 GB" }
  },
  {
    id: "gemma-3-4b",
    name: "Gemma 3 4B",
    publisher: "Google",
    tagline: "Multimodal compacto de última geração com janela longa.",
    category: "lightweight",
    paramSize: 4.0,
    minVram: 3.4,
    minRam: 8.0,
    ollamaCmd: "ollama run gemma3:4b",
    speedFactor: 1.35,
    description: "Modelo compacto da Google com suporte multimodal e ótima eficiência em GPUs de entrada de 4GB a 6GB ou Macs com memória unificada.",
    quants: { Q4_K_M: "3.3 GB", Q8_0: "4.6 GB", FP16: "8.0 GB" }
  },
  {
    id: "qwen-3-8b",
    name: "Qwen 3 8B",
    publisher: "Alibaba",
    tagline: "Equilíbrio excelente entre raciocínio, código e português.",
    category: "medium",
    paramSize: 8.0,
    minVram: 6.0,
    minRam: 12.0,
    ollamaCmd: "ollama run qwen3:8b",
    speedFactor: 0.95,
    description: "Geração Qwen 3 com modo híbrido de raciocínio, excelente para uso diário em GPUs de 8GB VRAM (RTX 3060/4060).",
    quants: { Q4_K_M: "5.2 GB", Q8_0: "8.9 GB", FP16: "16.0 GB" }
  },
  {
    id: "phi-4-14b",
    name: "Phi-4 14B",
    publisher: "Microsoft",
    tagline: "Raciocínio matemático e lógico denso em 14B parâmetros.",
    category: "medium",
    paramSize: 14.0,
    minVram: 10.0,
    minRam: 16.0,
    ollamaCmd: "ollama run phi4",
    speedFactor: 0.65,
    description: "Modelo de 14B da Microsoft focado em raciocínio complexo, matemática e geração de código estruturado em placas de 12GB VRAM.",
    quants: { Q4_K_M: "9.1 GB", Q8_0: "15.6 GB", FP16: "28.0 GB" }
  },
  {
    id: "gemma-3-27b",
    name: "Gemma 3 27B",
    publisher: "Google",
    tagline: "Qualidade de modelo grande cabendo em 24GB de VRAM.",
    category: "heavy",
    paramSize: 27.0,
    minVram: 18.0,
    minRam: 32.0,
    ollamaCmd: "ollama run gemma3:27b",
    speedFactor: 0.32,
    description: "Versão maior da família Gemma 3, com excelente desempenho em contexto longo para RTX 3090/4090 ou Apple Silicon 32GB+.",
    quants: { Q4_K_M: "17.4 GB", Q8_0: "29.0 GB", FP16: "54.0 GB" }
  },
  {
    id: "llama-3-3-70b",
    name: "Llama 3.3 70B Instruct",
    publisher: "Meta",
    tagline: "Performance de classe 405B otimizada em 70B parâmetros.",
    category: "heavy",
    paramSize: 70.0,
    minVram: 44.0,
    minRam: 64.0,
    ollamaCmd: "ollama run llama3.3",
    speedFactor: 0.14,
    description: "Atualização de alta eficiência da linha Llama para tarefas multilíngues, código e instrução avançada em estações de trabalho.",
    quants: { Q4_K_M: "42.5 GB", Q8_0: "75.0 GB", FP16: "140.0 GB" }
  }
];

// --- Hardware State & Detection Defaults ---
let systemSpecs = {
  gpu: "NVIDIA GeForce RTX 4070",
  vram: 12, // GB
  ram: 16, // GB
  cpu: "Intel Core i7 / AMD Ryzen 7",
  cpuCores: 8,
  cpuAvx2: true,
  os: "Linux",
  browser: "Chrome/Firefox"
};

// --- WebGL GPU VRAM Database ---
function estimateHardwareSpecs() {
  const specs = { ...systemSpecs };

  // 1. Detect OS
  const ua = navigator.userAgent;
  if (ua.indexOf("Win") !== -1) specs.os = "Windows";
  else if (ua.indexOf("Mac") !== -1) specs.os = "macOS";
  else if (ua.indexOf("Linux") !== -1) specs.os = "Linux";
  else if (ua.indexOf("Android") !== -1) specs.os = "Android";
  else if (ua.indexOf("like Mac") !== -1) specs.os = "iOS";

  // 2. Detect Browser Name
  if (ua.indexOf("Firefox") !== -1) specs.browser = "Firefox";
  else if (ua.indexOf("Chrome") !== -1) specs.browser = "Chrome";
  else if (ua.indexOf("Safari") !== -1) specs.browser = "Safari";
  else if (ua.indexOf("Edge") !== -1) specs.browser = "Edge";
  else specs.browser = "Desconhecido";

  // 3. Detect RAM (Standard Web API returns values like 4, 8, 16...)
  if (navigator.deviceMemory) {
    specs.ram = navigator.deviceMemory;
  } else {
    specs.ram = 16; // default fallback if blocked
  }

  // 4. Detect CPU cores
  if (navigator.hardwareConcurrency) {
    specs.cpuCores = navigator.hardwareConcurrency;
    specs.cpu = `${specs.cpuCores}-Core CPU`;
  }

  // Modern CPUs support AVX2
  specs.cpuAvx2 = true;

  // 5. Detect GPU via WebGL
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (gl) {
      const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
      if (debugInfo) {
        const renderer = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
        specs.gpu = cleanGPURendererString(renderer);
        specs.vram = parseVRAMFromName(renderer, specs.ram);
      }
    }
  } catch (e) {
    console.warn("GPU WebGL block:", e);
  }

  return specs;
}

// Clean messy WebGL strings like ANGLE (NVIDIA, NVIDIA GeForce RTX 3060...)
function cleanGPURendererString(renderer) {
  if (!renderer) return "Placa de Vídeo Padrão";
  let clean = renderer;
  
  // Extract content inside parentheses if present in ANGLE
  if (clean.includes("ANGLE (")) {
    const match = clean.match(/ANGLE \(([^,]+), ([^,]+)/);
    if (match && match[2]) {
      clean = match[2].trim();
    }
  }
  
  // Strip direct3d, vs_5_0, etc suffixes
  clean = clean.replace(/Direct3D.*/, "")
               .replace(/vs_\d+_.*/, "")
               .replace(/\(.*?\)/, "")
               .trim();

  return clean;
}

// Estimate VRAM based on matched GPU databases
function parseVRAMFromName(gpuName, systemRam) {
  const name = gpuName.toUpperCase();

  // Integrated GPUs
  if (name.includes("INTEL") || name.includes("IRIS") || name.includes("UHD") || name.includes("HD GRAPHICS") || name.includes("RADEON VEGA") || name.includes("RADEON(TM) GRAPHICS")) {
    return 2; // Share system RAM, low dedicated VRAM
  }

  // Apple Silicon Unified Memory rules
  if (name.includes("APPLE M")) {
    // M Max/Pro typically get a good chunk. Apple allows up to 75% of unified memory for GPU VRAM.
    return Math.floor(systemRam * 0.75);
  }

  // NVIDIA RTX 40 Series
  if (name.includes("4090")) return 24;
  if (name.includes("4080")) return 16;
  if (name.includes("4070 TI")) return 12;
  if (name.includes("4070")) return 12;
  if (name.includes("4060 TI")) return 8; // could be 16, let's play safe
  if (name.includes("4060")) return 8;

  // NVIDIA RTX 30 Series
  if (name.includes("3090")) return 24;
  if (name.includes("3080 TI")) return 12;
  if (name.includes("3080")) return 10;
  if (name.includes("3070 TI")) return 8;
  if (name.includes("3070")) return 8;
  if (name.includes("3060 TI")) return 8;
  if (name.includes("3060")) return 12; // RTX 3060 has 12GB VRAM
  if (name.includes("3050")) return 8;

  // NVIDIA RTX 20 Series
  if (name.includes("2080 TI")) return 11;
  if (name.includes("2080")) return 8;
  if (name.includes("2070")) return 8;
  if (name.includes("2060 SUPER")) return 8;
  if (name.includes("2060")) return 6;

  // NVIDIA GTX Series
  if (name.includes("1660 TI") || name.includes("1660 SUPER") || name.includes("1660")) return 6;
  if (name.includes("1080 TI")) return 11;
  if (name.includes("1080")) return 8;
  if (name.includes("1070")) return 8;
  if (name.includes("1060")) return 6;
  if (name.includes("1650")) return 4;
  if (name.includes("1050")) return 4;

  // AMD Radeon Series
  if (name.includes("7900 XTX")) return 24;
  if (name.includes("7900 XT")) return 20;
  if (name.includes("7800 XT")) return 16;
  if (name.includes("7700 XT")) return 12;
  if (name.includes("7600 XT")) return 16;
  if (name.includes("7600")) return 8;
  if (name.includes("6900 XT")) return 16;
  if (name.includes("6800 XT") || name.includes("6800")) return 16;
  if (name.includes("6700 XT")) return 12;
  if (name.includes("6600 XT") || name.includes("6600")) return 8;

  // Default fallback if GPU is dedicated but unknown
  if (name.includes("NVIDIA") || name.includes("GEFORCE") || name.includes("RADEON") || name.includes("AMD")) {
    return 6;
  }

  return 4; // Absolute baseline VRAM fallback
}

// --- Compatibility Rating & Token Rate Calculations ---
function getModelCompatibility(model, specs) {
  const totalMemory = specs.vram + specs.ram;
  const isApple = specs.gpu.toUpperCase().includes("APPLE");

  // VRAM Margin: models usually need ~1GB extra overhead for context/KV cache
  const overhead = 1.0; 
  const totalNeeded = model.minVram + overhead;

  let score = 0;
  let status = "failed"; // failed, limited, running
  let statusLabel = "Incompatível";
  let tokRate = 0;
  let reason = "";

  // Apple Silicon unified memory check
  if (isApple) {
    // Apple Silicon uses RAM directly.
    if (specs.ram >= totalNeeded) {
      status = "running";
      statusLabel = "Excelente";
      tokRate = Math.round((specs.vram > 16 ? 32 : 18) * model.speedFactor);
      reason = "Unified Memory: Roda nativamente e com ótimo desempenho no Apple Silicon.";
    } else if (specs.ram >= model.minRam) {
      status = "limited";
      statusLabel = "Limitado";
      tokRate = Math.round(8 * model.speedFactor);
      reason = "Memória no limite: O modelo rodará lento devido ao swapping ou baixa memória livre.";
    } else {
      status = "failed";
      statusLabel = "Sem Memória";
      tokRate = 0;
      reason = `Incompatível: Exige pelo menos ${model.minRam}GB de memória, você possui ${specs.ram}GB.`;
    }
  } else {
    // Standard PC (Separate VRAM and System RAM)
    if (specs.vram >= totalNeeded) {
      // Perfect fit inside Dedicated VRAM
      status = "running";
      statusLabel = "Excelente";
      
      // Calculate speeds based on GPU tier
      let baseGpuSpeed = 22; // entry level RTX 3050/GTX
      if (specs.vram >= 12) baseGpuSpeed = 35; // mid-range RTX 3060/4070
      if (specs.vram >= 16) baseGpuSpeed = 48; // high-end RTX 4080
      if (specs.vram >= 24) baseGpuSpeed = 65; // ultra RTX 4090/3090

      tokRate = Math.round(baseGpuSpeed * model.speedFactor);
      reason = "VRAM Dedicada: O modelo cabe inteiro na placa de vídeo, rodando em máxima aceleração.";
    } else if (totalMemory >= totalNeeded && specs.ram >= model.minRam) {
      // Partial Fit (CPU Offloading / CPU execution)
      status = "limited";
      statusLabel = "Limitado (Lento)";
      
      // Offload to RAM drops token rate significantly
      const vramPercentage = specs.vram / totalNeeded;
      
      if (specs.cpuAvx2) {
        // CPU speed baseline: 4-12 tok/s depending on model size
        const cpuSpeed = Math.max(2, 10 - (model.paramSize / 5));
        const gpuSpeed = 20 * model.speedFactor;
        tokRate = Math.round((gpuSpeed * vramPercentage) + (cpuSpeed * (1 - vramPercentage)));
        tokRate = Math.max(Math.round(cpuSpeed), tokRate);
        reason = "Offload de GPU: Parte do modelo roda na VRAM e parte na RAM do sistema. Velocidade reduzida.";
      } else {
        tokRate = Math.max(1, Math.round(2 * model.speedFactor));
        reason = "Sem VRAM + Sem AVX2: Roda de forma extremamente lenta no processador sem instruções vetoriais.";
      }
    } else {
      // Memory Overload
      status = "failed";
      statusLabel = "Não Roda";
      tokRate = 0;
      reason = `Hardware Insuficiente: Exige no mínimo ${Math.ceil(totalNeeded)}GB combinados de VRAM/RAM. Seu PC tem ${totalMemory}GB.`;
    }
  }

  // Adjust score for HUD
  if (status === "running") score = 100;
  else if (status === "limited") score = 50;
  else score = 0;

  return { status, statusLabel, tokRate, reason, score };
}

// Calculate Global Diagnostic Score (0 - 100)
function calculateGlobalScore(specs) {
  let score = 0;
  
  // VRAM weights
  if (specs.vram >= 24) score += 45;
  else if (specs.vram >= 16) score += 40;
  else if (specs.vram >= 12) score += 35;
  else if (specs.vram >= 8) score += 28;
  else if (specs.vram >= 6) score += 18;
  else score += 8;

  // RAM weights
  if (specs.ram >= 64) score += 35;
  else if (specs.ram >= 32) score += 30;
  else if (specs.ram >= 16) score += 25;
  else if (specs.ram >= 8) score += 15;
  else score += 5;

  // CPU AVX2 acceleration
  if (specs.cpuAvx2) score += 20;

  return Math.min(100, score);
}

// --- UI Rendering Engines ---

// Update Diagnostic UI Elements
function updateHardwareHUD(specs) {
  document.getElementById("val-gpu").textContent = specs.gpu;
  document.getElementById("val-vram").textContent = `${specs.vram} GB VRAM Dedicada`;
  
  document.getElementById("val-cpu").textContent = specs.cpu;
  document.getElementById("val-cpu-features").textContent = `Suporte AVX2: ${specs.cpuAvx2 ? "Sim (Habilitado)" : "Não Detectado"}`;
  
  document.getElementById("val-ram").textContent = `${specs.ram} GB RAM`;
  
  const isApple = specs.gpu.toUpperCase().includes("APPLE");
  if (isApple) {
    document.getElementById("val-ram-note").textContent = "Memória Unificada Compartilhada";
  } else {
    document.getElementById("val-ram-note").textContent = "Disponível para offloading de LLM";
  }
  
  document.getElementById("val-os").textContent = specs.os;
  document.getElementById("val-browser").textContent = `Navegador: ${specs.browser}`;

  // Update Left Sidebar Checklist details
  document.getElementById("chk-vram-text").textContent = `Você possui ${specs.vram}GB VRAM (${specs.vram >= 8 ? "Adequado para aceleração" : "VRAM baixa para LLMs"})`;
  document.getElementById("chk-ram-text").textContent = `Você possui ${specs.ram}GB RAM (${specs.ram >= 16 ? "Excelente para cache" : "Limita modelos grandes"})`;
  document.getElementById("chk-cpu-text").textContent = specs.cpuAvx2 ? "Detectado. Acelera execução de fallback em CPU." : "Indisponível. Rodar no CPU será extremamente lento.";

  // Update Checklist styling
  toggleChecklistStyle("chk-vram", specs.vram >= 8 ? "checked" : (specs.vram >= 6 ? "warning" : "failed"));
  toggleChecklistStyle("chk-ram", specs.ram >= 16 ? "checked" : (specs.ram >= 8 ? "warning" : "failed"));
  toggleChecklistStyle("chk-cpu-avx", specs.cpuAvx2 ? "checked" : "failed");

  // Sync Terminal specs text
  document.getElementById("term-gpu").textContent = specs.gpu;
  document.getElementById("term-vram").textContent = `${specs.vram} GB`;
  document.getElementById("term-ram").textContent = `${specs.ram} GB`;
  document.getElementById("term-avx").textContent = specs.cpuAvx2 ? "Habilitado" : "Desabilitado";
  if (!specs.cpuAvx2) {
    document.getElementById("term-avx").className = "t-red";
  } else {
    document.getElementById("term-avx").className = "t-green";
  }

  // Update Compatibility Gauge Score
  const globalScore = calculateGlobalScore(specs);
  const compatibilityScoreEl = document.getElementById("compatibility-score");
  const compatibilityLabelEl = document.getElementById("compatibility-label");
  const gaugeCircleEl = document.getElementById("gauge-circle");
  const summaryTipEl = document.getElementById("hardware-summary-tip");

  compatibilityScoreEl.textContent = globalScore;
  
  // Set gauge color/label based on rating and update 3D Hologram Core color
  let labelText = "FRACA";
  let themeColor = "var(--color-red)";
  let hologramColorHex = 0xff3333;
  let tipText = "Seu setup tem limitações severas de hardware. Recomendamos modelos bem pequenos como Gemma 2B em CPU quantizada ou APIs externas.";

  if (globalScore >= 85) {
    labelText = "ESPETACULAR";
    themeColor = "var(--color-blue)";
    hologramColorHex = 0x00ccff;
    tipText = "Você possui um monstro de IA local! Setup excelente. Llama 3 8B voará a mais de 45 tok/s, e você pode até arriscar modelos de 70B de forma confortável.";
  } else if (globalScore >= 65) {
    labelText = "MUITO BOM";
    themeColor = "var(--color-green)";
    hologramColorHex = 0x00ff66;
    tipText = "Ótimo computador! Sua GPU dedicada rodará perfeitamente qualquer modelo de 8B na VRAM. Modelos maiores (14B) funcionarão bem com leve offload.";
  } else if (globalScore >= 45) {
    labelText = "MEDIANO";
    themeColor = "var(--color-yellow)";
    hologramColorHex = 0xffb300;
    tipText = "Hardware ok. Você rodará modelos de 3B e 8B quantizados muito bem na GPU. Modelos de 14B+ sofrerão bastante com lentidão.";
  }

  compatibilityLabelEl.textContent = labelText;
  compatibilityLabelEl.style.color = themeColor;
  gaugeCircleEl.style.stroke = themeColor;
  summaryTipEl.textContent = tipText;

  // Update 3D Hologram color if initialized
  updateHologramColor(hologramColorHex);

  // Animate Gauge Circle (circumference = 251.2)
  const offset = 251.2 - (251.2 * globalScore) / 100;
  gaugeCircleEl.style.strokeDashoffset = offset;

  // Regenerate Model Table
  renderModelTable();
}

function toggleChecklistStyle(elementId, status) {
  const el = document.getElementById(elementId);
  el.className = "check-item";
  
  const icon = el.querySelector(".check-icon");
  if (status === "checked") {
    el.classList.add("checked");
    icon.textContent = "✓";
  } else if (status === "warning") {
    el.classList.add("checked", "warning-item");
    icon.textContent = "⚠";
  } else {
    el.classList.add("failed-item");
    icon.textContent = "✗";
  }
}

// --- Modal Dialog for Model Details ---
function getModelCapabilities(model) {
  const caps = [];
  const id = model.id.toLowerCase();
  
  if (model.paramSize < 4) {
    caps.push("⚡ Baixa Latência");
  } else if (model.paramSize >= 70) {
    caps.push("🧠 Raciocínio Complexo");
    caps.push("🏢 Uso Corporativo");
  } else {
    caps.push("⚖️ Equilíbrio Perfeito");
  }

  if (id.includes("coder")) {
    caps.push("💻 Geração de Código");
    caps.push("🐛 Depuração de Bugs");
    caps.push("🔧 Autocomplete Local");
  } else if (id.includes("r1")) {
    caps.push("🧩 Raciocínio Lógico (CoT)");
    caps.push("🧮 Matemática Avançada");
    caps.push("🔬 Análise Científica");
  } else if (id.includes("command-r")) {
    caps.push("🌐 RAG & Agentes");
    caps.push("🛠️ Chamada de Ferramentas");
    caps.push("📊 Análise Multidocumento");
  } else {
    caps.push("💬 Conversação Geral");
    caps.push("✍️ Escrita Criativa");
    caps.push("📝 Resumos de Texto");
  }

  if (model.description.toLowerCase().includes("português") || id.includes("llama") || id.includes("qwen")) {
    caps.push("🇧🇷 Ótimo em Português");
  }

  return caps;
}

function getModelLinks(model) {
  let ollamaName = model.ollamaCmd.replace("ollama run ", "");
  return {
    ollama: `https://ollama.com/library/${ollamaName.split(':')[0]}`,
    huggingface: `https://huggingface.co/models?search=${model.name.replace(/ /g, "+")}`
  };
}

let activeModalModelId = null;

function openModelModal(modelId) {
  const model = modelsDb.find(m => m.id === modelId);
  if (!model) return;

  activeModalModelId = modelId;
  const evaluation = getModelCompatibility(model, systemSpecs);
  const caps = getModelCapabilities(model);
  const links = getModelLinks(model);

  // Update text values
  document.getElementById("modal-model-name").textContent = model.name;
  document.getElementById("modal-model-publisher").textContent = model.publisher.toUpperCase();
  document.getElementById("modal-model-desc").textContent = model.description;
  document.getElementById("modal-model-tagline").textContent = `"${model.tagline}"`;
  document.getElementById("modal-ollama-cmd").textContent = model.ollamaCmd;
  
  // Set copy button command
  document.getElementById("modal-copy-btn").setAttribute("data-cmd", model.ollamaCmd);

  // Set links
  document.getElementById("modal-link-ollama").setAttribute("href", links.ollama);
  document.getElementById("modal-link-hf").setAttribute("href", links.huggingface);

  // Render capabilities
  const capsContainer = document.getElementById("modal-model-caps");
  capsContainer.innerHTML = caps.map(cap => `<span class="cap-tag">${cap}</span>`).join("");

  // Hardware compares
  document.getElementById("modal-quant-q4").textContent = model.quants.Q4_K_M;
  document.getElementById("modal-quant-q8").textContent = model.quants.Q8_0;
  document.getElementById("modal-quant-fp16").textContent = model.quants.FP16;

  // Set comparison progress bars
  const vramPercent = Math.min(100, (systemSpecs.vram / model.minVram) * 100);
  const ramPercent = Math.min(100, (systemSpecs.ram / model.minRam) * 100);

  const vramFill = document.getElementById("modal-vram-fill");
  const ramFill = document.getElementById("modal-ram-fill");

  vramFill.style.width = `${vramPercent}%`;
  ramFill.style.width = `${ramPercent}%`;

  // Compare text
  document.getElementById("modal-vram-compare-text").innerHTML = 
    `Requerido: <strong>${model.minVram.toFixed(1)} GB</strong> / Possui: <strong class="${systemSpecs.vram >= model.minVram ? 'text-green' : 'text-red'}">${systemSpecs.vram} GB</strong>`;
  
  document.getElementById("modal-ram-compare-text").innerHTML = 
    `Requerido: <strong>${model.minRam.toFixed(0)} GB</strong> / Possui: <strong class="${systemSpecs.ram >= model.minRam ? 'text-green' : 'text-red'}">${systemSpecs.ram} GB</strong>`;

  // Bar colors
  vramFill.className = "compare-bar-fill " + (systemSpecs.vram >= model.minVram ? "bar-green" : (systemSpecs.vram >= model.minVram * 0.7 ? "bar-yellow" : "bar-red"));
  ramFill.className = "compare-bar-fill " + (systemSpecs.ram >= model.minRam ? "bar-green" : (systemSpecs.ram >= model.minRam * 0.7 ? "bar-yellow" : "bar-red"));

  // Verdict text
  const verdictBox = document.getElementById("modal-compare-result");
  let verdictHtml = `<strong>Análise de Execução:</strong> `;
  if (evaluation.status === "running") {
    verdictHtml += `<span class="text-green">${evaluation.reason}</span>`;
    verdictBox.className = "compare-result-box result-green";
  } else if (evaluation.status === "limited") {
    verdictHtml += `<span class="text-yellow">${evaluation.reason}</span>`;
    verdictBox.className = "compare-result-box result-yellow";
  } else {
    verdictHtml += `<span class="text-red">${evaluation.reason}</span>`;
    verdictBox.className = "compare-result-box result-red";
  }
  verdictBox.innerHTML = verdictHtml;

  // Show modal
  const modal = document.getElementById("model-modal");
  modal.classList.remove("hidden");
  modal.style.display = "flex";
}

// Generate Model Rows in the table
function renderModelTable() {
  const tableBody = document.getElementById("model-table-body");
  const searchQuery = document.getElementById("model-search").value.toLowerCase();
  const activeFilter = document.querySelector(".filter-tab.active").dataset.filter;

  tableBody.innerHTML = "";

  let filteredModels = modelsDb.filter(model => {
    // Search match
    const matchesSearch = model.name.toLowerCase().includes(searchQuery) || 
                          model.publisher.toLowerCase().includes(searchQuery) ||
                          model.tagline.toLowerCase().includes(searchQuery);
    
    // Category match
    if (!matchesSearch) return false;
    
    if (activeFilter === "all") return true;
    if (activeFilter === "recommended") {
      const evaluation = getModelCompatibility(model, systemSpecs);
      return evaluation.status === "running" && model.paramSize >= 7;
    }
    if (activeFilter === "fastest") {
      const evaluation = getModelCompatibility(model, systemSpecs);
      return evaluation.tokRate >= 25;
    }
    if (activeFilter === "lightweight") return model.category === "lightweight";
    if (activeFilter === "midweight") return model.category === "midweight";
    if (activeFilter === "heavy") return model.category === "heavy";

    return true;
  });

  // Calculate score tallies for Sidebar stats
  let compatibleCount = 0;
  let limitedCount = 0;
  let unsupportedCount = 0;

  modelsDb.forEach(model => {
    const evalResult = getModelCompatibility(model, systemSpecs);
    if (evalResult.status === "running") compatibleCount++;
    else if (evalResult.status === "limited") limitedCount++;
    else unsupportedCount++;
  });

  document.getElementById("count-compatible").textContent = compatibleCount;
  document.getElementById("count-limited").textContent = limitedCount;
  document.getElementById("count-unsupported").textContent = unsupportedCount;

  if (filteredModels.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="5" class="text-center text-muted" style="padding: 40px 0;">
          Nenhum modelo encontrado correspondente aos filtros.
        </td>
      </tr>
    `;
    return;
  }

  filteredModels.forEach(model => {
    const evaluation = getModelCompatibility(model, systemSpecs);
    
    // Row classes
    let statusClass = "status-running";
    let badgeClass = "badge-green";
    if (evaluation.status === "limited") {
      statusClass = "status-limited";
      badgeClass = "badge-yellow";
    } else if (evaluation.status === "failed") {
      statusClass = "status-failed";
      badgeClass = "badge-red";
    }

    const row = document.createElement("tr");
    row.id = `model-row-${model.id}`;
    row.style.cursor = "pointer";
    row.innerHTML = `
      <td>
        <div class="model-name-cell">
          <span class="model-name">${model.name}</span>
          <span class="model-tagline">${model.tagline}</span>
        </div>
      </td>
      <td>
        <div class="compat-status-wrapper">
          <span class="compat-status-indicator ${statusClass}"></span>
          <span class="badge-tag ${badgeClass}">${evaluation.statusLabel.toUpperCase()}</span>
        </div>
      </td>
      <td>
        <span class="speed-value ${evaluation.status === 'running' ? 'text-green' : (evaluation.status === 'limited' ? 'text-cyan' : 'text-muted')}">
          ${evaluation.tokRate > 0 ? `~${evaluation.tokRate}` : '--'}
        </span>
        <span class="speed-unit">${evaluation.tokRate > 0 ? 'tok/s' : ''}</span>
      </td>
      <td>
        <div class="req-memory-value">${model.minVram.toFixed(1)} GB</div>
        <div class="req-memory-sub">Tamanho: ${model.quants.Q4_K_M}</div>
      </td>
      <td class="text-right">
        <button class="btn btn-secondary btn-sm toggle-details-btn" data-id="${model.id}">
          Ficha Técnica 🔍
        </button>
      </td>
    `;
    
    // Bind click on entire row to open details modal
    row.addEventListener("click", function(e) {
      if (e.target.closest("button") || e.target.closest("a")) return;
      openModelModal(model.id);
    });

    tableBody.appendChild(row);
  });

  // Bind details buttons
  document.querySelectorAll(".toggle-details-btn").forEach(btn => {
    btn.addEventListener("click", function(e) {
      e.stopPropagation();
      const modelId = this.dataset.id;
      openModelModal(modelId);
    });
  });
}

// --- Dynamic Explainer Slider Updates ---
const paramSlider = document.getElementById("param-slider");
const sliderParamVal = document.getElementById("slider-param-val");
const expVram = document.getElementById("exp-vram");
const expSpeed = document.getElementById("exp-speed");
const expSpeedSub = document.getElementById("exp-speed-sub");
const expStatus = document.getElementById("exp-status");
const expStatusSub = document.getElementById("exp-status-sub");

const sliderSteps = {
  1: { label: "1.5B (Qwen 1.5B / DeepSeek 1.5B)", vram: 1.5, ram: 4, speed: 60 },
  2: { label: "8B (Llama 3 8B / Gemma 9B)", vram: 5.5, ram: 12, speed: 28 },
  3: { label: "14B (Qwen 14B)", vram: 9.5, ram: 24, speed: 18 },
  4: { label: "32B (Qwen 32B)", vram: 22.0, ram: 48, speed: 10 },
  5: { label: "70B (Llama 3 70B / DeepSeek 70B)", vram: 45.0, ram: 64, speed: 4 }
};

function updateSliderExplainer() {
  const val = paramSlider.value;
  const step = sliderSteps[val];
  
  sliderParamVal.textContent = step.label;
  expVram.textContent = `~${step.vram.toFixed(1)} GB`;

  // Estimate performance for the current hardware specs
  const totalSystemMem = systemSpecs.vram + systemSpecs.ram;
  const isApple = systemSpecs.gpu.toUpperCase().includes("APPLE");

  let statusText = "INCOMPATÍVEL";
  let statusColor = "var(--color-red)";
  let speedText = "0 tok/s";
  let speedSub = "Hardware insuficiente para carregar o modelo";
  let statusSub = `Exige mais memória que seu total disponível (${totalSystemMem}GB).`;

  if (isApple) {
    if (systemSpecs.ram >= step.vram + 1.0) {
      statusText = "EXCELENTE";
      statusColor = "var(--color-green)";
      const computedSpeed = Math.round((systemSpecs.vram > 16 ? 28 : 16) * (8 / step.vram));
      speedText = `~${computedSpeed} tok/s`;
      speedSub = "Rodando em Memória Unificada do Apple Silicon.";
      statusSub = "Roda perfeitamente com alta velocidade local.";
    } else if (systemSpecs.ram >= step.ram) {
      statusText = "LIMITADO (LENTO)";
      statusColor = "var(--color-yellow)";
      const computedSpeed = Math.round(5 * (8 / step.vram));
      speedText = `~${computedSpeed} tok/s`;
      speedSub = "Memória no limite. Swapping pode causar travamentos.";
      statusSub = "Roda, mas a CPU sofrerá com baixa memória livre.";
    }
  } else {
    if (systemSpecs.vram >= step.vram + 1.0) {
      statusText = "EXCELENTE";
      statusColor = "var(--color-green)";
      
      let baseGpuSpeed = 22;
      if (systemSpecs.vram >= 12) baseGpuSpeed = 35;
      if (systemSpecs.vram >= 16) baseGpuSpeed = 48;
      if (systemSpecs.vram >= 24) baseGpuSpeed = 65;

      const computedSpeed = Math.round(baseGpuSpeed * (8 / step.vram));
      speedText = `~${computedSpeed} tok/s`;
      speedSub = "Rodando 100% na VRAM dedicada da GPU.";
      statusSub = "Modelo cabe inteiro na placa de vídeo.";
    } else if (totalSystemMem >= step.vram + 1.0 && systemSpecs.ram >= step.ram) {
      statusText = "LIMITADO";
      statusColor = "var(--color-yellow)";
      
      if (systemSpecs.cpuAvx2) {
        const vramPercentage = systemSpecs.vram / (step.vram + 1.0);
        const cpuSpeed = Math.max(1, 8 - (step.vram / 4));
        const gpuSpeed = 20 * (8 / step.vram);
        const computedSpeed = Math.round((gpuSpeed * vramPercentage) + (cpuSpeed * (1 - vramPercentage)));
        speedText = `~${Math.max(1, computedSpeed)} tok/s`;
        speedSub = "Modelo dividido entre VRAM da GPU e RAM do sistema.";
        statusSub = "Usa CPU Offloading. Velocidade de escrita reduzida.";
      } else {
        speedText = "~1 tok/s";
        speedSub = "CPU sem instruções AVX2. Sem aceleração.";
        statusSub = "Muito lento devido à falta de AVX2 no processador.";
      }
    }
  }

  expSpeed.textContent = speedText;
  expSpeed.style.color = statusColor;
  expSpeedSub.textContent = speedSub;
  
  expStatus.textContent = statusText;
  expStatus.style.color = statusColor;
  expStatusSub.textContent = statusSub;
}

if (paramSlider) {
  paramSlider.addEventListener("input", updateSliderExplainer);
}

// --- Terminal Simulator Console Logic ---
const terminalInput = document.getElementById("terminal-input");
const terminalBody = document.getElementById("terminal-body");

const termCommands = {
  help: "Comandos disponíveis: <br>- <span class='t-yellow'>help</span>: Exibe esta lista de ajuda.<br>- <span class='t-yellow'>check</span>: Executa um diagnóstico do seu hardware.<br>- <span class='t-yellow'>models</span>: Lista os modelos compatíveis e o status.<br>- <span class='t-yellow'>run [modelo]</span>: Simula a execução local de um modelo (ex: run llama3).<br>- <span class='t-yellow'>clear</span>: Limpa o console.",
  check: () => {
    return `Análise de Hardware LlamaCheck v1.0.4<br>
---------------------------------------------<br>
GPU: <span class='t-green'>${systemSpecs.gpu}</span> (${systemSpecs.vram} GB VRAM)<br>
RAM do Sistema: <span class='t-green'>${systemSpecs.ram} GB</span><br>
CPU: ${systemSpecs.cpu} (${systemSpecs.cpuCores} núcleos)<br>
Instruções AVX2: <span class='t-green'>${systemSpecs.cpuAvx2 ? "Sim (Detectado)" : "Não"}</span><br>
Score Geral de IA Local: <span class='t-yellow'>${calculateGlobalScore(systemSpecs)}/100</span><br>
---------------------------------------------`;
  },
  models: () => {
    let output = "Modelos Compatíveis Calculados:<br>";
    modelsDb.forEach(m => {
      const evaluation = getModelCompatibility(m, systemSpecs);
      let statusColor = "t-green";
      if (evaluation.status === "limited") statusColor = "t-yellow";
      else if (evaluation.status === "failed") statusColor = "t-red";

      output += `- <strong>${m.name}</strong> (${m.paramSize}B): <span class='${statusColor}'>${evaluation.statusLabel}</span> (~${evaluation.tokRate} tok/s)<br>`;
    });
    return output;
  },
  clear: () => {
    // Clear all lines except input row
    const lines = terminalBody.querySelectorAll(".terminal-line");
    lines.forEach(l => l.remove());
    return "";
  }
};

function writeToTerminal(text) {
  if (!text) return;
  const line = document.createElement("div");
  line.className = "terminal-line";
  line.innerHTML = text;
  // Insert before the input row
  const inputRow = terminalBody.querySelector(".terminal-input-row");
  if (inputRow) {
    terminalBody.insertBefore(line, inputRow);
  } else {
    terminalBody.appendChild(line);
  }
  terminalBody.scrollTop = terminalBody.scrollHeight;
}

function executeTerminalCommand(cmdVal) {
  if (!cmdVal) return;

  // Print command user typed
  writeToTerminal(`<span class="t-green">visitor@llamacheck:~$</span> ${cmdVal}`);

  const parts = cmdVal.split(" ");
  const baseCmd = parts[0].toLowerCase();
  const arg = parts.slice(1).join(" ");

  if (baseCmd === "clear") {
    termCommands.clear();
    return;
  }

  if (baseCmd === "run") {
    if (!arg) {
      writeToTerminal("<span class='t-red'>Erro: Especifique o modelo. Ex: run llama3 ou run gemma2</span>");
      return;
    }

    // Match model
    const model = modelsDb.find(m => m.id.toLowerCase().includes(arg.toLowerCase()) || m.name.toLowerCase().includes(arg.toLowerCase()));
    if (!model) {
      writeToTerminal(`<span class='t-red'>Erro: Modelo '${arg}' não encontrado. Digite 'models' para ver a lista.</span>`);
      return;
    }

    const evaluation = getModelCompatibility(model, systemSpecs);
    if (evaluation.status === "failed") {
      writeToTerminal(`<span class='t-red'>Erro: Seu PC não tem memória suficiente para rodar ${model.name}. Risco de crash do sistema.</span>`);
      return;
    }

    // Simulate model execution
    writeToTerminal(`Carregando ${model.name} na memória...`);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 20;
      writeToTerminal(`Carregando pesos: ${progress}%...`);
      if (progress >= 100) {
        clearInterval(interval);
        writeToTerminal(`<span class='t-green'>Modelo carregado com sucesso!</span> Rodando a ~${evaluation.tokRate} tokens por segundo.`);
        writeToTerminal("Iniciando prompt de teste: <span class='t-cyan'>'Explique a teoria da relatividade geral em uma frase.'</span>");
        
        // Simulating typing response
        setTimeout(() => {
          writeToTerminal("<strong>Llama local:</strong> <span class='t-yellow'>A Relatividade Geral é a teoria geométrica da gravitação formulada por Albert Einstein, propondo que a gravidade não é uma força de atração, mas uma consequência da curvatura do espaço-tempo provocada pela presença de massa e energia.</span>");
          writeToTerminal("<span class='t-green'>Execução concluída com sucesso.</span>");
        }, 1000);
      }
    }, 250);

    return;
  }

  if (termCommands[baseCmd]) {
    const result = typeof termCommands[baseCmd] === "function" ? termCommands[baseCmd]() : termCommands[baseCmd];
    writeToTerminal(result);
  } else {
    writeToTerminal(`<span class='t-red'>Comando não reconhecido: '${cmdVal}'. Digite 'help' para comandos válidos.</span>`);
  }
}

function typeAndRunInTerminal(text) {
  const terminalSection = document.getElementById("terminal-section");
  if (!terminalSection) return;

  terminalSection.scrollIntoView({ behavior: "smooth" });

  const input = document.getElementById("terminal-input");
  if (!input) return;

  input.focus();
  input.value = "";

  let index = 0;
  const typeSpeed = 50; // ms per letter

  function typeLetter() {
    if (index < text.length) {
      input.value += text[index];
      index++;
      setTimeout(typeLetter, typeSpeed);
    } else {
      setTimeout(() => {
        const cmdVal = input.value.trim();
        input.value = "";
        executeTerminalCommand(cmdVal);
      }, 300);
    }
  }

  setTimeout(typeLetter, 700);
}

if (terminalInput) {
  terminalInput.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
      const cmdVal = this.value.trim();
      this.value = "";
      executeTerminalCommand(cmdVal);
    }
  });
}

// --- Canvas Dynamic Background grid/scanning animation ---
const canvas = document.getElementById("grid-canvas");
const ctx = canvas.getContext("2d");

let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

// Particles network background
const particles = [];
const particleCount = 45;

for (let i = 0; i < particleCount; i++) {
  particles.push({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    radius: Math.random() * 2 + 1,
    alpha: Math.random() * 0.5 + 0.1
  });
}

let mouseX = 0;
let mouseY = 0;
window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function drawGridBackground() {
  ctx.fillStyle = "rgba(7, 9, 11, 0.2)"; // trailing opacity for smooth animation
  ctx.fillRect(0, 0, width, height);

  // Draw cybernetic network nodes
  ctx.strokeStyle = "rgba(0, 255, 102, 0.04)";
  ctx.lineWidth = 1;

  for (let i = 0; i < particleCount; i++) {
    const p1 = particles[i];
    p1.x += p1.vx;
    p1.y += p1.vy;

    // Bounce off walls
    if (p1.x < 0 || p1.x > width) p1.vx *= -1;
    if (p1.y < 0 || p1.y > height) p1.vy *= -1;

    // Draw particle
    ctx.fillStyle = `rgba(0, 255, 102, ${p1.alpha})`;
    ctx.beginPath();
    ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
    ctx.fill();

    // Check connections
    for (let j = i + 1; j < particleCount; j++) {
      const p2 = particles[j];
      const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      if (dist < 150) {
        ctx.strokeStyle = `rgba(0, 255, 102, ${(1 - dist / 150) * 0.08})`;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
    }

    // Connect to mouse
    const mouseDist = Math.hypot(p1.x - mouseX, p1.y - mouseY);
    if (mouseDist < 200) {
      ctx.strokeStyle = `rgba(0, 255, 102, ${(1 - mouseDist / 200) * 0.12})`;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(mouseX, mouseY);
      ctx.stroke();
    }
  }

  requestAnimationFrame(drawGridBackground);
}

// Start animation loop
drawGridBackground();

// --- Manual Specification Editor Interactivity ---
const toggleEditBtn = document.getElementById("toggle-edit-specs-btn");
const editSpecsPanel = document.getElementById("edit-specs-panel");
const applySpecsBtn = document.getElementById("apply-specs-btn");
const resetSpecsBtn = document.getElementById("reset-specs-btn");

const inputGpuClass = document.getElementById("input-gpu-class");
const inputVram = document.getElementById("input-vram");
const inputRam = document.getElementById("input-ram");
const inputCpuAvx2 = document.getElementById("input-cpu-avx2");

// Map dropdown choice to VRAM
const gpuPresets = {
  rtx4090: { name: "NVIDIA GeForce RTX 4090", vram: 24, ram: 32 },
  rtx4080: { name: "NVIDIA GeForce RTX 4080", vram: 16, ram: 32 },
  rtx4070ti: { name: "NVIDIA GeForce RTX 4070 Ti", vram: 12, ram: 16 },
  rtx3090: { name: "NVIDIA GeForce RTX 3090", vram: 24, ram: 32 },
  rtx3080: { name: "NVIDIA GeForce RTX 3080", vram: 12, ram: 16 },
  rtx4070: { name: "NVIDIA GeForce RTX 4070", vram: 12, ram: 16 },
  rtx4060: { name: "NVIDIA GeForce RTX 4060", vram: 8, ram: 16 },
  rtx3060: { name: "NVIDIA GeForce RTX 3060", vram: 12, ram: 16 },
  rtx3060ti: { name: "NVIDIA GeForce RTX 3060 Ti", vram: 8, ram: 16 },
  rtx2060: { name: "NVIDIA GeForce RTX 2060", vram: 6, ram: 16 },
  gtx1660: { name: "NVIDIA GeForce GTX 1660 Super", vram: 6, ram: 16 },
  gtx1060: { name: "NVIDIA GeForce GTX 1060", vram: 6, ram: 16 },
  rtx3050: { name: "NVIDIA GeForce RTX 3050", vram: 8, ram: 16 },
  rx7900xtx: { name: "AMD Radeon RX 7900 XTX", vram: 24, ram: 32 },
  rx7800xt: { name: "AMD Radeon RX 7800 XT", vram: 16, ram: 16 },
  rx6700xt: { name: "AMD Radeon RX 6700 XT", vram: 12, ram: 16 },
  rx6600: { name: "AMD Radeon RX 6600", vram: 8, ram: 16 },
  applem3max: { name: "Apple M3 Max", vram: 36, ram: 48 },
  applem3pro: { name: "Apple M3 Pro", vram: 14, ram: 18 },
  applem1m2: { name: "Apple M1/M2", vram: 12, ram: 16 },
  applem1m2base: { name: "Apple M1/M2 Base", vram: 6, ram: 8 },
  inteliris: { name: "Intel Iris Xe Graphics", vram: 2, ram: 8 },
  amdvega: { name: "AMD Radeon Vega Graphics", vram: 2, ram: 8 }
};

if (toggleEditBtn) {
  toggleEditBtn.addEventListener("click", () => {
    editSpecsPanel.classList.toggle("hidden");
  });
}

if (inputGpuClass) {
  inputGpuClass.addEventListener("change", function() {
    const val = this.value;
    if (val !== "custom" && gpuPresets[val]) {
      inputVram.value = gpuPresets[val].vram;
      inputRam.value = gpuPresets[val].ram;
    }
  });
}

if (applySpecsBtn) {
  applySpecsBtn.addEventListener("click", () => {
    // Read user overrides
    const gpuClass = inputGpuClass.value;
    
    if (gpuClass !== "custom" && gpuPresets[gpuClass]) {
      systemSpecs.gpu = gpuPresets[gpuClass].name;
    } else {
      systemSpecs.gpu = "GPU Customizada";
    }

    systemSpecs.vram = parseInt(inputVram.value) || 4;
    systemSpecs.ram = parseInt(inputRam.value) || 8;
    systemSpecs.cpuAvx2 = inputCpuAvx2.value === "true";

    // Refresh UI
    updateHardwareHUD(systemSpecs);
    updateSliderExplainer();
    
    // Slide panel closed
    editSpecsPanel.classList.add("hidden");

    // Write log to console
    writeToTerminal("<span class='t-yellow'>Sistema: Especificações de hardware atualizadas manualmente.</span>");
  });
}

if (resetSpecsBtn) {
  resetSpecsBtn.addEventListener("click", () => {
    systemSpecs = estimateHardwareSpecs();
    
    // Sync editor form
    inputGpuClass.value = "custom";
    inputVram.value = systemSpecs.vram;
    inputRam.value = systemSpecs.ram;
    inputCpuAvx2.value = systemSpecs.cpuAvx2 ? "true" : "false";

    // Refresh UI
    updateHardwareHUD(systemSpecs);
    updateSliderExplainer();
    
    editSpecsPanel.classList.add("hidden");
    writeToTerminal("<span class='t-green'>Sistema: Especificações redetectadas via APIs do navegador.</span>");
  });
}

// --- Search and category filter tabs ---
const searchInput = document.getElementById("model-search");
const filterTabs = document.querySelectorAll(".filter-tab");

if (searchInput) {
  searchInput.addEventListener("input", renderModelTable);
}

filterTabs.forEach(tab => {
  tab.addEventListener("click", function() {
    filterTabs.forEach(t => t.classList.remove("active"));
    this.classList.add("active");
    renderModelTable();
  });
});

// --- Modal Dialogs (About & Model Details) ---
const aboutBtn = document.getElementById("about-btn");
const aboutModal = document.getElementById("about-modal");
const closeModalBtn = document.getElementById("close-modal-btn");

const modelModal = document.getElementById("model-modal");
const closeModelModalBtn = document.getElementById("close-model-modal-btn");
const modalCopyBtn = document.getElementById("modal-copy-btn");

if (aboutBtn && aboutModal && closeModalBtn) {
  aboutBtn.addEventListener("click", (e) => {
    e.preventDefault();
    aboutModal.classList.remove("hidden");
  });

  closeModalBtn.addEventListener("click", () => {
    aboutModal.classList.add("hidden");
  });

  aboutModal.addEventListener("click", (e) => {
    if (e.target === aboutModal) {
      aboutModal.classList.add("hidden");
    }
  });
}

if (modelModal && closeModelModalBtn) {
  closeModelModalBtn.addEventListener("click", () => {
    modelModal.classList.add("hidden");
  });

  modelModal.addEventListener("click", (e) => {
    if (e.target === modelModal) {
      modelModal.classList.add("hidden");
    }
  });
}

const modalSimulateBtn = document.getElementById("modal-simulate-btn");
if (modalSimulateBtn) {
  modalSimulateBtn.addEventListener("click", () => {
    if (activeModalModelId) {
      modelModal.classList.add("hidden");
      typeAndRunInTerminal(`run ${activeModalModelId}`);
    }
  });
}

if (modalCopyBtn) {
  modalCopyBtn.addEventListener("click", function() {
    const cmd = this.getAttribute("data-cmd");
    navigator.clipboard.writeText(cmd).then(() => {
      const originalSvg = this.innerHTML;
      this.innerHTML = '<span class="t-green" style="font-size:0.75rem; font-family: var(--font-mono); font-weight: bold;">COPIADO!</span>';
      setTimeout(() => {
        this.innerHTML = originalSvg;
      }, 1500);
    });
  });
}

// --- 3D Hologram (Three.js) ---
let threeScene, threeCamera, threeRenderer, hologramMesh, particleSystem;

function init3DHologram() {
  if (typeof THREE === "undefined") {
    console.warn("Three.js não carregado. Pulando renderização 3D do núcleo.");
    return;
  }
  const container = document.getElementById("canvas-3d-hologram");
  if (!container) return;

  // Clear previous canvases if any
  container.innerHTML = "";

  const width = container.clientWidth || 170;
  const height = container.clientHeight || 170;

  // Scene
  threeScene = new THREE.Scene();

  // Camera
  threeCamera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
  threeCamera.position.z = 2.5;

  // Renderer
  threeRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  threeRenderer.setSize(width, height);
  threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(threeRenderer.domElement);

  // Hologram core - wireframe sphere (Icosahedron)
  const geometry = new THREE.IcosahedronGeometry(0.9, 1);
  const material = new THREE.MeshBasicMaterial({
    color: 0x00ff66,
    wireframe: true,
    transparent: true,
    opacity: 0.18,
    blending: THREE.AdditiveBlending
  });
  hologramMesh = new THREE.Mesh(geometry, material);
  threeScene.add(hologramMesh);

  // Outer particle shell
  const particleCount = 140;
  const particleGeometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  
  for(let i = 0; i < particleCount; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    const r = 1.1 + Math.random() * 0.15; // slightly larger than mesh

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }

  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  // Glowing points material
  const pMaterial = new THREE.PointsMaterial({
    color: 0x00ff66,
    size: 0.045,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending
  });

  particleSystem = new THREE.Points(particleGeometry, pMaterial);
  threeScene.add(particleSystem);

  // Orbit rotation animation
  let animationFrameId;
  function animate() {
    animationFrameId = requestAnimationFrame(animate);

    // Rotate core and shell
    if (hologramMesh) {
      hologramMesh.rotation.y += 0.004;
      hologramMesh.rotation.x += 0.003;
    }
    if (particleSystem) {
      particleSystem.rotation.y -= 0.002;
      particleSystem.rotation.x -= 0.0015;
    }

    // Dynamic wave expansion/pulse
    const time = Date.now() * 0.0015;
    if (hologramMesh) {
      const scale = 1.0 + Math.sin(time) * 0.04;
      hologramMesh.scale.set(scale, scale, scale);
    }

    threeRenderer.render(threeScene, threeCamera);
  }
  animate();

  // Resize handler
  window.addEventListener('resize', () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (threeCamera && threeRenderer) {
      threeCamera.aspect = w / h;
      threeCamera.updateProjectionMatrix();
      threeRenderer.setSize(w, h);
    }
  });
}

// Update hologram color based on score state
function updateHologramColor(colorHex) {
  if (typeof THREE === "undefined") return;
  if (hologramMesh && hologramMesh.material) {
    hologramMesh.material.color.setHex(colorHex);
  }
  if (particleSystem && particleSystem.material) {
    particleSystem.material.color.setHex(colorHex);
  }
}

// --- Initial Startup Execution ---
window.addEventListener("DOMContentLoaded", () => {
  // Detect specs from browser environment
  systemSpecs = estimateHardwareSpecs();

  // Preset editor inputs with detected specs
  if (inputVram) inputVram.value = systemSpecs.vram;
  if (inputRam) inputRam.value = systemSpecs.ram;
  if (inputCpuAvx2) inputCpuAvx2.value = systemSpecs.cpuAvx2 ? "true" : "false";

  // Initial draw
  updateHardwareHUD(systemSpecs);
  updateSliderExplainer();

  // Start 3D Hologram scene
  init3DHologram();

  // Intersection Observer for scroll animations (similar to premium templates)
  const observerOptions = {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('[data-reveal]').forEach(el => {
    el.classList.add('reveal');
    const type = el.dataset.reveal || 'up';
    el.classList.add(`reveal-${type}`);
    revealObserver.observe(el);
  });

  // Header height and style transformation on scroll
  const header = document.getElementById('main-header');
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        header.classList.add('header-scrolled');
      } else {
        header.classList.remove('header-scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger once initially
  }
});
