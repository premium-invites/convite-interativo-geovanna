# PREMIUM INVITES STUDIO — MODELOS MESTRES v1.2

**Comece por `documentacao/GUIA-PASSO-A-PASSO.md`.**

Este projeto é o **MODELO**, não um convite de cliente. As artes incluídas são placeholders e devem ser substituídas.

## Regra principal

**Novo cliente = duplicar este projeto + trocar artes + preencher `config.js` + publicar.**

Não há nome de repositório fixo em nenhum `index.html` e todos os caminhos para artes/álbum são relativos. Você não precisa editar o HTML para trocar informações ou ativar/desativar funcionalidades previstas.

| Local | Editar para cada cliente? | Conteúdo |
|---|---|---|
| `index.html` | **NÃO** | Motor fixo do convite interativo |
| `config.js` | **SIM** | Nome, contatos, links, botões, vídeo, música, tema e posições |
| `assets/*` | **SIM** | Artes do convite, preview WhatsApp e mídias opcionais |
| `album/index.html` | **NÃO** | Motor fixo do álbum V6 |
| `album/config.js` | **SIM, se houver álbum** | Evento, tema, Supabase e moldura |
| `album/assets/moldura.png` | **SIM, se houver álbum** | Moldura transparente 1080 × 1920 |
| `supabase/CRIAR-ALBUM-TESTE.sql` | **SIM, para testes** | Alterar só `v_evento` e executar no SQL Editor |

## Recursos do convite

- Carta inicial clicável; vídeo opcional em `assets/video.mp4` e música opcional em `assets/musica.mp3`.
- 3, 4 ou 5 botões principais ativáveis (RSVP, localização, manual, dress code, presentes); botão de álbum opcional.
- **Botão de informação (i) sempre presente**, que abre o pop-up `assets/info.webp`.
- Botões Liquid Glass opcionais; também aceita hotspots transparentes sobre botões que já estejam desenhados nas artes.
- Páginas de manual, dress code e presentes; ação Voltar; cópia da chave Pix; contagem regressiva opcional.
- Editor visual `?editor=1` para mover e redimensionar áreas clicáveis. **As mudanças só ficam permanentes quando copiadas para `config.js`**.
- Sem nomes de clientes nem de repositórios gravados no HTML.

## Recursos do álbum

- Foto com moldura 9:16, miniatura e original privada, enviadas ao mesmo projeto Supabase da Premium Invites.
- Galeria, contador, faixa animada 9:16, ampliação de imagem e envio por celular.
- Paleta, textos, evento e moldura controlados pelo `album/config.js`.
- Álbuns separados por `eventoId` e pastas, com políticas de teste específicas.

## ATENÇÃO — Segurança

Este pacote **NÃO é uma versão comercial segura** do álbum: os uploads utilizam permissões anônimas e `fotos-eventos` é um bucket público. O script SQL foi desenhado **para testes com imagens fictícias**; não envie QR Codes a convidados reais antes de implementar controles de acesso, proteção contra abuso e moderação. Veja `documentacao/SEGURANCA.md`.

## Como publicar — IMPORTANTE: GitHub Actions

**A partir da v1.2, configure `Settings → Pages → Build and deployment → Source: GitHub Actions`.**
Se deixar `Deploy from a branch`, o WhatsApp não receberá as tags Open Graph e o preview poderá não aparecer.

1. Copie **o conteúdo inteiro** deste Master para o repositório do novo cliente (incluindo a pasta oculta `.github/workflows/`).
2. Substitua as imagens da pasta `assets/`, incluindo `assets/preview-whatsapp.jpeg` (JPEG 1200×630).
3. Preencha `nome`, `idade` e os demais dados no `config.js`. Opcionalmente personalize `preview.titulo` e `preview.descricao`.
4. No GitHub, abra o repositório → `Settings → Pages` → selecione **GitHub Actions**.
5. Abra a aba `Actions` e verifique que o fluxo **Publicar convite com preview WhatsApp** concluiu com sucesso.
6. Copie o link do seu convite no GitHub Pages e envie para um chat do WhatsApp. Se uma imagem antiga ainda aparecer, tente acrescentar `?v=2` ao endereço do convite para mudar a URL consultada pelo cache.

**Não é necessário editar o `index.html` nem digitar o nome do repositório no `config.js`.** O fluxo descobre ambos automaticamente. O código da versão v1.1 para botões invisíveis e editor foi mantido.

Consulte `documentacao/PREVIEW-WHATSAPP-v1.2.md` para instruções detalhadas e resolução de problemas.

## Aviso de segurança do álbum

O álbum V6 acompanha o pacote sem alterações de segurança. O SQL incluso usa permissões anônimas e a galeria decorada está em bucket público: use essas configurações somente conhecendo as limitações de privacidade e abuso.
