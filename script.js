// Buton ile bilgi gösterme ve gizleme
const buton = document.getElementById("bilgiButonu");
if (buton) {
  buton.addEventListener("click", function () {
    const bilgi = document.getElementById("ekBilgi");
    bilgi.hidden = !bilgi.hidden;
    buton.textContent = bilgi.hidden ? "Bilgi Göster" : "Bilgiyi Gizle";
  });
}
// Form örneği: mesaj gönderilmez
const form = document.getElementById("iletisimFormu");
if (form) {
  form.addEventListener("submit", function (olay) {
    olay.preventDefault();
    document.getElementById("formSonuc").textContent = "Form kontrol edildi. Mesaj gönderilmedi.";
  });
}
// JSON.parse örneği
const veri = '{"konu":"Arabalar","aktif":true}';
console.log(JSON.parse(veri).konu);
