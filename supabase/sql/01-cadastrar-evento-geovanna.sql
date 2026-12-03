-- Geovanna Correia | RSVP v1.5
-- Executar no SQL Editor do Supabase somente se for recriar a configuração.
-- O evento já foi cadastrado pela Premium Invites no projeto atual.
insert into public.rsvp_eventos(evento_id,ativo,permitir_alterar,permitir_acompanhantes,max_acompanhantes)
values('geovanna-correia-03-07-2027',true,true,true,20)
on conflict(evento_id) do update set permitir_alterar=true,permitir_acompanhantes=true,max_acompanhantes=20;
insert into public.rsvp_email_config(evento_id,ativo,destinatario,nome_evento,anexar_lista_csv)
values('geovanna-correia-03-07-2027',false,null,'Geovanna Correia',true)
on conflict(evento_id) do nothing;
