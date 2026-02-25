// ── Language Data ───────────────────────────────────────────────
const LANGUAGES = [
  "Abkhazian","Acholi","Afan (Oromo)","Afar","Afrikaans","Akan","Albanian",
  "Amharic","Arabic","Arabic (Egyptian)","Armenian","Assamese","Aymara",
  "Azerbaijani","Azerbaijani (Cyrillic)","Bafang","Bambara","Baoule","Bashkir",
  "Basque","Belarussian","Bemba","Bengali;Bangla","Bete","Bhojpuri","Bhutani",
  "Bihari","Bini","Bislama","Bosnian","Breton","British Sign Language",
  "Bulgarian","Burmese","Cambodian","Canadian French","Cantonese","Catalan",
  "Chechen","Chichewa (Malawi)","Chiga","Chinese","Chinese (Hong Kong)",
  "Chinese (Taiwan)","Chittagonian","Corsican","Creole","Croatian","Czech",
  "Danish","Dari","Dioula (Dyula)","Dutch","English","Esan (Ishan)",
  "Esperanto","Estonian","Ewe","Fante","Faroese","Fiji","Finnish","French",
  "French (African)","Frisian","Fula","Ga","Galician","Garhwali","Georgian",
  "German","Greek","Greenlandic","Guarani","Guere","Gujarati","Hausa",
  "Hebrew","Hindi","Hmong","Hokkien","Hungarian","Icelandic","Igbo",
  "Indonesian","Interlingua","Interlingue","International Sign","Inuktitut",
  "Inupiak","Irish","Irish Sign Language","Italian","Japanese","Javanese",
  "Kabardian","Kannada","Karen","Kashmiri","Kazakh","Khmer","Kibajuni",
  "Kigongo","Kikuyu","Kinyarwanda","Kirghiz","Korean","Kpele","Krio",
  "Kurdish","Kurdish (Arabic)","Kurdish_Kurmanji","Kurundi","Lango","Laothian",
  "Latin","Latvian","Lingala","Lithuanian","Luganda","Lusoga","Macedonian",
  "Mai","Malagasy","Malay","Malayalam","Maltese","Mandarin","Mandinka",
  "Manga Kanuri","Maninka-Western","Manipuri","Maori","Marathi",
  "Medumba (Bagangte)","Moldovan","Mongolian","Montenegrin","Munukutuba",
  "Nauru","Ndebele","Nepali","Ngama","Norwegian","Occitan","Oriya",
  "Ossetian","Pashto;Pushto","Persian (Farsi)","Pidgin English","Polish",
  "Portuguese","Portuguese (Brazil)","Punjabi","Quechua","Rhaeto-Romance",
  "Rohingya","Romani","Romanian","Russian","Samoan","Sangho","Sanskrit",
  "Scots Gaelic","Sepedi","Serbian","Serbo-Croat","Sesotho","Setswana",
  "Sgaw","Shan","Shanghainese","Shona","Sindhi","Singhalese","Siswati",
  "Slovak","Slovenian","Somali","Sorani","Soussou","Spanish",
  "Spanish (Latin American)","Sudanese Arabic","Sundanese","Swahili",
  "Swedish","Tagalog","Tajik","Tamil","Tatar","Telugu","Tetum","Thai",
  "Tibetan","Tigrinya","Tiv","Tonga","Tshiluba","Tsonga","Turkish",
  "Turkmen","Twi","Uigur","Ukrainian","Ulster Scots","Urdu","Uzbek",
  "Vietnamese","Volapuk","Welsh","Wolof","Xhosa","Yekhee (Etsako)",
  "Yiddish","Yoruba","Zaghawa","Zhuang","Zulu"
];

// ── Source Language Single-Select ──────────────────────────────
const srcWrap     = document.getElementById('sourceLangWrap');
const srcInput    = document.getElementById('sourceLangSearch');
const srcClear    = document.getElementById('sourceLangClear');
const srcDropdown = document.getElementById('sourceLangDropdown');
const srcHidden   = document.getElementById('sourceLang');
let selectedSource = '';
let srcFocusIdx    = -1;

