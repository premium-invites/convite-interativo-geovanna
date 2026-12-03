-- Geovanna Correia | Notificação automática de novas confirmações/alterações
-- Local: Supabase SQL Editor. Configuração em banco, NÃO no GitHub público.
-- Pré-requisito: secrets RESEND_API_KEY e RSVP_EMAIL_FROM no Supabase,
-- com domínio remetente verificado no serviço Resend.
-- EDITE v_ativo E v_destino. Use true para enviar e false para pausar.
DO $mail$
DECLARE
  v_evento text := 'geovanna-correia-03-07-2027';
  v_nome text := 'Geovanna Correia';
  v_ativo boolean := false; -- ALTERAR PARA true QUANDO ESTIVER PRONTO
  v_destino text := NULL; -- EX.: 'geovanna@exemplo.com' (substituir pelo e-mail REAL)
  v_excel boolean := true; -- anexa toda a lista atualizada em CSV
BEGIN
  IF v_ativo AND (v_destino IS NULL OR v_destino !~ '^[^@[:space:]]+@[^@[:space:]]+[.][^@[:space:]]+$') THEN
    RAISE EXCEPTION 'Preencha o e-mail real de Geovanna antes de ativar.';
  END IF;
  INSERT INTO public.rsvp_email_config(evento_id,ativo,destinatario,nome_evento,anexar_lista_excel,atualizado_em)
  VALUES(v_evento,v_ativo,lower(btrim(v_destino)),v_nome,v_excel,now())
  ON CONFLICT(evento_id) DO UPDATE SET
    ativo=excluded.ativo, destinatario=excluded.destinatario,
    nome_evento=excluded.nome_evento, anexar_lista_excel=excluded.anexar_lista_excel,
    atualizado_em=now();
END
$mail$;
