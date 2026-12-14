let allData = [];
let currentList = [];
let i = 0;
const CHUNK = 50;

fetch('Data/toeic_vocabulary.json')
  .then(r => r.json())
  .then(d => {
    allData = Array.isArray(d) ? d : (d.vocabulary || Object.values(d)[0]);
    initCategories();
  });

function initCategories() {
  const catSel = document.getElementById('catSelect');
  const counts = {};
  allData.forEach(item => {
    const c = item.category || '未分類';
    counts[c] = (counts[c] || 0) + 1;
  });

  catSel.innerHTML = `<option value="ALL">全部主題 (${allData.length}字)</option>`;
  Object.keys(counts).sort((a, b) => counts[b] - counts[a]).forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = `${cat} (${counts[cat]}字)`;
    catSel.appendChild(opt);
  });

  onFilterChange();
}

function onFilterChange() {
  const selectedCat = document.getElementById('catSelect').value;
  const selectedStar = document.getElementById('starSelect').value;

  currentList = allData.filter(item => {
    const matchCat = selectedCat === 'ALL' || (item.category || '未分類') === selectedCat;
    const s = Number(item.star_rating || 0);
    let matchStar = true;
    if (selectedStar === '5') matchStar = (s >= 5);
    else if (selectedStar === '4') matchStar = (s === 4);
    else if (selectedStar === '3') matchStar = (s === 3);
    else if (selectedStar === '1-2') matchStar = (s <= 2);
    return matchCat && matchStar;
  });

  const grpSel = document.getElementById('groupSelect');
  grpSel.innerHTML = '';
  if (currentList.length === 0) {
    const opt = document.createElement('option');
    opt.value = 0;
    opt.textContent = '無符合單字';
    grpSel.appendChild(opt);
  } else {
    for (let start = 0; start < currentList.length; start += CHUNK) {
      const end = Math.min(start + CHUNK, currentList.length);
      const opt = document.createElement('option');
      opt.value = start;
      opt.textContent = `第 ${start + 1} ～ ${end} 字`;
      grpSel.appendChild(opt);
    }
  }

  i = 0;
  show();
}

function onGroupChange() {
  i = Number(document.getElementById('groupSelect').value);
  show();
}

function prev() {
  if (i > 0) {
    i--;
    show();
  }
}

function next() {
  if (i < currentList.length - 1) {
    i++;
    show();
  }
}

function show() {
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (currentList.length === 0) {
    document.getElementById('status').innerText = '篩選結果：0 字';
    document.getElementById('w').innerText = '此分類下無符合條件的單字';
    document.getElementById('meta').innerHTML = '';
    document.getElementById('m').innerText = '';
    document.getElementById('ex').innerHTML = '';
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    return;
  }

  const item = currentList[i];
  document.getElementById('groupSelect').value = Math.floor(i / CHUNK) * CHUNK;
  document.getElementById('status').innerText = `目前篩選進度：第 ${i + 1} / ${currentList.length} 字`;

  document.getElementById('w').innerText = item.english_word;
  const pos = (item.parts_of_speech || []).join(', ');
  const stars = item.star_rating ? '⭐'.repeat(item.star_rating) : '';
  const range = item.toeic_score_range ? ` (${item.toeic_score_range})` : '';
  document.getElementById('meta').innerHTML = `<span class="badge">${item.category || ''}</span><span>${pos} ${stars}${range}</span>`;
  document.getElementById('m').innerText = item.chinese_definition;

  const ex = (item.examples || [])[0];
  if (ex) {
    const safeEn = ex.english.replace(/"/g, "&quot;");
    const flagsHtml = `
      <span class="flag-group">
        <button class="flag-btn" data-en="${safeEn}" onclick="speakText(this.dataset.en, 'en-US')" title="美式例句">🇺🇸</button>
        <button class="flag-btn" data-en="${safeEn}" onclick="speakText(this.dataset.en, 'en-GB')" title="英式例句">🇬🇧</button>
      </span>
    `;
    document.getElementById('ex').innerHTML = `<div><b>${ex.english}</b></div><div class="ex-zh">${ex.chinese}${flagsHtml}</div>`;
  } else {
    document.getElementById('ex').innerHTML = '（無例句）';
  }

  prevBtn.disabled = (i === 0);
  nextBtn.disabled = (i === currentList.length - 1);
}

// 通用語音朗讀函式（美式優先女聲、英式優先男聲）
function speakText(text, accent = "en-US") {
  const cleanText = text.trim();
  if (!cleanText || cleanText === "載入中...") return;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = accent;
  utterance.rate = 0.9;

  const voices = window.speechSynthesis.getVoices();
  const accentVoices = voices.filter(
    (v) => v.lang === accent || v.lang.replace("_", "-") === accent
  );

  let matchedVoice = null;

  if (accent === "en-US") {
    // 美式優先尋找女聲（涵蓋 Google、Apple、Microsoft 常見美式女聲名稱）
    matchedVoice =
      accentVoices.find((v) =>
        /Female|Samantha|Ava|Allison|Susan|Jenny|Aria|Zira/i.test(v.name)
      ) ||
      accentVoices.find((v) => !/Male|Alex|Fred|Tom|David|Guy/i.test(v.name)) ||
      accentVoices[0];
  } else if (accent === "en-GB") {
    // 英式優先尋找男聲（涵蓋 Google、Apple、Microsoft 常見英式男聲名稱）
    matchedVoice =
      accentVoices.find((v) =>
        /Male|Daniel|Arthur|Oliver|George|Ryan/i.test(v.name)
      ) ||
      accentVoices[0];
  } else {
    matchedVoice = accentVoices[0];
  }

  if (matchedVoice) {
    utterance.voice = matchedVoice;
  }

  window.speechSynthesis.speak(utterance);
}


// 朗讀上方單字
function speakWord(accent) {
  const wordText = document.getElementById("w").textContent;
  speakText(wordText, accent);
}

// 預先載入瀏覽器語音包
window.speechSynthesis.onvoiceschanged = () => {
  window.speechSynthesis.getVoices();
};
