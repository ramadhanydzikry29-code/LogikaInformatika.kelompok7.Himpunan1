function calculateAll(A, O, I, N) {
  if (I > A) I = A;
  if (I > O) I = O;
  if (A < 0) A = 0;
  if (O < 0) O = 0;
  if (I < 0) I = 0;
  if (N < A + O - I) N = A + O - I;
  let hanyaA = A - I;
  let hanyaO = O - I;
  let gabungan = hanyaA + hanyaO + I;
  let komplemen = N - gabungan;
  let bedaSetangkup = hanyaA + hanyaO;
  return {A,O,I,N,hanyaA,hanyaO,gabungan,komplemen,bedaSetangkup};
}

function percentage(val, total) {
  return total>0 ? ((val/total)*100).toFixed(1) : '0.0';
}

function showSummary(d) {
  document.getElementById('hasilSummary').innerHTML = `
    <b>Rekap Data Operasi:</b><br>
    <span class="label-warna l-irisan">Irisan (A∩O):</span> ${d.I} orang (${percentage(d.I,d.N)}%)<br>
    <span class="label-warna l-akad">Akademik Murni (A-O):</span> ${d.hanyaA} orang (${percentage(d.hanyaA,d.N)}%)<br>
    <span class="label-warna l-org">Organisasi Murni (O-A):</span> ${d.hanyaO} orang (${percentage(d.hanyaO,d.N)}%)<br>
    <span class="label-warna l-setangkup">Beda Setangkup:</span> ${d.bedaSetangkup} orang (${percentage(d.bedaSetangkup,d.N)}%)<br>
    <span class="label-warna l-gabung">Gabungan (A∪O):</span> ${d.gabungan} orang (${percentage(d.gabungan,d.N)}%)<br>
    <span class="label-warna l-abu">Komplemen:</span> ${d.komplemen} orang (${percentage(d.komplemen,d.N)}%)<br>
  `;
}

