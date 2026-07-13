/**
 * Script pré-hidratação (espelha o themeInitScript do layout). Decide ANTES do
 * primeiro paint se a boot sequence deve rodar, marcando `data-boot="pending"`
 * no <html>. O CSS usa esse atributo para mostrar o overlay sem flash.
 *
 * Skip quando: já rodou nesta sessão (sessionStorage) OU o usuário prefere
 * movimento reduzido. Assim visitas repetidas e reduced-motion pintam o Hero
 * direto, sem custo de LCP.
 */
export const bootInitScript = `
(function () {
  try {
    var done = sessionStorage.getItem("sc-boot") === "1";
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!done && !reduce) document.documentElement.setAttribute("data-boot", "pending");
  } catch (e) {}
})();
`;
