// CONFIGURAÇÕES
const WHATSAPP = "5516992206798";
const MENSAGEM = "Olá! Quero saber mais sobre o pacote de 7 dias em Copacabana.";
// Data final fixa (recomendado), ex.: "2027-01-10T23:59:00-03:00".
// Vazio: conta 6h55 a partir da primeira visita de cada pessoa.
const FIM_DA_OFERTA = "";

document.querySelectorAll(".wa").forEach(a => {
  a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MENSAGEM)}`;
  a.target = "_blank";
  a.rel = "noopener";
});

let fim = FIM_DA_OFERTA ? Date.parse(FIM_DA_OFERTA) : 0;
if (!fim) {
  try { fim = Number(localStorage.getItem("fimOferta")); } catch (e) {}
  if (!fim) {
    fim = Date.now() + (6 * 60 + 55) * 60000;
    try { localStorage.setItem("fimOferta", fim); } catch (e) {}
  }
}

function atualizar() {
  const t = Math.max(0, Math.floor((fim - Date.now()) / 1000));
  const p = n => String(n).padStart(2, "0");
  document.getElementById("h").textContent = p(Math.floor(t / 3600));
  document.getElementById("m").textContent = p(Math.floor(t / 60) % 60);
  document.getElementById("s").textContent = p(t % 60);
  if (!t) document.getElementById("tituloRelogio").textContent = "Oferta encerrada. Consulte as condições atuais";
}
atualizar();
setInterval(atualizar, 1000);