function openSrcDropdown(query) {
  const q = query.trim().toLowerCase();
  const filtered = q ? LANGUAGES.filter(l => l.toLowerCase().includes(q)) : LANGUAGES;
  srcFocusIdx = -1;
  if (filtered.length === 0) {
    srcDropdown.innerHTML = `<div class="px-3.5 py-3 text-sm text-muted text-center">No match for "${query}"</div>`;
  } else {
    srcDropdown.innerHTML = filtered.slice(0, 80).map(lang => {
      const already = lang === selectedSource;
      if (already) {
        return `<div class="tag-dropdown-item already-selected px-3.5 py-2 text-sm text-muted pointer-events-none flex items-center gap-2"
                     role="option" data-lang="${lang}" aria-selected="true">${lang}<span class="ml-auto text-xs bg-[#dff4f5] text-[#00545b] px-1.5 py-0.5 rounded-full">added</span></div>`;
      }
      return `<div class="tag-dropdown-item px-3.5 py-2 text-sm cursor-pointer text-ink transition-colors duration-150 flex items-center gap-2 hover:bg-[#e0f5f5] hover:text-accent"
                   role="option" data-lang="${lang}">${lang}</div>`;
    }).join('');
    srcDropdown.querySelectorAll('.tag-dropdown-item:not(.already-selected)').forEach(item => {
      item.addEventListener('mousedown', e => { e.preventDefault(); selectSource(item.dataset.lang); });
    });
  }
  srcDropdown.classList.remove('hidden');
  srcInput.setAttribute('aria-expanded', 'true');
}

function closeSrcDropdown() {
  srcDropdown.classList.add('hidden');
  srcInput.setAttribute('aria-expanded', 'false');
  srcFocusIdx = -1;
  if (selectedSource) srcInput.value = selectedSource;
}

function selectSource(lang) {
  selectedSource   = lang;
  srcInput.value   = lang;
  srcHidden.value  = lang;
  srcInput.classList.add('font-medium');
  srcClear.style.display = '';
  closeSrcDropdown();
  clearFieldError('sourceLang');
}

function clearSource() {
  selectedSource   = '';
  srcInput.value   = '';
  srcHidden.value  = '';
  srcInput.classList.remove('font-medium');
  srcClear.style.display = 'none';
  srcInput.focus();
}

srcInput.addEventListener('input', () => {
  selectedSource = '';
  srcHidden.value = '';
  srcClear.style.display = 'none';
  srcInput.classList.remove('font-medium');
  openSrcDropdown(srcInput.value);
});
srcInput.addEventListener('focus', () => openSrcDropdown(srcInput.value));
srcInput.addEventListener('keydown', e => {
  const items = [...srcDropdown.querySelectorAll('.tag-dropdown-item:not(.already-selected)')];
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    srcFocusIdx = Math.min(srcFocusIdx + 1, items.length - 1);
    items.forEach((el, i) => el.classList.toggle('focused', i === srcFocusIdx));
    if (items[srcFocusIdx]) items[srcFocusIdx].scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    srcFocusIdx = Math.max(srcFocusIdx - 1, 0);
    items.forEach((el, i) => el.classList.toggle('focused', i === srcFocusIdx));
    if (items[srcFocusIdx]) items[srcFocusIdx].scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter') {
    e.preventDefault();
    if (srcFocusIdx >= 0 && items[srcFocusIdx]) selectSource(items[srcFocusIdx].dataset.lang);
  } else if (e.key === 'Escape') {
    closeSrcDropdown();
  }
});
srcClear.addEventListener('click', clearSource);
document.addEventListener('click', e => { if (!srcWrap.contains(e.target)) closeSrcDropdown(); });

// Set min date for delivery date to today
const deliveryInput = document.getElementById('deliveryDate');
deliveryInput.min = new Date().toISOString().split('T')[0];

// ── Tag Input (Target Languages) ───────────────────────────────
const tagWrap      = document.getElementById('tagInputWrap');
const tagSearch    = document.getElementById('tagSearch');
const tagDropdown  = document.getElementById('tagDropdown');
let selectedLangs  = [];
let dropFocusIdx   = -1;

function renderTags() {
  // Remove existing tags (keep the search input and dropdown)
  tagWrap.querySelectorAll('.tag').forEach(t => t.remove());
  selectedLangs.forEach(lang => {
    const tag = document.createElement('span');
    tag.className = 'tag inline-flex items-center gap-1 bg-[#dff4f5] border border-[#80c8cc] text-[#00545b] rounded-full py-1 pl-3 pr-2.5 text-xs font-medium whitespace-nowrap';
    tag.dataset.lang = lang;
    tag.innerHTML = `${lang}<button class="tag-remove bg-transparent border-0 cursor-pointer text-muted p-0 leading-none text-sm rounded-full w-4 h-4 flex items-center justify-center transition-colors duration-150 hover:text-error hover:bg-[rgba(192,57,43,0.1)]" type="button" aria-label="Remove ${lang}" title="Remove">×</button>`;
    tag.querySelector('.tag-remove').addEventListener('click', () => removeTag(lang));
    tagWrap.insertBefore(tag, tagSearch);
  });
  clearFieldError('targetLangs');
}

