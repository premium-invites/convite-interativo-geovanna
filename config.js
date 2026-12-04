/* ===========================================================================
   PREMIUM INVITES STUDIO — CONFIG.JS MESTRE v1.2 — EDITOR + PREVIEW WHATSAPP AUTOMÁTICO
   PARA NOVO CLIENTE: edite SOMENTE este config.js e substitua as artes.
   NÃO precisa editar o index.html e NÃO coloque nome do repositório aqui.

   Passos rápidos:
   1) Dados, links e WhatsApp.
   2) Ativar/desativar telas em funcionalidades.
   3) Trocar os arquivos da pasta assets/ (mesmos nomes).
   4) Se os botões já estiverem desenhados na arte, use estilo "invisivel".
   5) Para ajustar POSIÇÕES e APARÊNCIA, abra o site com ?editor=1.
   6) No editor, use "Somente área de clique" para botões já desenhados na arte.
   7) Copie os dois blocos (hotspots e aparenciaBotoes) gerados pelo editor.
   8) WhatsApp: só preencha nome, idade e troque assets/preview-whatsapp.jpeg.
      A GitHub Action gera automaticamente as metatags no HTML PUBLICADO.
   =========================================================================== */
window.CONFIG = {
  // 1. IDENTIDADE DO EVENTO
  nome: "Geovanna Correia",
  idade: "XV",
  dataEvento: "2027-07-03T19:30:00-03:00", // ISO com fuso do local do evento
  local: "Espaço Lumier",

  // 2. CONTATOS E LINKS (substituir os exemplos, não reutilizar dados de clientes)
  whatsapp: {
    numero: "+556195946503", // DDI + DDD + número, APENAS DÍGITOS, ex.: 5588999999999
    mensagem: "Olá! Gostaria de confirmar minha presença no aniversário da Geovanna."
  },
  mapa: "https://www.google.com/maps/place/Espaco+Lumier/@-15.8020342,-48.0428835,21z/data=!4m12!1m5!3m4!2zMTXCsDQ4JzA3LjMiUyA0OMKwMDInMzQuMCJX!8m2!3d-15.8020239!4d-48.042778!3m5!1s0x935a32f61fec68cd:0xdb473c431db6d1cb!8m2!3d-15.8020342!4d-48.042887!16s%2Fg%2F11b6j772rg?hl=pt-BR&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D", // URL completa do Google Maps
  contatoStudio: {
    numero: "+5588988692212", // WhatsApp do estúdio para o pop-up Info
    mensagem: "Olá! Vim pelo convite da Geovanna e quero conhecer os convites da Premium Invites."
  },
  album: {
    ativo: false, // true APENAS quando o álbum tiver sido contratado
    link: "album/" // caminho relativo: funciona em qualquer repositório GitHub Pages
  },

  // 3. CONFIRMAÇÃO DE PRESENÇA — FORMULÁRIO SUPABASE (RSVP V1.5)
  // Para voltar ao WhatsApp: usarListaSupabase: false
  // E-mail da aniversariante: configurar apenas no Supabase; não publicar no config.js.
  confirmacao: {
    usarListaSupabase: true,
    eventoId: "geovanna-correia-03-07-2027",
    supabaseUrl: "https://fzmwqtfcjxqmblraoxoc.supabase.co",
    supabasePublishableKey: "sb_publishable_jahCYyiTSKOCXw9vhEwfkA_oizjGWw5",
    funcao: "rsvp",
    painel: "painel-confirmacoes.html",
    reconhecerNavegador: true,
    bloquearNovoCadastro: true,
    permitirAlterarResposta: true,
    permitirEditarNome: false,
    permitirAcompanhantes: true,
    maxAcompanhantes: 3,
    exigirNomeAcompanhantes: true,
    exigirParentescoAcompanhantes: true
  },

  // 4. ATIVAR OU DESATIVAR FUNÇÕES
  // INFO é SEMPRE ATIVO por padrão e não precisa estar aqui.
  funcionalidades: {
    carta: true,
    video: true,       // requer assets/video.mp4
    musica: true,      // requer assets/musica.mp3
    confirmar: true,
    localizacao: true,
    manual: false,
    dresscode: true,
    presentes: true,
    contagem: false,
    pix: true
  },

  // 4. ARQUIVOS DAS ARTES (troque-os preservando os nomes para facilitar)
  artes: {
    carta: "assets/carta.webp",
    principal: "assets/principal.webp",
    manual: "assets/manual.webp",
    dresscode: "assets/dresscode.webp",
    presentes: "assets/presentes.webp",
    info: "assets/info.webp",
    musica: "assets/musica.mp3",
    video: "assets/video.mp4",
    previewWhatsApp: "assets/preview-whatsapp.jpg" // arquivo para compartilhar como imagem
  },

  // 4B. PREVIA DO WHATSAPP: o GitHub Actions preenche o HTML automaticamente.
  // Deixe em branco para gerar título/descrição a partir de nome e idade.
  // imagem: deixe vazio para usar artes.previewWhatsApp.
  // urlBase: deixe vazio para calcular pelo nome do repositório no GitHub.
  preview: {
    titulo: "",      // opcional: ex. "Alice • XV | Convite Especial"
    descricao: "",   // opcional: ex. "Você está convidado para uma noite especial!"
    imagem: "",      // opcional: ex. "assets/preview-whatsapp.jpeg"
    urlBase: ""      // opcional: para domínio próprio (ex. https://convites.exemplo.com/)
  },

  // 5. APARÊNCIA — APENAS CORES E EFEITOS, ARTES SÃO LIVRES
  tema: {
    corFundo: "#0d1b35",
    corDestaque: "#d4adce",
    corTexto: "#ffffff",
    vidro: "rgba(255,255,255,.17)",
    bordaVidro: "rgba(255,255,255,.55)"
  },
  principal: {
    // "invisivel" = áreas clicáveis sobre botões desenhados na própria arte.
    // "glass" = mostra botões Liquid Glass gerados pelo index.html.
    estiloBotoes: "invisivel", // padrão do MASTER: botões já desenhados na arte
    // "automatico" organiza 3, 4 ou 5 botões; "manual" usa posições abaixo.
    layout: "manual", // obrigatório para posições arrastadas no ?editor=1
    mostrarRotulos: true,
    tamanhoGlass: 23, // % de largura; sempre quadrado visual
    topoGlass: 61,    // % de altura onde começa o grupo de botões
    infoEstilo: "invisivel" // botão i continua CLICÁVEL, mas só a arte é visível
  },

  // 6. CONTAGEM REGRESSIVA
  contagem: {
    textoFinal: "A festa começou!",
    corTexto: "#ffffff"
  },

  // 7. PIX (botão em tela de presentes ou na página principal)
  pix: {
    chave: "61996603075", // somente se funcionalidade pix estiver ativa
    tela: "presentes", // "presentes" ou "principal"
    texto: "Copiar chave Pix"
  },

  // 8. MÚSICA E VÍDEO
  midia: {
    volume: 0.5,
    videoMudo: true,
    mostrarPularVideo: false
  },

  // 9. ÁREAS CLICÁVEIS - PORCENTAGEM DE 0 a 100 DA ARTE 9:16
  // Com layout automático, as posições principais são geradas conforme as
  // funcionalidades ativas. Com layout manual, vale o que está abaixo.
  // O editor ?editor=1 permite ARRASTAR e REDIMENSIONAR, depois COPIAR O CÓDIGO.
  // Nenhuma destas posições precisa ser alterada para os botões Glass automáticos.
  // Copie estes dois blocos e substitua os correspondentes no config.js.
// IMPORTANTE: mantenha principal.layout: "manual" para respeitar as posições editadas.
hotspots: {
  "confirm": {
    "left": 21.89,
    "top": 57.61,
    "width": 15.43,
    "height": 8.57
  },
  "map": {
    "left": 42.57,
    "top": 57.18,
    "width": 15.63,
    "height": 9
  },
  "gift": {
    "left": 61.34,
    "top": 57.28,
    "width": 16.39,
    "height": 8.9
  },
  "dress": {
    "left": 29.09,
    "top": 68.65,
    "width": 17.91,
    "height": 9.75
  },
  "manual": {
    "left": 54.9,
    "top": 88.78,
    "width": 17.72,
    "height": 8.9
  },
  "info": {
    "left": 52.18,
    "top": 69.38,
    "width": 15.81,
    "height": 9.21
  },
  "album": {
    "left": 38,
    "top": 80,
    "width": 24,
    "height": 13.5
  },
  "pix": {
    "left": 29.66,
    "top": 84.5,
    "width": 39.54,
    "height": 4
  },
  "voltarManual": {
    "left": 22,
    "top": 88,
    "width": 56,
    "height": 7
  },
  "voltarDress": {
    "left": 28.09,
    "top": 76.76,
    "width": 43.06,
    "height": 6.68
  },
  "voltarPresentes": {
    "left": 32.66,
    "top": 89.82,
    "width": 32.78,
    "height": 4.64
  },
  "contatoInfo": {
    "left": 37.61,
    "top": 68.63,
    "width": 56.28,
    "height": 8.54
  },
  "fecharInfo": {
    "left": 84,
    "top": 3,
    "width": 12,
    "height": 9
  },
  "contador": {
    "left": 20,
    "top": 46,
    "width": 60,
    "height": 9
  }
},

  // 10. COMO APARECEM BOTÕES DENTRO DAS ARTES (Voltar/Pix/Contato)
  // Se a arte já tiver "Voltar" desenhado, deixe falso.
  botoesNasArtes: {
    mostrarVoltar: false,
    mostrarPix: false,
    mostrarContatoInfo: false,
    mostrarFecharInfo: false
  },

  // 11. VISUAL INDIVIDUAL DE CADA BOTÃO (NÃO DESATIVA O CLIQUE)
  // "invisivel" = área clicável transparente sobre o botão pintado na arte.
  // "glass" = o navegador desenha o botão com efeito Liquid Glass.
  // "utilitario" = botão simples visível (bom para "Voltar" e "Copiar Pix").
  // Você pode alterar cada valor AQUI ou pelo editor ?editor=1.  
aparenciaBotoes: {
  "confirm": "invisivel",
  "map": "invisivel",
  "gift": "invisivel",
  "dress": "invisivel",
  "manual": "invisivel",
  "album": "invisivel",
  "info": "invisivel",
  "pix": "invisivel",
  "voltarManual": "invisivel",
  "voltarDress": "invisivel",
  "voltarPresentes": "invisivel",
  "contatoInfo": "invisivel",
  "fecharInfo": "glass"
},


  // 12. TEXTOS
  textos: {
    abrir: "Toque para abrir",
    confirmar: "Confirmar presença",
    localizacao: "Localização",
    manual: "Manual do convidado",
    dresscode: "Dress code",
    presentes: "Presentes",
    album: "Álbum digital",
    info: "Informações",
    voltar: "Voltar",
    pularVideo: "Pular vídeo"
  }
};
