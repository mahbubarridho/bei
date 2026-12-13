// Ubah keterangan foto di sini
const caption = ["Kunjungan BEI","Kunjungan BEI","Kunjungan BEI","Kunjungan BEI","Kunjungan BEI","Kunjungan BEI","Kunjungan BEI","Kunjungan BEI","Kunjungan BEI"];

const grid = document.getElementById("grid");
const box = document.getElementById("lightbox");

caption.forEach((teks, i) => {
  const fig = document.createElement("figure");
  fig.innerHTML = `<button><img src="foto/${i+1}.jpeg" alt="${teks}"></button><figcaption>${teks}</figcaption>`;
  const btn = fig.querySelector("button"), img = fig.querySelector("img");
  img.onerror = () => { btn.textContent = `Taruh foto/${i+1}.jpeg`; btn.disabled = true; };
  btn.onclick = () => { box.querySelector("img").src = img.src; box.showModal(); };
  grid.appendChild(fig);
});
box.onclick = e => { if (e.target.tagName !== "IMG") box.close(); };

// Ticker hiasan (angka ilustrasi, bukan data asli)
const saham = [["BBCA",1.2],["BBRI",-0.8],["TLKM",0.5],["BMRI",1.7],["ASII",-0.3],["ANTM",2.4],["UNVR",-1.1]];
const isi = "<span>Ilustrasi</span>" + saham.map(([k,v]) =>
  `<span>${k} <b class="${v>0?"up":"down"}">${v>0?"▲":"▼"} ${Math.abs(v)}%</b></span>`).join("");
document.getElementById("ticker").innerHTML = isi.repeat(4);

// Grafik candlestick di latar
const c = document.getElementById("chart");
function gambar(){
  c.width = c.clientWidth; c.height = c.clientHeight;
  const x = c.getContext("2d"), n = Math.floor(c.width/22);
  let harga = c.height*0.85;
  for(let i=0;i<n;i++){
    const tutup = harga - (c.height*0.6/n) + Math.sin(i*1.7)*28;
    x.fillStyle = tutup < harga ? "#3ddc84" : "#ff6b6b";
    x.fillRect(i*22+10, Math.min(harga,tutup)-14, 2, Math.abs(harga-tutup)+28);
    x.fillRect(i*22+5, Math.min(harga,tutup), 12, Math.abs(harga-tutup)||2);
    harga = tutup;
  }
}
gambar(); addEventListener("resize", gambar);