function addTag(lang) {
  if (!selectedLangs.includes(lang)) {
    selectedLangs.push(lang);
    renderTags();
  }
  tagSearch.value = '';
  closeDropdown();
  tagSearch.focus();
}

function removeTag(lang) {
  selectedLangs = selectedLangs.filter(l => l !== lang);
  renderTags();
}

function openDropdown(query) {
  const q = query.trim().toLowerCase();
  const filtered = LANGUAGES.filter(l => l.toLowerCase().includes(q));
  dropFocusIdx = -1;

  if (filtered.length === 0) {
    tagDropdown.innerHTML = `<div class="px-3.5 py-3 text-sm text-muted text-center">No languages match "${query}"</div>`;
  } else {
    tagDropdown.innerHTML = filtered.slice(0, 60).map(lang => {
      const already = selectedLangs.includes(lang);
      if (already) {
        return `<div class="tag-dropdown-item already-selected px-3.5 py-2 text-sm text-muted pointer-events-none flex items-center gap-2"
                     role="option" data-lang="${lang}" aria-selected="true">${lang}<span class="ml-auto text-xs bg-[#dff4f5] text-[#00545b] px-1.5 py-0.5 rounded-full">added</span></div>`;
      }
      return `<div class="tag-dropdown-item px-3.5 py-2 text-sm cursor-pointer text-ink transition-colors duration-150 flex items-center gap-2 hover:bg-[#e0f5f5] hover:text-accent"
                   role="option" data-lang="${lang}" aria-selected="false">${lang}</div>`;
    }).join('');
    tagDropdown.querySelectorAll('.tag-dropdown-item:not(.already-selected)').forEach(item => {
      item.addEventListener('mousedown', e => { e.preventDefault(); addTag(item.dataset.lang); });
    });
  }
  tagDropdown.classList.remove('hidden');
  tagSearch.setAttribute('aria-expanded', 'true');
}

function closeDropdown() {
  tagDropdown.classList.add('hidden');
  tagSearch.setAttribute('aria-expanded', 'false');
  dropFocusIdx = -1;
}

tagSearch.addEventListener('input', () => {
  const q = tagSearch.value;
  if (q.length > 0) openDropdown(q);
  else closeDropdown();
});

tagSearch.addEventListener('focus', () => {
  if (tagSearch.value.length > 0) openDropdown(tagSearch.value);
});

tagSearch.addEventListener('keydown', e => {
  const items = [...tagDropdown.querySelectorAll('.tag-dropdown-item:not(.already-selected)')];
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    dropFocusIdx = Math.min(dropFocusIdx + 1, items.length - 1);
    items.forEach((item, i) => item.classList.toggle('focused', i === dropFocusIdx));
    if (items[dropFocusIdx]) items[dropFocusIdx].scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    dropFocusIdx = Math.max(dropFocusIdx - 1, 0);
    items.forEach((item, i) => item.classList.toggle('focused', i === dropFocusIdx));
    if (items[dropFocusIdx]) items[dropFocusIdx].scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter') {
    e.preventDefault();
    if (dropFocusIdx >= 0 && items[dropFocusIdx]) {
      addTag(items[dropFocusIdx].dataset.lang);
    }
  } else if (e.key === 'Escape') {
    closeDropdown();
  } else if (e.key === 'Backspace' && tagSearch.value === '' && selectedLangs.length > 0) {
    removeTag(selectedLangs[selectedLangs.length - 1]);
  }
});

document.addEventListener('click', e => {
  if (!tagWrap.contains(e.target)) closeDropdown();
});

tagWrap.addEventListener('click', e => {
  if (e.target === tagWrap) tagSearch.focus();
});

// ── File Upload ─────────────────────────────────────────────────
const dropZone    = document.getElementById('dropZone');
const fileInput   = document.getElementById('fileInput');
const fileList    = document.getElementById('fileList');
const uploadError = document.getElementById('uploadError');
const uploadSummary     = document.getElementById('uploadSummary');
const uploadSummaryText = document.getElementById('uploadSummaryText');
const uploadSummaryTot  = document.getElementById('uploadSummaryTotal');
const uploadBarWrap     = document.getElementById('uploadBarWrap');
const uploadBar         = document.getElementById('uploadBar');
const MAX_FILES = 15;
const MAX_FILE_SIZE = 50 * 1024 * 1024;   // 50 MB
const MAX_TOTAL = 100 * 1024 * 1024;       // 100 MB
let uploadedFiles = [];  // array of { file: File, state: 'uploading'|'done' }

