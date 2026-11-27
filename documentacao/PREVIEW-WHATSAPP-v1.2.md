# PREMIUM INVITES — PREVIEW DO WHATSAPP AUTOMÁTICO (Master v1.2)

## Qual problema foi resolvido?

O WhatsApp consulta o HTML recebido do servidor e normalmente **não executa o JavaScript do config.js**. Por isso, simplesmente indicar `artes.previewWhatsApp` no config não mostrava a imagem na conversa.

Agora o `scripts/gerar-preview.mjs` lê o `config.js`, identifica o repositório pelo GitHub Actions e gera as metatags **no HTML publicado** (`dist/index.html`). O `index.html` original fica inalterado.

## Em cada novo convite

1. **Copie todos os arquivos do Master v1.2**, inclusive `.github/workflows/publicar-pages.yml` e `scripts/gerar-preview.mjs`. Não envie somente `index.html`/`config.js`.
2. Atualize `nome` e `idade` no `config.js`.
3. Substitua `assets/preview-whatsapp.jpeg` por uma imagem **JPEG 1200 x 630** do novo convite. Mantenha nome e extensão. Se preferir `preview-whatsapp.jpg`, atualize `artes.previewWhatsApp` para o mesmo nome.
4. Opcional: configure `preview.titulo` e `preview.descricao` em `config.js`. Se vazios, são gerados a partir do nome e idade.
5. Faça upload no GitHub para a branch `main`.
6. **Uma vez por repositório:** abra **Settings → Pages → Build and deployment → Source → GitHub Actions**. Não use `Deploy from a branch`.
7. Confira em **Actions → Publicar convite com preview WhatsApp** se a publicação ficou verde (concluída).
8. Compartilhe o endereço `https://SEU_USUARIO.github.io/NOME-DO-REPOSITORIO/` no WhatsApp.

### Campos prontos no config.js

```javascript
nome: "Nome da Cliente",
idade: "XV",
artes: {
  // ...
  previewWhatsApp: "assets/preview-whatsapp.jpeg"
},
preview: {
  titulo: "",      // opcional; vazio = nome + idade + "Convite Especial"
  descricao: "",   // opcional; vazio = convite personalizado automático
  imagem: "",      // opcional; vazio = artes.previewWhatsApp
  urlBase: ""      // opcional; vazio = detectar o repositório GitHub
},
```

## O que é automático?

- Título e descrição da prévia.
- `og:image` com URL absoluta para a imagem correta daquele repositório.
- `og:url`, `og:type`, `og:image:type`, e dimensões para JPEG/PNG.
- Tags `twitter:card` e `twitter:image`.

O sistema **não** altera a identidade visual do convite, o editor `?editor=1`, os botões invisíveis, as artes ou o álbum V6.

## Problemas comuns

**1. Aparece o convite no navegador, mas no WhatsApp aparece apenas o link:**
Abra o repositório → `Settings → Pages`. Confirme que o Source é **GitHub Actions**. O workflow só funciona com esta opção. Abra **Actions** e verifique os logs da execução.

**2. A imagem é de outro cliente:**
Confira `assets/preview-whatsapp.jpeg` no novo repositório e a opção `artes.previewWhatsApp` no `config.js`. Para verificar a prévia no HTML publicado, abra o site, visualize o código-fonte (Ctrl+U) e procure `og:image`. A URL deve apontar para o próprio repositório.

**3. Mudei a imagem, mas a prévia continua antiga:**
Aguarde a publicação ser concluída. Em seguida compartilhe uma URL com um parâmetro novo, por exemplo `?v=2` (depois `?v=3`). O cache do WhatsApp não é controlado pelo GitHub.

**4. GitHub Actions falha: "Imagem não encontrada":**
Confira exatamente o nome, extensão e caminho da imagem, inclusive maiúsculas e minúsculas. Os nomes `preview-whatsapp.jpeg` e `preview-whatsapp.jpg` são diferentes.

**5. A Action não aparece:**
O arquivo **`.github/workflows/publicar-pages.yml`** precisa estar no repositório, dentro da pasta `.github` (que pode ficar oculta no computador). Se estiver ausente, copie o Master completo.

**6. O site antes estava em Deploy from a branch:**
Não apague o repositório. Mude apenas o Source para **GitHub Actions**, confirme que o workflow executou e teste o endereço antigo. A URL permanece a mesma no GitHub Pages padrão.

**7. Domínio próprio:**
Por padrão, o sistema produz a URL no formato `usuario.github.io/repositorio/`. Se utilizar domínio próprio, informe a URL base HTTPS em `preview.urlBase`.

## Verificação local opcional

Se você tem Node.js instalado no computador, execute na raiz do projeto:

```
PREMIUM_REPOSITORIO=premium-invites/convite-interativo-cliente node scripts/gerar-preview.mjs
```

No Windows PowerShell:

```
$env:PREMIUM_REPOSITORIO='premium-invites/convite-interativo-cliente'; node scripts/gerar-preview.mjs
```

O script escreverá uma pasta `dist/` com o HTML pronto, que é o mesmo conteúdo publicado pela Action. **Não precisa enviar `dist/` ao GitHub** quando usar a automação.
