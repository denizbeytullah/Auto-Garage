// Bilgi gösterme butonu
const buton = document.getElementById("bilgiButonu");
if (buton) {
  buton.addEventListener("click", function () {
    const bilgi = document.getElementById("ekBilgi");
    bilgi.hidden = !bilgi.hidden;
    buton.textContent = bilgi.hidden ? "Bilgi Göster" : "Bilgiyi Gizle";
  });
}
// Araç seçimi: basit bir kullanıcı etkileşimi
const form = document.getElementById("aracFormu");
if (form) {
  form.addEventListener("submit", function (olay) {
    olay.preventDefault();
    const secim = document.getElementById("ihtiyac").value;
    const oneriler = {
      gunluk:
        "Günlük ulaşım için kompakt veya sedan araçları inceleyebilirsiniz.",
      aile: "Aile yolculukları için geniş iç hacimli SUV modellerini inceleyebilirsiniz.",
      elektrik:
        "Elektrikli otomobillerin menzil ve şarj seçeneklerini karşılaştırabilirsiniz.",
    };
    document.getElementById("aracSonuc").textContent = oneriler[secim];
  });
}
// JSON.parse örneği
const veri = '{"konu":"Arabalar","aktif":true}';
console.log(JSON.parse(veri).konu);