function formatBytes(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

function fileIcon(name) {
  const ext = name.split('.').pop().toLowerCase();
  const icons = { pdf:'📄', doc:'📝', docx:'📝', xls:'📊', xlsx:'📊',
                  ppt:'📋', pptx:'📋', txt:'📃', csv:'📊',
                  jpg:'🖼', jpeg:'🖼', png:'🖼', gif:'🖼', svg:'🖼',
                  zip:'🗜', rar:'🗜', '7z':'🗜' };
  return icons[ext] || '📁';
}

function showUploadError(msg) {
  uploadError.textContent = msg;
  uploadError.classList.remove('hidden');
  setTimeout(() => uploadError.classList.add('hidden'), 4000);
}

function updateUploadUI() {
  const count = uploadedFiles.length;
  const total = uploadedFiles.reduce((s, e) => s + e.file.size, 0);
  const pct   = Math.round((total / MAX_TOTAL) * 100);

  fileList.innerHTML = '';
  uploadedFiles.forEach((entry, idx) => {
    const { file, state } = entry;
    const uploading = state === 'uploading';
    const item = document.createElement('div');
    item.className = `flex items-center gap-3 bg-[#fafbfc] border border-rim rounded-md px-3 py-2 animate-file-in${uploading ? ' opacity-[.85]' : ''}`;
    item.innerHTML = `
      <span class="text-[1.2rem] shrink-0 opacity-70">${fileIcon(file.name)}</span>
      <div class="flex-1 min-w-0">
        <div class="text-sm font-medium whitespace-nowrap overflow-hidden text-ellipsis text-ink" title="${file.name}">${file.name}</div>
        <div class="text-xs ${uploading ? 'text-accent' : 'text-muted'}">${uploading ? 'Uploading…' : formatBytes(file.size)}</div>
        ${uploading ? '<div class="h-[3px] bg-rim rounded-sm mt-1.5 overflow-hidden"><div class="h-full bg-accent rounded-sm animate-file-progress"></div></div>' : ''}
      </div>
      ${uploading
        ? ''
        : `<span class="text-[#1e7e34] shrink-0 text-sm animate-fade-in" title="Uploaded">✓</span>
           <button class="bg-transparent border-0 cursor-pointer text-muted p-1 rounded text-sm leading-none transition-colors duration-150 shrink-0 hover:text-error hover:bg-[rgba(192,57,43,0.1)]" type="button" title="Remove file">✕</button>`
      }`;
    if (!uploading) {
      item.querySelector('button').addEventListener('click', () => removeFile(idx));
    }
    fileList.appendChild(item);
  });

  if (count > 0) {
    uploadSummary.classList.remove('hidden');
    uploadBarWrap.classList.remove('hidden');
    uploadSummaryText.textContent = `${count} file${count !== 1 ? 's' : ''} selected`;
    uploadSummaryTot.textContent  = `${formatBytes(total)} / 100 MB`;
    uploadBar.style.width = Math.min(pct, 100) + '%';
    uploadBar.className = 'h-full rounded-sm transition-[width] duration-300 ' + (pct > 90 ? 'bg-error' : pct > 70 ? 'bg-[#e67e22]' : 'bg-accent');
  } else {
    uploadSummary.classList.add('hidden');
    uploadBarWrap.classList.add('hidden');
  }

  if (count >= MAX_FILES) {
    dropZone.classList.add('at-limit', 'opacity-60', 'cursor-not-allowed');
    dropZone.classList.remove('cursor-pointer');
    fileInput.classList.add('pointer-events-none');
    dropZone.querySelector('p strong').textContent = 'Maximum 15 files reached';
  } else {
    dropZone.classList.remove('at-limit', 'opacity-60', 'cursor-not-allowed');
    dropZone.classList.add('cursor-pointer');
    fileInput.classList.remove('pointer-events-none');
    dropZone.querySelector('p strong').textContent = 'Drag & drop files here';
  }
  fileInput.value = '';
}

function addFiles(newFiles) {
  const errors  = [];
  const added   = [];
  for (const file of newFiles) {
    if (uploadedFiles.length + added.length >= MAX_FILES) {
      errors.push(`Limit of ${MAX_FILES} files reached. "${file.name}" was not added.`);
      continue;
    }
    if (file.size > MAX_FILE_SIZE) {
      errors.push(`"${file.name}" exceeds the 50 MB per-file limit and was not added.`);
      continue;
    }
    const currentTotal = [...uploadedFiles, ...added].reduce((s, e) => s + e.file.size, 0);
    if (currentTotal + file.size > MAX_TOTAL) {
      errors.push(`Adding "${file.name}" would exceed the 100 MB total limit.`);
      continue;
    }
    if (uploadedFiles.some(e => e.file.name === file.name && e.file.size === file.size)) continue;
    const entry = { file, state: 'uploading' };
    added.push(entry);
    uploadedFiles.push(entry);
  }
  if (errors.length > 0) showUploadError(errors[0]);
  updateUploadUI();
  // Fake-process each new file with a staggered delay
  added.forEach((entry, i) => {
    setTimeout(() => {
      entry.state = 'done';
      updateUploadUI();
    }, 1100 + i * 400);
  });
}

function removeFile(idx) {
  uploadedFiles.splice(idx, 1);
  updateUploadUI();
}

fileInput.addEventListener('change', e => addFiles([...e.target.files]));

dropZone.addEventListener('dragover', e => {
  e.preventDefault();
  dropZone.classList.add('drag-over', 'border-accent', 'bg-[#e0f5f5]');
  dropZone.classList.remove('border-rim');
});
dropZone.addEventListener('dragleave', () => {
  dropZone.classList.remove('drag-over', 'border-accent', 'bg-[#e0f5f5]');
  dropZone.classList.add('border-rim');
});
dropZone.addEventListener('drop', e => {
  e.preventDefault();
  dropZone.classList.remove('drag-over', 'border-accent', 'bg-[#e0f5f5]');
  dropZone.classList.add('border-rim');
  if (!dropZone.classList.contains('at-limit')) {
    addFiles([...e.dataTransfer.files]);
  }
});
dropZone.addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && !dropZone.classList.contains('at-limit')) {
    e.preventDefault(); fileInput.click();
  }
});