function createVennSVG(type, d) {
  let onlyA = d.hanyaA, onlyO = d.hanyaO, I = d.I, N = d.N, K = d.komplemen;
  let svg, desc, persA = percentage(onlyA,N), persO = percentage(onlyO,N);
  switch(type){
    case 'irisan':
      svg = `
      <svg class="venn-svg" viewBox="0 0 320 198">
        <ellipse cx="110" cy="99" rx="64" ry="64" fill="#1fab89bb"/>
        <ellipse cx="210" cy="99" rx="64" ry="64" fill="#dc143cbb"/>
        <ellipse cx="160" cy="99" rx="64" ry="64" fill="#fdc50170"/>
        <text x="60" y="110" font-size="18" fill="#1fab89" font-weight="bold">${onlyA}</text>
        <text x="220" y="110" font-size="18" fill="#dc143c" font-weight="bold">${onlyO}</text>
        <text x="150" y="95" font-size="22" fill="#fdc501" font-weight="bold">${I}</text>
        <text x="45" y="135" font-size="13" fill="#1fab89">A murni</text>
        <text x="215" y="135" font-size="13" fill="#dc143c">O murni</text>
        <text x="158" y="130" font-size="13" fill="#fdc501">Irisan</text>
      </svg>`;
      desc = `
      <div class="venn-label-main">IRISAN (A ∩ O)</div>
      <div class="venn-desc-area">
        <span class="label-warna l-irisan">Kuning = Irisan (<b>${I}</b> orang, ${percentage(I,N)}%)</span><br>
        Anggota aktif di Akademik <i>dan</i> Organisasi.<br>
        <span class="label-warna l-akad">Hijau = Akademik murni (<b>${onlyA}</b> orang, ${persA}%)</span><br>
        <span class="label-warna l-org">Merah = Organisasi murni (<b>${onlyO}</b> orang, ${persO}%)</span>
      </div>
      `;
      break;
    case 'a-minus-o':
      svg = `
      <svg class="venn-svg" viewBox="0 0 320 198">
        <ellipse cx="110" cy="99" rx="64" ry="64" fill="#1fab89ee"/>
        <ellipse cx="210" cy="99" rx="64" ry="64" fill="#dededeAA"/>
        <text x="60" y="110" font-size="25" fill="#1fab89" font-weight="bold">${onlyA}</text>
        <text x="150" y="95" font-size="18" fill="#dedede" font-weight="bold">${I}</text>
        <text x="45" y="135" font-size="13" fill="#1fab89">A murni (A-O)</text>
        <text x="215" y="135" font-size="13" fill="#dedede">O dan Irisan</text>
      </svg>`;
      desc = `
      <div class="venn-label-main">SELISIH Akademik Murni (A - O)</div>
      <div class="venn-desc-area">
        <span class="label-warna l-akad">Hijau = Akademik murni (<b>${onlyA}</b> orang, ${persA}%)</span><br>
        Anggota yang <b>hanya aktif di Akademik</b> dan <b>bukan anggota Organisasi</b>.<br>
        Bagian himpunan O dan irisan diberi warna abu-abu/transparan.
      </div>`;
      break;
    case 'o-minus-a':
      svg = `
      <svg class="venn-svg" viewBox="0 0 320 198">
        <ellipse cx="210" cy="99" rx="64" ry="64" fill="#dc143cee"/>
        <ellipse cx="110" cy="99" rx="64" ry="64" fill="#dededeAA"/>
        <text x="220" y="110" font-size="25" fill="#dc143c" font-weight="bold">${onlyO}</text>
        <text x="150" y="95" font-size="18" fill="#dedede" font-weight="bold">${I}</text>
        <text x="215" y="135" font-size="13" fill="#dc143c">O murni (O-A)</text>
        <text x="45" y="135" font-size="13" fill="#dedede">A dan Irisan</text>
      </svg>`;
      desc = `
      <div class="venn-label-main">SELISIH Organisasi Murni (O - A)</div>
      <div class="venn-desc-area">
        <span class="label-warna l-org">Merah = Organisasi murni (<b>${onlyO}</b> orang, ${persO}%)</span><br>
        Anggota yang <b>hanya aktif di Organisasi</b> dan <b>bukan anggota Akademik</b>.<br>
        Bagian himpunan A dan irisan diberi warna abu-abu/transparan.
      </div>`;
      break;
    case 'beda':
      svg = `
      <svg class="venn-svg" viewBox="0 0 320 198">
        <ellipse cx="110" cy="99" rx="64" ry="64" fill="#20917fbb"/>
        <ellipse cx="210" cy="99" rx="64" ry="64" fill="#20917fbb"/>
        <text x="60" y="110" font-size="21" fill="#20917f" font-weight="bold">${onlyA}</text>
        <text x="220" y="110" font-size="21" fill="#20917f" font-weight="bold">${onlyO}</text>
        <text x="145" y="50" font-size="17" fill="#20917f">Total: ${onlyA+onlyO}</text>
      </svg>`;
      desc = `
      <div class="venn-label-main">BEDA SETANGKUP</div>
      <div class="venn-desc-area">
        <span class="label-warna l-setangkup">Biru Tua = <b>${onlyA+onlyO} orang</b> (${percentage(onlyA+onlyO,N)}%)</span><br>
        Yaitu jumlah <b>Akademik Murni</b> (${onlyA}, ${persA}%) dan <b>Organisasi Murni</b> (${onlyO}, ${persO}%).
      </div>`;
      break;
    case 'gabungan':
      svg = `
      <svg class="venn-svg" viewBox="0 0 320 198">
        <ellipse cx="110" cy="99" rx="64" ry="64" fill="#8651d47f"/>
        <ellipse cx="210" cy="99" rx="64" ry="64" fill="#8651d47f"/>
        <ellipse cx="160" cy="99" rx="64" ry="64" fill="#8651d4db"/>
        <text x="145" y="103" font-size="29" fill="#8651d4" font-weight="bold">${d.gabungan}</text>
        <text x="140" y="130" font-size="13" fill="#8651d4">Gabungan A∪O</text>
      </svg>`;
      desc = `
      <div class="venn-label-main">GABUNGAN (A ∪ O)</div>
      <div class="venn-desc-area">
        <span class="label-warna l-gabung">Ungu = Gabungan (<b>${d.gabungan} orang</b>, ${percentage(d.gabungan,N)}%)</span><br>
        Semua anggota yang aktif di <b>Akademik atau Organisasi</b>.
      </div>`;
      break;
    case 'komplemen':
      svg = `
      <svg class="venn-svg" viewBox="0 0 320 198">
        <rect x="0" y="0" width="320" height="198" fill="#dedede"/>
        <ellipse cx="110" cy="99" rx="64" ry="64" fill="#ffffff99" stroke="#1fab89" stroke-width="3"/>
        <ellipse cx="210" cy="99" rx="64" ry="64" fill="#ffffff99" stroke="#dc143c" stroke-width="3"/>
        <text x="39" y="67" font-size="22" fill="#575757" font-weight="bold">${K}</text>
        <text x="30" y="97" font-size="13" fill="#575757">Komplemen</text>
        <text x="223" y="110" font-size="12" fill="#1fab89">A</text>
        <text x="68" y="110" font-size="12" fill="#dc143c">O</text>
      </svg>`;
      desc = `
      <div class="venn-label-main">KOMPLEMEN</div>
      <div class="venn-desc-area">
        <span class="label-warna l-abu">Abu-abu (luar lingkaran): <b>${K} orang</b> (${percentage(K,N)}%)</span><br>
        <i>Tidak terlibat aktif di Akademik maupun Organisasi.</i>
      </div>`;
      break;
    default: svg=""; desc="";
  }
  return svg + desc;
}

