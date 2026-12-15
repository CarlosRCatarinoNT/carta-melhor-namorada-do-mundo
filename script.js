const envelope = document.getElementById("envelope");
envelope.addEventListener("click", () => {
  envelope.disabled = true;
  envelope.classList.add("aberto");
  const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const capa = document.getElementById("capa");
  setTimeout(() => capa.classList.add("saindo"), calmo ? 0 : 1600);
  setTimeout(() => {
    capa.hidden = true;
    document.getElementById("conteudo").hidden = false;
    scrollTo({ top: 0, behavior: "instant" });
    document.getElementById("carta").focus({ preventScroll: true });
  }, calmo ? 0 : 2100);
});
