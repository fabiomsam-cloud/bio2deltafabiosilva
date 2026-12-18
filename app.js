/* bio2deltafabiosilva — segunda página de bio do @deltafabiosilva (M18).
   Esta página NÃO pede e NÃO guarda nome, telefone nem e-mail. Ela só conta:
     - a visita           → evento "bio2_view"
     - o toque num botão  → evento "bio2_click", com o código do botão em produto_code
   Os dois vão para a mesma tabela da bio atual (bio_events, pela função bio-lead), sempre com
   utm_campaign = bio2_deltafabiosilva. Os nomes "bio2_view" e "bio2_click" são diferentes de propósito:
   o painel e o funil da bio atual contam "view" e "click" sem olhar a campanha, e assim não se misturam.

   A origem é FIXA: a página não lê utm do próprio endereço. Os endereços dos botões estão escritos
   por inteiro no index.html, já com a origem; este arquivo não mexe neles.

   SIMULAÇÃO: fora do endereço oficial (CFG.hostNoAr), ou com ?sim=1 no endereço, nada é enviado.
   O evento fica só na lista window.BIO2_SIM e no console. É assim que se testa sem gravar visita de verdade. */
(function () {
  var CFG = {
    api: "https://dqpxugdhlgafvddavzzp.supabase.co/functions/v1/bio-lead",
    hostNoAr: "fabiomsam-cloud.github.io",
    marca: { utm_source: "instagram", utm_medium: "bio2_delta", utm_campaign: "bio2_deltafabiosilva" },
    eventoVisita: "bio2_view",
    eventoClique: "bio2_click"
  };

  var sim = true;
  try { sim = location.hostname !== CFG.hostNoAr || /[?&]sim=1(&|$)/.test(location.search); } catch (_) {}
  window.BIO2_SIM = sim ? [] : null;

  var sid = null;
  try { sid = sessionStorage.getItem("bio2_sid"); } catch (_) {}
  if (!sid) {
    sid = Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    try { sessionStorage.setItem("bio2_sid", sid); } catch (_) {}
  }

  function track(event, extra) {
    var body = { action: "event", session_id: sid, event: event };
    var k;
    for (k in CFG.marca) body[k] = CFG.marca[k];
    for (k in (extra || {})) body[k] = extra[k];
    if (sim) {
      window.BIO2_SIM.push(body);
      try { console.log("[bio2 · simulação] evento NÃO enviado: " + JSON.stringify(body)); } catch (_) {}
      return;
    }
    try {
      fetch(CFG.api, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), keepalive: true })
        .catch(function () {});
    } catch (_) {}
  }

  var botoes = document.querySelectorAll("a[data-botao]");
  for (var i = 0; i < botoes.length; i++) {
    (function (a) {
      a.addEventListener("click", function () {
        track(CFG.eventoClique, { step: "botao", produto_code: a.getAttribute("data-botao") });
      });
    })(botoes[i]);
  }

  track(CFG.eventoVisita);
})();