// Tab switching
function setTabActive(tab){
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  document.querySelectorAll('.diagram-area').forEach(d => d.classList.remove('active'));
  document.querySelector(`.tab-btn[data-op="${tab}"]`).classList.add('active');
  document.getElementById(`tab-${tab}`).classList.add('active');
}

// Render all diagram areas
function renderAllDiagrams(data){
  document.getElementById('tab-irisan').innerHTML = createVennSVG('irisan',data);
  document.getElementById('tab-a-minus-o').innerHTML = createVennSVG('a-minus-o',data);
  document.getElementById('tab-o-minus-a').innerHTML = createVennSVG('o-minus-a',data);
  document.getElementById('tab-beda').innerHTML = createVennSVG('beda',data);
  document.getElementById('tab-gabungan').innerHTML = createVennSVG('gabungan',data);
  document.getElementById('tab-komplemen').innerHTML = createVennSVG('komplemen',data);
}

// Interaksi form
document.getElementById('inputForm').addEventListener('submit', function(e){
  e.preventDefault();
  let a = parseInt(document.getElementById('aInput').value)||0;
  let o = parseInt(document.getElementById('oInput').value)||0;
  let i = parseInt(document.getElementById('irisanInput').value)||0;
  let n = parseInt(document.getElementById('nInput').value)||0;
  let hasil = calculateAll(a,o,i,n);
  showSummary(hasil);
  renderAllDiagrams(hasil);
});

// Tab click events
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', function(){
    let op = btn.dataset.op;
    setTabActive(op);
  });
});

// Init default
window.addEventListener('DOMContentLoaded',function(){
  let a = parseInt(document.getElementById('aInput').value)||0;
  let o = parseInt(document.getElementById('oInput').value)||0;
  let i = parseInt(document.getElementById('irisanInput').value)||0;
  let n = parseInt(document.getElementById('nInput').value)||0;
  let hasil = calculateAll(a,o,i,n);
  showSummary(hasil);
  renderAllDiagrams(hasil);
  setTabActive('irisan');
});