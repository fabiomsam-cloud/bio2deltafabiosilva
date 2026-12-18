# bio2deltafabiosilva

Segunda página de bio do @deltafabiosilva (missão M18). Quatro botões, nesta ordem: PC-AM, PRF, Dominei e Play Passei.
A bio antiga (`biodeltafabiosilva`, com o chat da Anne) é outro projeto e não muda.

- Endereço previsto: https://fabiomsam-cloud.github.io/bio2deltafabiosilva/
- Sem chat, sem pergunta de nome, sem formulário. A página não pede nem guarda nome, telefone ou e-mail.

## Origem (não trocar)

Todo botão leva, escrito por inteiro no `index.html`:

    utm_source=instagram&utm_medium=bio2_delta&utm_campaign=bio2_deltafabiosilva

A matrícula desta página é medida pelo `utm_campaign=bio2_deltafabiosilva`.
`bio_deltafabiosilva` (sem o 2) é a marca da bio antiga: não usar aqui.

## Eventos

`app.js` manda para a função `bio-lead` (SOU Data Core, tabela `bio_events`):

| Quando | event | produto_code |
|---|---|---|
| a página abre | `bio2_view` | vazio |
| toque num botão | `bio2_click` (step `botao`) | `web_pcamblack`, `web_prfblack`, `web_dominei_teste7` ou `vsl_playpassei_curta` |

Os nomes são diferentes de `view` e `click` de propósito: o painel e o funil da bio antiga contam `view` e `click` sem olhar a campanha.

## Simulação (teste sem gravar)

Fora do endereço oficial (por exemplo `http://127.0.0.1`), ou com `?sim=1` no endereço, nenhum evento é enviado:
ele fica só em `window.BIO2_SIM` e no console do navegador.

## Trocar um botão

Tudo está no `index.html`: selo, título, linha e endereço de cada botão. Mantenha a origem no endereço e o código em `data-botao`.
