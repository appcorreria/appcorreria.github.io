// Demonstração da janelinha e troca de estilo. Nada é gravado nem enviado.
(function () {
  "use strict";
  var pega = function (id) { return document.getElementById(id); };
  var numero = function (v, casas) {
    return v.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
  };
  var real = function (v) { return "R$ " + numero(v, 2); };
  // Mesma conta do app: valor dividido pelo tempo em horas
  var porHora = function (reais, minutos) { return reais / (minutos / 60); };

  // Mesmos limites do app: de R$ 0,50 a R$ 10,00, de 10 em 10 centavos
  var META_MINIMA = 50, META_MAXIMA = 1000, META_PASSO = 10, CUSTO_KM = 0.20;
  var meta = 200;
  var espera = pega("espera"), tempo = pega("tempo"), valor = pega("valor"), km = pega("km");
  var comparacoes = Array.prototype.slice.call(document.querySelectorAll(".comparar button"));
  var MAIOR_ESPERA = 25;

  function ler(campo, texto) {
    pega(campo.id + "-lido").textContent = texto;
    campo.setAttribute("aria-valuetext", texto);
  }

  function atualizar() {
    var parado = Number(espera.value), rota = Number(tempo.value);
    var reais = Number(valor.value) / 100;
    var distancia = Number(km.value) / 10;
    // Mesma conta do app: valor dividido pelo km, comparado com a meta
    var porKm = reais / distancia;
    var verde = Math.round(porKm * 100) >= meta;
    var previsto = real(porHora(reais, rota)), comEspera = real(porHora(reais, rota + parado));

    ler(espera, parado + " min");
    ler(tempo, rota + " min");
    ler(valor, real(reais));
    ler(km, numero(distancia, 1) + " km");
    pega("meta-lida").textContent = real(meta / 100) + "/km";
    pega("meta-menos").disabled = meta <= META_MINIMA;
    pega("meta-mais").disabled = meta >= META_MAXIMA;

    pega("j-valor").textContent = real(porKm) + "/km";
    pega("j-liquido").textContent = "Líquido: " + real(porKm - CUSTO_KM) + "/km depois do combustível";
    pega("j-espera").textContent = "Espera nessa loja: " + parado + " min";
    pega("j-hora").textContent = previsto + "/h previsto · " + comEspera + "/h com a espera";
    pega("janelinha").dataset.cor = verde ? "verde" : "amarelo";
    pega("cor").textContent = verde ? "Verde: paga a sua meta por km ou mais." : "Amarelo: paga menos que a sua meta por km.";
    pega("resposta").textContent = parado
      ? "Com " + parado + " min de espera, essa oferta rende " + comEspera + " por hora."
      : "Sem espera, essa oferta rende " + previsto + " por hora.";

    // A mesma oferta com 5 e com 25 min de espera, na mesma escala de tempo
    comparacoes.forEach(function (b) {
      var m = Number(b.dataset.espera), partes = b.querySelectorAll("i");
      b.querySelector("b").textContent = real(porHora(reais, rota + m)) + "/h";
      partes[0].style.width = m / (rota + MAIOR_ESPERA) * 100 + "%";
      partes[1].style.width = rota / (rota + MAIOR_ESPERA) * 100 + "%";
      b.setAttribute("aria-pressed", String(m === parado));
    });
  }

  function mudarMeta(passo) {
    meta = Math.min(META_MAXIMA, Math.max(META_MINIMA, meta + passo));
    atualizar();
  }

  [espera, tempo, valor, km].forEach(function (c) { c.addEventListener("input", atualizar); });
  comparacoes.forEach(function (b) {
    b.addEventListener("click", function () { espera.value = b.dataset.espera; atualizar(); });
  });
  pega("meta-menos").addEventListener("click", function () { mudarMeta(-META_PASSO); });
  pega("meta-mais").addEventListener("click", function () { mudarMeta(META_PASSO); });
  atualizar();

  function vestir() {
    var marcado = document.querySelector("input[name=estilo]:checked");
    if (marcado) pega("celular").dataset.estilo = marcado.value;
  }
  document.querySelectorAll("input[name=estilo]").forEach(function (o) { o.addEventListener("change", vestir); });
  vestir();
})();