// ── Validation ──────────────────────────────────────────────────
function setFieldError(fieldId, show) {
  const el = document.getElementById('field-' + fieldId);
  if (!el) return;
  el.classList.toggle('has-error', show);
}
function clearFieldError(fieldId) { setFieldError(fieldId, false); }

function validateForm() {
  let valid = true;

  // Source language
  if (!srcHidden.value) {
    setFieldError('sourceLang', true); valid = false;
  } else clearFieldError('sourceLang');

  // Delivery date
  if (!deliveryInput.value) {
    setFieldError('deliveryDate', true); valid = false;
  } else clearFieldError('deliveryDate');

  // Target languages
  if (selectedLangs.length === 0) {
    setFieldError('targetLangs', true); valid = false;
  } else clearFieldError('targetLangs');

  // Name
  const name = document.getElementById('contactName');
  if (!name.value.trim()) {
    setFieldError('name', true); valid = false;
  } else clearFieldError('name');

  // Address
  const addr = document.getElementById('address');
  if (!addr.value.trim()) {
    setFieldError('address', true); valid = false;
  } else clearFieldError('address');

  // Email
  const email = document.getElementById('email');
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  if (!emailOk) {
    setFieldError('email', true); valid = false;
  } else clearFieldError('email');

  return valid;
}

// Clear errors on input
deliveryInput.addEventListener('change',  () => clearFieldError('deliveryDate'));
document.getElementById('contactName').addEventListener('input', () => clearFieldError('name'));
document.getElementById('address').addEventListener('input',     () => clearFieldError('address'));
document.getElementById('email').addEventListener('input',       () => clearFieldError('email'));

// ── Form Submit ─────────────────────────────────────────────────
document.getElementById('quoteForm').addEventListener('submit', e => {
  e.preventDefault();
  if (!validateForm()) {
    // Scroll to first error
    const firstErr = document.querySelector('.has-error');
    if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  // In a real implementation, build FormData and POST to server here.
  document.getElementById('quoteForm').style.display = 'none';
  document.getElementById('successScreen').classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── Reset ───────────────────────────────────────────────────────
function resetForm() {
  document.getElementById('quoteForm').reset();
  clearSource();
  selectedLangs = [];
  renderTags();
  uploadedFiles = [];
  updateUploadUI();

  document.querySelectorAll('.has-error').forEach(el => el.classList.remove('has-error'));
  closeDropdown();
}
document.getElementById('resetBtn').addEventListener('click', resetForm);

document.getElementById('newRequestBtn').addEventListener('click', () => {
  document.getElementById('successScreen').classList.add('hidden');
  document.getElementById('quoteForm').style.display = '';
  resetForm();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
