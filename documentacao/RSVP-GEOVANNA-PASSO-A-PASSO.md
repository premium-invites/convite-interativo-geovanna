# Confirmação de presença — Geovanna Correia (RSVP v1.5)

## Já realizado

- Botão **Confirmar presença** do convite abre o formulário RSVP (em vez de WhatsApp).
- Até 20 acompanhantes por convidado (21 pessoas contando o titular).
- Cadastro isolado no Supabase: `geovanna-correia-03-07-2027`.
- Painel privado por link exclusivo para listar e baixar Excel/Excel.
- Edge Function compartilhada `rsvp`, com notificações opcionais prontas.
- Por segurança, envio de e-mails permanece **desativado** até configurar destinatária e provedor.

## Como ligar os e-mails (manual)

1. Obtenha o endereço de e-mail que receberá os avisos, com autorização da destinatária.
2. No serviço [Resend](https://resend.com/), verifique um domínio remetente e gere uma chave de API.
3. No projeto Supabase Premium Invites → **Edge Functions / Secrets**, cadastre:
   - `RESEND_API_KEY`: chave privada obtida no Resend (não deve ir ao GitHub).
   - `RSVP_EMAIL_FROM`: remetente de domínio verificado, por exemplo `Convites <avisos@seudominio.com>`.
4. Abra no GitHub o arquivo `supabase/sql/03-notificacoes-email-geovanna.sql` e **copie o conteúdo**, sem alterar o arquivo público.
5. Abra **Supabase → SQL Editor → New query**, cole ali o SQL e altere **somente no editor privado do Supabase** `v_destino := NULL` para `v_destino := 'email-real@dominio.com'` e `v_ativo := false` para `v_ativo := true`.
6. Deixe `v_excel := true` para anexar a lista Excel formatada (.xlsx). Para enviar só o resumo da alteração, use `false`.
7. Clique em **Run** no Supabase. Nunca grave o e-mail pessoal da cliente no repositório público ou no `config.js`.
8. Faça uma confirmação de teste no convite e verifique o recebimento no endereço autorizado. O e-mail é enviado após novas confirmações e alterações, não retroativamente.

**Para desativar:** execute novamente o SQL mudando `v_ativo := false` e mantendo o e-mail de destino.

## Formulário do convite

- `config.js` → `confirmacao.usarListaSupabase: true` usa o formulário; `false` volta ao WhatsApp.
- `permitirAcompanhantes: true` e `maxAcompanhantes: 20` ficam alinhados ao evento no banco.
- `rsvp.js` controla nome, resposta, acompanhantes e atualização da resposta no mesmo navegador.
- `rsvp.css` preserva o estilo do convite.
- `index.html` inclui esses arquivos e aciona `PremiumRSVP.open()`.

## Painel

O link completo privado é entregue diretamente à responsável e contém uma chave no final; **não publicar a chave dentro do GitHub ou no convite**. O painel permite atualizar e baixar Excel/Excel.

## Atenção

- Não colocar chaves `sb_secret`, `service_role` ou `RESEND_API_KEY` em `config.js` ou `index.html`.
- A lista contém dados pessoais. Compartilhe o link privado e e-mails com a destinatária autorizada.
- `rsvp_email_config` é comum a todos os eventos: use sempre o `evento_id` exato para não modificar outra cliente.
- O envio de e-mails depende do serviço Resend estar configurado e das cotas/limites da conta.
