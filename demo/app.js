const STORAGE_KEY = 'goalday-demo-v1';
const DAY_LABELS = ['一', '二', '三', '四', '五', '六', '日'];
const TRAINING_TARGETS_DEFAULT = { strength: 0, zone2: 0 };
const PRACTICES = [
  { title: '先停一拍', situation: '虛構情境：你收到一則語氣簡短的訊息，立刻覺得被否定。', practice: '先把手機放下，慢慢吐氣，辨認身體的感覺，再決定要不要回覆。', script: '「我現在有點緊繃，想先整理一下，再回應。」' },
  { title: '改變計畫', situation: '虛構情境：朋友臨時改了碰面時間。', practice: '注意失望或焦躁是否出現；找出你在乎的是準時、陪伴，還是可預期性。', script: '「我原本期待按原定時間見面，可以一起確認新的安排嗎？」' },
  { title: '工作卡住', situation: '虛構情境：一項小任務比預期花得更久。', practice: '把「我怎麼這麼慢」改成描述事實，然後選一個下一步。', script: '「這一步還沒完成，我先把它拆成較小的部分。」' },
  { title: '需要休息', situation: '虛構情境：大家都在忙，你想休息卻覺得不好意思。', practice: '留意疲累，問自己休息能支持什麼需要。', script: '「我想休息一會兒，稍後再一起處理。」' },
  { title: '聽見不同意見', situation: '虛構情境：討論時，有人提出與你相反的看法。', practice: '先用自己的話說出對方的重點，再說你的觀察。', script: '「我聽到你重視的是……我想補充我看到的部分。」' },
  { title: '忘了小事', situation: '虛構情境：室友忘記收好共用物品。', practice: '先描述看得到的情況，不替對方推測動機，再提出清楚請求。', script: '「桌上還有共用物品，可以在今天晚些時候收回原位嗎？」' },
  { title: '比較自己', situation: '虛構情境：看到別人的成果，開始覺得自己落後。', practice: '辨認比較背後的願望，寫下一個屬於自己的小步驟。', script: '「我也在乎進步；今天先完成一件對我有意義的事。」' },
  { title: '接受幫助', situation: '虛構情境：同事主動提出幫忙，你一開始想拒絕。', practice: '檢查自己是需要獨立完成，還是其實想減輕負擔。', script: '「謝謝你，我想請你幫我看一下其中一個部分。」' },
  { title: '一天結束', situation: '虛構情境：一天結束時，你只記得還沒完成的事。', practice: '寫下一個今天曾經做出的選擇，讓注意力也看見已經發生的部分。', script: '「今天我至少照顧了……這對我很重要。」' }
];
const NVC_CARDS = [
  { title: '四要素公式：表達與同理', text: '表達：觀察 → 感受 → 需要 → 請求。同理：聽見對方的觀察、感受、需要與請求，不急著反駁或給建議。', sample: '表達：「當我看到……我感到……因為我需要……你願意……嗎？」同理：「你是因為在乎……，所以感到……嗎？」' },
  { title: '四種區分', text: '區分觀察與評價、感受與想法、需要與策略、請求與要求。', sample: '先問：這句話描述事實，還是加上了判斷？' },
  { title: '豺狼語改寫', text: '把責備與標籤翻成自己的觀察、感受和未被滿足的需要。', sample: '「你總是很自私」→「這週有兩次安排改變；我有些失落，因為我重視可預期性。」' },
  { title: '聆聽阻礙', text: '留意比較、診斷、辯護、說教、急著解決或轉移焦點。', sample: '先停下建議，問一句：「你希望我先聽，還是一起想辦法？」' },
  { title: '面對憤怒的四步', text: '停下來 → 留意指責性想法 → 找到感受與需要 → 用清楚的請求表達。', sample: '把注意力從「誰錯了」帶回「我現在在乎什麼」。' },
  { title: '從必須到選擇', text: '把「我必須」改成「我選擇……，因為我重視……」，看見行動背後的需要。', sample: '「我必須做完」→「我選擇先完成，因為我重視可靠與安心。」' },
  { title: '感謝的三部分', text: '說明對方做了什麼、它滿足了什麼需要，以及你因此有何感受。', sample: '「你剛才留了時間聽我說；我感到放鬆，因為我需要連結。」' }
];
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
let toastTimer;
let state = loadState();

function blankState() {
  return { goals: [], checkins: [], briefings: {}, training: [], workouts: [], plan: [], nutrition: [], supplements: [], exercises: [], equipmentInventory: [], trainingTargets: { ...TRAINING_TARGETS_DEFAULT }, medical: { checkups: [], timeline: [], findings: [], summary: { history: '', comparison: '', questions: '', notes: '' } },  };
}
function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return blankState();
    const parsed = JSON.parse(saved);
    const empty = blankState();
    delete parsed.demoLoaded;
    return { ...empty, ...parsed, medical: { ...empty.medical, ...(parsed.medical || {}), summary: { ...empty.medical.summary, ...(parsed.medical?.summary || {}) } }, trainingTargets: { ...empty.trainingTargets, ...(parsed.trainingTargets || {}) } };
  } catch (error) {
    return blankState();
  }
}
function persist() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch (error) { showToast('瀏覽器無法儲存，請檢查本機儲存空間設定。'); }
}
function id() { return globalThis.crypto?.randomUUID?.() || `id-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`; }
function todayKey() { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Hong_Kong', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
function addDays(key, amount) { const d = new Date(`${key}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + amount); return d.toISOString().slice(0, 10); }
function startOfWeek(key) { const d = new Date(`${key}T12:00:00Z`); const weekday = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - weekday); return d.toISOString().slice(0, 10); }
function dateFormat(key, options = { month: 'short', day: 'numeric' }) {
  if (!key) return '日期未設定';
  const [y, m, d] = key.split('-').map(Number);
  return new Intl.DateTimeFormat('zh-TW', { ...options, timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, d, 12)));
}
function localNowLabel() { return new Intl.DateTimeFormat('zh-TW', { timeZone: 'Asia/Hong_Kong', dateStyle: 'full' }).format(new Date()); }
function escapeHtml(value = '') { return String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); }
function weekDates(key = todayKey()) { const first = startOfWeek(key); return DAY_LABELS.map((_, i) => addDays(first, i)); }
function activeGoals() { return state.goals.filter(goal => goal.status === 'active'); }
function checkinFor(goalId, date) { return state.checkins.find(row => row.goal_id === goalId && row.date === date); }
function goalProgress(goal, selectedDate = todayKey()) {
  const target = Number(goal.target);
  if (!Number.isFinite(target) || target <= 0) return { available: false, label: '未設定目標', actual: null, percent: 0 };
  let actual;
  if (goal.kind === 'daily') {
    const row = checkinFor(goal.id, selectedDate);
    actual = row ? Number(row.value) : null;
  } else {
    const from = startOfWeek(selectedDate);
    const rows = state.checkins.filter(row => row.goal_id === goal.id && row.date >= from && row.date <= selectedDate);
    if (rows.length === 0) return { available: true, logged: false, actual: null, percent: 0, label: '尚未記錄' };
    if (goal.kind === 'count') actual = rows.reduce((sum, row) => sum + Number(row.value), 0);
    else actual = new Set(rows.filter(row => Number(row.value) > 0).map(row => row.date)).size;
  }
  if (actual === null) return { available: true, logged: false, actual: null, percent: 0, label: '尚未記錄' };
  const raw = actual / target * 100;
  return { available: true, logged: true, actual, raw, percent: Math.max(0, Math.min(100, raw)), label: `${Math.round(raw)}%` };
}
function kindDescription(goal) {
  if (goal.kind === 'daily') return '每日';
  if (goal.kind === 'count') return '本週累計';
  return '每週習慣';
}
function goalTargetDescription(goal) {
  const amount = Number(goal.target);
  if (!Number.isFinite(amount) || amount <= 0) return '目標未設定';
  const unit = goal.unit || (goal.kind === 'habit' ? '天／週' : '');
  if (goal.kind === 'daily') return `目標 ${amount} ${unit}`.trim();
  if (goal.kind === 'count') return `每週 ${amount} ${unit}`.trim();
  return `每週 ${amount} 天`;
}
function showToast(message) {
  const toast = $('#toast'); toast.textContent = message; toast.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}
function renderAll() {
  $('#today-date').textContent = localNowLabel();
  if ($('#dashboard-date')) $('#dashboard-date').textContent = dateFormat(todayKey(), { month: 'long', day: 'numeric' });
  $('#yesterday-label').textContent = dateFormat(addDays(todayKey(), -1), { month: 'long', day: 'numeric' });
  $('#today-nav-count').textContent = String(activeGoals().length);
  renderBriefing(); renderDashboard(); renderRecap(); renderQuickLog(); renderGoals(); renderRecent(); renderTraining(); renderEquipmentInventory(); renderExercises(); renderMedical(); renderPractices(); renderDiet();
}
function renderBriefing() {
  const briefing = state.briefings[todayKey()];
  const container = $('#briefing-content');
  if (!briefing) {
    container.innerHTML = `<div class="briefing-empty"><span class="briefing-sun">☼</span><div><strong>簡報尚未新增</strong><p>可記下今日想做的事，或先保持空白。這裡不會自行填入健康建議。</p></div></div>`;
    return;
  }
  const lines = (briefing.recommendation || '').split('\n').map(s => s.trim()).filter(Boolean);
  const recovery = briefing.recovery_note?.trim();
  const weatherParts = [briefing.weather_condition, briefing.weather_note].filter(Boolean).map(escapeHtml);
  if (briefing.weather_low != null || briefing.weather_high != null) weatherParts.push(`${briefing.weather_low ?? '—'}–${briefing.weather_high ?? '—'}°C`);
  if (briefing.rain_chance != null) weatherParts.push(`降雨機率 ${escapeHtml(briefing.rain_chance)}%`);
  const weather = weatherParts.join(' · ');
  const indoor = briefing.weather_suitable === false && briefing.indoor_alternative?.trim();
  const suitability = briefing.weather_suitable === true ? '<span class="weather-chip suitable">適合戶外</span>' : briefing.weather_suitable === false ? '<span class="weather-chip unsuitable">不適合戶外</span>' : '';
  const tiles = [['睡眠在床', briefing.sleep_in_bed_hours == null ? '' : `${briefing.sleep_in_bed_hours} 小時`], ['睡眠時間', briefing.sleep_asleep_minutes == null ? '' : `${briefing.sleep_asleep_minutes} 分鐘`], ['睡眠品質', briefing.sleep_quality], ['靜息心率', briefing.resting_hr == null ? '' : `${briefing.resting_hr}`], ['HRV', briefing.hrv == null ? '' : `${briefing.hrv}`]].filter(([, val]) => val !== '' && val != null);
  container.innerHTML = `<div class="briefing-lines"><ul>${lines.length ? lines.map(line => `<li>${escapeHtml(line)}</li>`).join('') : '<li>尚未填寫建議內容。</li>'}</ul><div class="briefing-note"><strong>恢復與身體感受</strong>${escapeHtml(recovery || '尚未填寫恢復備註。')}${briefing.hrv_trend ? `<div class="weather-line">HRV 趨勢：${escapeHtml(briefing.hrv_trend)}</div>` : ''}</div></div>${tiles.length ? `<div class="recovery-tiles">${tiles.map(([label, val]) => `<span class="recovery-tile">${label}<b>${escapeHtml(val)}</b></span>`).join('')}</div>` : ''}${weather ? `<div class="weather-line">天氣：${escapeHtml(weather)}${briefing.weather_suitable === true ? ' · 適合戶外' : briefing.weather_suitable === false ? ' · 不適合戶外' : ''}${indoor ? ` · 室內替代：${escapeHtml(indoor)}` : ''}</div>` : ''}`;
}
function renderDashboard() {
  const goals = activeGoals();
  const logs = state.checkins.filter(row => row.date === todayKey());
  const recordedProgress = goals.map(goal => goalProgress(goal)).filter(progress => progress.available && progress.logged).map(progress => progress.percent);
  const percent = recordedProgress.length ? Math.round(recordedProgress.reduce((sum, value) => sum + value, 0) / recordedProgress.length) : null;
  const cards = [
    ['進行中的目標', goals.length, goals.length ? '依你設定的狀態顯示' : '尚未建立目標', '◎'],
    ['今天的簽到', logs.length, logs.length ? '包含數值為 0 的記錄' : '尚未記錄任何數值', '↗'],
    ['目標平均進度', percent == null ? '—' : `${percent}%`, goals.length ? '未記錄的目標不當作零' : '尚無目標', '◒'],
    ['今日訓練', state.training.filter(row => row.date === todayKey()).length, '僅計算已記錄的訓練', '↗']
  ];
  const targets=['diet','diet','diet','training']; $('#dashboard-content').innerHTML = cards.map(([label,val,foot,icon],i)=>`<button type="button" class="dash-card summary-tile" data-jump="${targets[i]}"><span class="dash-card-top"><span>${label}</span><span class="dash-icon">${icon}</span></span><span class="dash-value">${val}</span><span class="dash-foot">${foot}</span></button>`).join('');
  const n=state.training.filter(row=>row.date===todayKey()).length; $('#today-training-line').textContent=`今日訓練：${n ? `已記錄 ${n} 堂` : '尚未記錄訓練'}`; $('#today-outlook').textContent=activeGoals().length?`目前有 ${activeGoals().length} 個進行中的目標。`:'尚未建立目標，可從目標清單開始。'; $('#today-yesterday').textContent=state.checkins.some(r=>r.date===addDays(todayKey(),-1))?'昨天有簽到記錄。':'昨天沒有簽到記錄。';
}
function renderRecap() {
  const key = addDays(todayKey(), -1);
  const logs = state.checkins.filter(row => row.date === key);
  const text = logs.length ? `昨天有 ${logs.length} 筆簽到。` : '昨天沒有簽到記錄；這不代表數值為零。';
  const values = logs.length ? logs.map(row => { const goal = state.goals.find(item => item.id === row.goal_id); return `${goal ? escapeHtml(goal.title) : '已刪除目標'}：${escapeHtml(row.value)}${goal?.unit ? ` ${escapeHtml(goal.unit)}` : ''}`; }).join(' · ') : '可以從今天重新開始，不需要補記。';
  $('#recap-content').innerHTML = `<span class="recap-mark">↶</span><div><strong>${text}</strong><p>${values}</p></div>`;
}
function renderQuickLog() {
  const select = $('#checkin-goal');
  const previous = select.value;
  const goals = activeGoals();
  select.innerHTML = goals.length ? `<option value="">選擇一個目標</option>${goals.map(goal => `<option value="${escapeHtml(goal.id)}">${escapeHtml(goal.title)}</option>`).join('')}` : '<option value="">先建立一個目標</option>';
  if (goals.some(goal => goal.id === previous)) select.value = previous;
  $('#checkin-submit').disabled = !goals.length;
  const selected = goals.find(goal => goal.id === select.value);
  $('#checkin-unit').textContent = selected?.unit || '數值';
}
function renderGoals() {
  const container = $('#goals-content');
  if (!state.goals.length) {
    container.innerHTML = `<div class="empty-state"><strong>從一個小目標開始</strong>新增你想追蹤的事情，目標值由你自行決定。<br><button class="button button-outline button-small" data-action="create-goal">＋ 建立第一個目標</button></div>`;
    return;
  }
  container.innerHTML = state.goals.map(goal => {
    const progress = goalProgress(goal);
    const statusText = { active: '進行中', paused: '已暫停', done: '已完成' }[goal.status];
    const actual = progress.logged ? `${progress.actual}${goal.unit ? ` ${escapeHtml(goal.unit)}` : ''}` : '尚未記錄';
    const amountLabel = goal.kind === 'daily' ? '今日' : '本週';
    return `<article class="goal-card"><div><div class="goal-title-row"><span class="goal-title">${escapeHtml(goal.title)}</span><span class="goal-category">${escapeHtml(goal.category)}</span></div><div class="goal-kind">${kindDescription(goal)} · ${statusText}${goal.note ? ` · ${escapeHtml(goal.note)}` : ''}</div></div><div><div class="goal-progress-label"><span>${amountLabel} ${escapeHtml(actual)} / ${escapeHtml(goalTargetDescription(goal))}</span><strong>${progress.available ? progress.logged ? `${progress.label}${progress.raw > 100 ? ' · 超過目標' : ''}` : '未記錄' : '未設定目標'}</strong></div><div class="progress-track" aria-label="${escapeHtml(goal.title)}進度"><div class="progress-fill ${progress.raw > 100 ? 'over' : ''}" style="width:${progress.percent}%"></div></div></div><div class="goal-actions"><button class="small-action" data-edit-goal="${escapeHtml(goal.id)}">編輯</button><button class="small-action" data-status-goal="${escapeHtml(goal.id)}">${goal.status === 'active' ? '暫停' : goal.status === 'paused' ? '繼續' : '重新啟用'}</button><button class="small-action" data-done-goal="${escapeHtml(goal.id)}">${goal.status === 'done' ? '已完成' : '完成'}</button><button class="small-action" data-delete-goal="${escapeHtml(goal.id)}">刪除</button></div></article>`;
  }).join('');
}
function renderRecent() {
  const rows = [...state.checkins].sort((a, b) => b.date.localeCompare(a.date) || b.created_at.localeCompare(a.created_at)).slice(0, 12);
  $('#recent-content').innerHTML = rows.length ? rows.map(row => {
    const goal = state.goals.find(item => item.id === row.goal_id);
    return `<div class="recent-row"><span class="recent-goal">${goal ? escapeHtml(goal.title) : '已刪除目標'}</span><span class="recent-date">${dateFormat(row.date, { month: 'short', day: 'numeric', weekday: 'short' })}</span><span class="recent-value">${escapeHtml(row.value)}${goal?.unit ? ` ${escapeHtml(goal.unit)}` : ''}</span><button class="delete-link" data-delete-checkin="${escapeHtml(row.goal_id)}" data-checkin-date="${escapeHtml(row.date)}">刪除記錄</button></div>`;
  }).join('') : `<div class="empty-state"><strong>還沒有簽到</strong>簽到值 0 也會保留；移除記錄請使用明確刪除按鈕。</div>`;
}
function renderTraining() {
  const week = weekDates();
  $('#training-week').textContent = `${dateFormat(week[0])} — ${dateFormat(week[6])}`;
  const targets = state.trainingTargets || TRAINING_TARGETS_DEFAULT;
  $('#training-progress').innerHTML = ['strength', 'zone2'].map(type => {
    const logs = state.training.filter(row => row.type === type && row.date >= week[0] && row.date <= todayKey());
    const target = Number(targets[type]);
    const title = type === 'strength' ? '力量訓練' : 'Zone 2 跑步';
    const count = logs.length;
    const width = Math.min(100, target > 0 ? count / target * 100 : 0);
    return `<article class="training-stat"><div class="training-stat-head"><strong>${title}</strong><span>每週目標 ${target || '未設定'} 次</span></div><div class="training-stat-count">${count}<small> / ${target} 次</small></div><div class="training-bar"><span style="width:${width}%"></span></div><div class="week-dots">${week.map((date, index) => { const done = state.training.some(row => row.type === type && row.date === date); return `<span class="week-dot-day">${DAY_LABELS[index]}<i class="week-dot ${done ? 'done' : ''} ${date === todayKey() ? 'today' : ''}" title="${dateFormat(date)}${done ? ' · 已記錄' : ''}"></i></span>`; }).join('')}</div></article>`;
  }).join('');
  $('#training-plan').innerHTML = state.training.length ? state.training.slice().sort((a,b)=>b.date.localeCompare(a.date)).map(row=>`<article class="training-stat workout-row"><strong>${row.type==='strength'?'力量訓練':'Zone 2'}</strong><span>${escapeHtml(row.date)}</span><button class="small-action" data-delete-training="${escapeHtml(row.id)}">移除</button></article>`).join('') : '<p class="empty-state">尚未建立訓練記錄。此示範不會預載或生成課表。</p>';
}
function renderEquipmentInventory() {
  const items = state.equipmentInventory || [], container = $('#equipment-inventory-list'); if (!container) return;
  container.innerHTML = items.length ? items.map(item => `<article class="equipment-item">${item.image ? `<img loading="lazy" decoding="async" src="${escapeHtml(item.image)}" alt="器械示範" class="equipment-thumb">` : '<div class="equipment-thumb equipment-placeholder">＋</div>'}<div class="equipment-item-copy"><strong>${escapeHtml(item.name_zh || item.name_en || '未命名器械')}</strong><small>${escapeHtml(item.name_en || '')}</small><small>${escapeHtml(item.muscles || '')}</small><small>${escapeHtml(item.cues || '')}</small></div><button class="small-action" data-edit-equipment="${escapeHtml(item.id)}">編輯</button><button class="small-action" data-delete-equipment="${escapeHtml(item.id)}">刪除</button></article>`).join('') : '<p class="form-hint">器械庫目前是空的；請自行新增實際可用器械。</p>';
}
function resetEquipmentForm() { $('#equipment-form').reset(); $('#equipment-id').value=''; $('#equipment-cancel').hidden=true; $('#equipment-image-preview').innerHTML=''; }
function previewEquipmentImage() { const url=$('#equipment-image-url').value.trim(), box=$('#equipment-image-preview'); box.innerHTML=''; if(url){ const img=document.createElement('img'); img.src=url; img.alt='器械示範圖片預覽'; img.onerror=()=>{box.textContent='圖片網址無法載入';}; box.append(img); } }
function saveEquipment(event) {
  event.preventDefault(); const nameZh=$('#equipment-name-zh').value.trim(), nameEn=$('#equipment-name-en').value.trim();
  if(!nameZh&&!nameEn)return showToast('請至少輸入中文或英文名稱。');
  const eid=$('#equipment-id').value, old=(state.equipmentInventory||[]).find(x=>x.id===eid);
  const item={id:eid||id(),name_zh:nameZh,name_en:nameEn,muscles:$('#equipment-muscles').value.trim(),cues:$('#equipment-cues').value.trim(),image:$('#equipment-image-url').value.trim(),created_at:old?.created_at||new Date().toISOString()};
  state.equipmentInventory=state.equipmentInventory||[]; if(eid)state.equipmentInventory=state.equipmentInventory.map(x=>x.id===eid?item:x);else state.equipmentInventory.push(item);
  persist(); resetEquipmentForm(); renderEquipmentInventory(); showToast(eid?'器械已更新':'器械已新增');
}
function renderExercises() {
  const items=state.exercises||[], query=($('#exercise-search')?.value||'').trim().toLocaleLowerCase(), box=$('#exercise-list'); if(!box)return;
  const fields=item=>[item.name_zh,item.name_en,item.category,item.primary,item.secondary,item.prepare,item.move,item.control,item.cues].map(v=>String(v||'').toLocaleLowerCase());
  const filtered=items.filter(item=>!query||fields(item).some(v=>v.includes(query)));
  box.innerHTML=filtered.length?filtered.map(item=>{const name=[item.name_zh,item.name_en].filter(Boolean).join(' / ')||'未命名動作';const goals=['hypertrophy','strength','endurance'].map((k,i)=>{const x=item.prescriptions?.[k];return x&&Object.values(x).some(Boolean)?`${['增肌','力量','耐力'][i]}：${x.sets||'—'} 組 × ${x.reps||'—'}，休息 ${x.rest||'—'} 秒`:''}).filter(Boolean).join(' · ');return `<article class="exercise-item"><div><h3>${escapeHtml(name)}</h3><p>${escapeHtml(item.category||'')} · 主要：${escapeHtml(item.primary||'未設定')} · 次要：${escapeHtml(item.secondary||'未設定')}</p>${item.prepare?`<p>準備：${escapeHtml(item.prepare)}</p>`:''}${item.move?`<p>動作：${escapeHtml(item.move)}</p>`:''}${item.control?`<p>控制：${escapeHtml(item.control)}</p>`:''}<small>${escapeHtml(goals)}</small></div><div><button class="small-action" data-edit-exercise="${escapeHtml(item.id)}">編輯</button><button class="small-action" data-delete-exercise="${escapeHtml(item.id)}">刪除</button></div></article>`}).join(''):'<p class="empty-state">沒有符合的動作。動作庫只顯示你自行新增的內容。</p>';
}
function resetExerciseForm(){ $('#exercise-form').reset(); $('#exercise-id').value=''; $('#exercise-cancel').hidden=true; }
function saveExercise(event){
 event.preventDefault(); const eid=$('#exercise-id').value, old=(state.exercises||[]).find(x=>x.id===eid);
 const prescriptions={}; for(const k of ['hypertrophy','strength','endurance']){const vals={sets:$('#'+k+'-sets').value.trim(),reps:$('#'+k+'-reps').value.trim(),rest:$('#'+k+'-rest').value.trim()}; if(vals.sets&&(!Number.isInteger(+vals.sets)||+vals.sets<1))return showToast('組數請輸入正整數。'); if(vals.rest&&(!Number.isInteger(+vals.rest)||+vals.rest<0))return showToast('休息秒數請輸入非負整數。'); prescriptions[k]=vals;}
 const item={id:eid||id(),name_zh:$('#exercise-name-zh').value.trim(),name_en:$('#exercise-name-en').value.trim(),category:$('#exercise-category').value,primary:$('#exercise-primary').value.trim(),secondary:$('#exercise-secondary').value.trim(),prepare:$('#exercise-prepare').value.trim(),move:$('#exercise-move').value.trim(),control:$('#exercise-control').value.trim(),prescriptions,created_at:old?.created_at||new Date().toISOString()};
 if(!item.name_zh&&!item.name_en)return showToast('請至少輸入中文或英文動作名稱。'); state.exercises=state.exercises||[]; if(eid)state.exercises=state.exercises.map(x=>x.id===eid?item:x);else state.exercises.push(item);persist();resetExerciseForm();renderExercises();showToast(eid?'動作已更新':'動作已新增');
}
function editEquipment(idValue){const x=(state.equipmentInventory||[]).find(a=>a.id===idValue);if(!x)return;$('#equipment-id').value=x.id;$('#equipment-name-zh').value=x.name_zh||'';$('#equipment-name-en').value=x.name_en||'';$('#equipment-muscles').value=x.muscles||'';$('#equipment-cues').value=x.cues||'';$('#equipment-image-url').value=x.image||'';$('#equipment-cancel').hidden=false;previewEquipmentImage();$('#equipment-form').scrollIntoView({behavior:'smooth',block:'center'});}
function editExercise(idValue){const x=(state.exercises||[]).find(a=>a.id===idValue);if(!x)return;$('#exercise-id').value=x.id;for(const [field,val] of Object.entries({'name-zh':x.name_zh||x.name||'','name-en':x.name_en||'','category':x.category||'','primary':x.primary||x.muscle||'','secondary':x.secondary||'','prepare':x.prepare||'','move':x.move||x.cues||'','control':x.control||''}))$('#exercise-'+field).value=val;for(const k of ['hypertrophy','strength','endurance'])for(const f of ['sets','reps','rest'])$('#'+k+'-'+f).value=x.prescriptions?.[k]?.[f]||'';$('#exercise-cancel').hidden=false;$('#exercise-form').scrollIntoView({behavior:'smooth',block:'center'});}
function renderMedical() {
  const m = state.medical;
  const empty = '<div class="medical-empty">範本欄位保持空白。由你自行新增資訊；此處不作診斷。</div>';
  const latestCheckup = m.checkups.slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''))[0];
  $('#checkup-banner').innerHTML = latestCheckup ? `<div class="checkup-banner-copy"><span class="section-kicker">最近檢查</span><strong>${escapeHtml(latestCheckup.title || '未命名檢查')}</strong><small>${escapeHtml(latestCheckup.date ? dateFormat(latestCheckup.date) : '日期未設定')}</small></div><span class="status-chip">${escapeHtml(latestCheckup.completionStatus === 'complete' ? '已完成' : '尚未完成')}</span><div class="checkup-next"><small>下次追蹤</small><strong>${escapeHtml(latestCheckup.followUp ? dateFormat(latestCheckup.followUp) : '未設定')}</strong></div>` : '<div class="checkup-banner-copy"><span class="section-kicker">檢查狀態</span><strong>完成狀態未設定</strong><small>這是空白範本，請自行新增檢查卡。</small></div><div class="checkup-next"><small>下次追蹤</small><strong>未設定</strong></div>';
  $('#checkup-list').innerHTML = m.checkups.length ? m.checkups.slice().sort((a, b) => (b.date || '').localeCompare(a.date || '')).map(row => medicalEntry(row, row.completionStatus === 'complete' ? '已完成' : '尚未完成')).join('') : empty;
  $('#timeline-list').innerHTML = m.timeline.length ? m.timeline.slice().sort((a,b) => (b.date || '').localeCompare(a.date || '')).map(row => medicalEntry(row, '時間軸')).join('') : empty;
  $('#comparison-list').innerHTML = m.summary.comparison ? `<div class="medical-entry"><p>${escapeHtml(m.summary.comparison)}</p></div>` : empty;
  $('#finding-list').innerHTML = m.findings.length ? m.findings.filter(row => row.kind === 'finding').map(row => medicalEntry(row, row.statusLabel)).join('') : empty;
  $('#question-list').innerHTML = m.findings.length ? m.findings.filter(row => row.kind === 'question').map(row => medicalEntry(row, '待詢問')).join('') : empty;
}
function medicalEntry(row, status) { const metric = row.metric?.name ? `<p>指標：${escapeHtml(row.metric.name)}${row.metric.value ? ` · ${escapeHtml(row.metric.value)}${row.metric.unit ? ` ${escapeHtml(row.metric.unit)}` : ''}` : ''}${row.metric.referenceRange ? ` · 參考範圍：${escapeHtml(row.metric.referenceRange)}` : ''}</p>` : ''; const followUp = row.followUp ? `<p>下次追蹤：${escapeHtml(dateFormat(row.followUp))}</p>` : ''; const details = row.notes || metric || followUp ? `<details><summary>展開內容</summary>${row.notes ? `<p>${escapeHtml(row.notes)}</p>` : ''}${metric}${followUp}</details>` : ''; return `<article class="medical-entry"><div class="medical-entry-meta">${escapeHtml(row.date ? dateFormat(row.date) : '日期未設定')} <span class="status-chip">${escapeHtml(status || '個人記錄')}</span></div><h4>${escapeHtml(row.title || '未命名欄位')}</h4>${details}</article>`; }
function renderPractices() {
  $('#practice-grid').innerHTML = PRACTICES.map((card, index) => `<article class="practice-card"><span class="practice-index">PRACTICE ${String(index + 1).padStart(2, '0')}${index === 0 ? ' · STARTER' : ''}</span><h3>${card.title}</h3><div class="practice-label">虛構情境</div><p>${card.situation}</p><div class="practice-label">練習方式</div><p>${card.practice}</p>${card.script ? `<p class="practice-script">${card.script}</p>` : ''}</article>`).join('');
  $('#nvc-grid').innerHTML = NVC_CARDS.map((card, index) => `<article class="nvc-card"><span class="nvc-number">NVC PRACTICE 0${index + 1}</span><h3>${card.title}</h3><p>${card.text}</p><p class="practice-script">${card.sample}</p></article>`).join('');
}
function openDialog(idValue) { const dialog = document.getElementById(idValue); if (dialog && !dialog.open) dialog.showModal(); }
function closeDialog(idValue) { const dialog = document.getElementById(idValue); if (dialog?.open) dialog.close(); }
function openGoalDialog(goal = null) {
  $('#goal-form').reset();
  $('#goal-id').value = goal?.id || '';
  $('#goal-dialog-title').textContent = goal ? '編輯目標' : '新增目標';
  $('#goal-title').value = goal?.title || '';
  $('#goal-category').value = goal?.category || 'Habit';
  $('#goal-kind').value = goal?.kind || 'daily';
  $('#goal-target').value = goal?.target ?? '';
  $('#goal-unit').value = goal?.unit || '';
  $('#goal-target-date').value = goal?.target_date || '';
  $('#goal-note').value = goal?.note || '';
  updateGoalTargetLabel(); openDialog('goal-dialog');
}
function updateGoalTargetLabel() {
  const kind = $('#goal-kind').value;
  $('#goal-target-label').textContent = kind === 'daily' ? '每日目標（選填）' : kind === 'count' ? '每週累計目標（選填）' : '每週習慣天數（選填）';
}
function saveGoal(event) {
  event.preventDefault();
  const oldId = $('#goal-id').value;
  const targetText = $('#goal-target').value.trim();
  const target = targetText === '' ? null : Number(targetText);
  if (target !== null && (!Number.isFinite(target) || target <= 0)) return showToast('目標需為正數，或留白不計算進度。');
  if ($('#goal-kind').value === 'habit' && target !== null && !Number.isInteger(target)) return showToast('每週習慣天數請輸入整數。');
  const goal = { id: oldId || id(), title: $('#goal-title').value.trim(), category: $('#goal-category').value, kind: $('#goal-kind').value, target, unit: $('#goal-unit').value.trim(), note: $('#goal-note').value.trim(), status: oldId ? state.goals.find(row => row.id === oldId)?.status || 'active' : 'active', target_date: $('#goal-target-date').value || null, created_at: oldId ? state.goals.find(row => row.id === oldId)?.created_at || new Date().toISOString() : new Date().toISOString() };
  if (oldId) state.goals = state.goals.map(row => row.id === oldId ? goal : row); else state.goals.push(goal);
  persist(); closeDialog('goal-dialog'); renderAll(); showToast(oldId ? '目標已更新' : '目標已新增');
}
function logCheckin(goalId, date, value) {
  if (!Number.isFinite(value) || value < 0) return showToast('簽到數值必須是 0 或正數。');
  const existing = checkinFor(goalId, date);
  if (existing) { existing.value = value; existing.created_at = new Date().toISOString(); delete existing.demo; }
  else state.checkins.push({ goal_id: goalId, date, value, created_at: new Date().toISOString() });
  persist(); renderAll(); showToast(value === 0 ? '已記錄為真實零值' : '簽到已儲存');
}
function deleteCheckin(goalId, date) {
  state.checkins = state.checkins.filter(row => !(row.goal_id === goalId && row.date === date));
  persist(); renderAll(); showToast('簽到記錄已刪除');
}
function openBriefingDialog() {
  const b = state.briefings[todayKey()] || {};
  $('#briefing-recommendation').value = b.recommendation || '';
  $('#briefing-recovery').value = b.recovery_note || '';
  $('#briefing-sleep-in-bed').value = b.sleep_in_bed_hours ?? '';
  $('#briefing-sleep-asleep').value = b.sleep_asleep_minutes ?? '';
  $('#briefing-sleep-quality').value = b.sleep_quality || '';
  $('#briefing-resting-hr').value = b.resting_hr ?? '';
  $('#briefing-hrv').value = b.hrv ?? '';
  $('#briefing-hrv-trend').value = b.hrv_trend || '';
  $('#briefing-weather').value = b.weather_condition || '';
  $('#briefing-weather-low').value = b.weather_low ?? '';
  $('#briefing-weather-high').value = b.weather_high ?? '';
  $('#briefing-rain-chance').value = b.rain_chance ?? '';
  $('#briefing-weather-note').value = b.weather_note || '';
  $('#briefing-suitable').value = b.weather_suitable == null ? '' : String(b.weather_suitable);
  $('#briefing-indoor').value = b.indoor_alternative || '';
  $('#indoor-alt-wrap').hidden = b.weather_suitable !== false;
  openDialog('briefing-dialog');
}
function saveBriefing(event) {
  event.preventDefault();
  const date = todayKey(); const suitable = $('#briefing-suitable').value;
  const optionalNumber = selector => $(selector).value.trim() === '' ? null : Number($(selector).value);
  state.briefings[date] = { ...(state.briefings[date] || {}), date, recommendation: $('#briefing-recommendation').value.trim(), recovery_note: $('#briefing-recovery').value.trim(), sleep_in_bed_hours: optionalNumber('#briefing-sleep-in-bed'), sleep_asleep_minutes: optionalNumber('#briefing-sleep-asleep'), sleep_quality: $('#briefing-sleep-quality').value.trim(), resting_hr: optionalNumber('#briefing-resting-hr'), hrv: optionalNumber('#briefing-hrv'), hrv_trend: $('#briefing-hrv-trend').value.trim(), weather_condition: $('#briefing-weather').value.trim(), weather_low: optionalNumber('#briefing-weather-low'), weather_high: optionalNumber('#briefing-weather-high'), rain_chance: optionalNumber('#briefing-rain-chance'), weather_suitable: suitable === '' ? null : suitable === 'true', weather_note: $('#briefing-weather-note').value.trim(), indoor_alternative: suitable === 'false' ? $('#briefing-indoor').value.trim() : '' };
  delete state.briefings[date].demo;
  persist(); closeDialog('briefing-dialog'); renderAll(); showToast('今日簡報已儲存');
}
function openSummary() {
  const summary = state.medical.summary;
  $('#summary-history').value = summary.history || ''; $('#summary-comparison').value = summary.comparison || ''; $('#summary-questions').value = summary.questions || ''; $('#summary-notes').value = summary.notes || '';
  openDialog('summary-dialog');
}
function saveSummary(event) {
  event.preventDefault(); state.medical.summary = { history: $('#summary-history').value, comparison: $('#summary-comparison').value, questions: $('#summary-questions').value, notes: $('#summary-notes').value };
  persist(); closeDialog('summary-dialog'); renderMedical(); showToast('摘要已儲存在本機');
}
function openMedical(kind) {
  $('#medical-form').reset(); $('#medical-kind').value = kind;
  const labels = { checkup: '新增檢查卡', timeline: '新增時間軸事件', finding: '新增資訊欄位', question: '新增待詢問問題' };
  $('#medical-dialog-title').textContent = labels[kind] || '新增資訊';
  $('#medical-status-wrap').hidden = kind !== 'finding';
  $('#medical-checkup-fields').hidden = kind !== 'checkup';
  $('#medical-metric-fields').hidden = kind !== 'checkup';
  if (kind === 'question') $('#medical-status-wrap').hidden = true;
  openDialog('medical-dialog');
}
function saveMedical(event) {
  event.preventDefault(); const kind = $('#medical-kind').value;
  const row = { id: id(), kind, title: $('#medical-title').value.trim(), date: $('#medical-date').value || '', notes: $('#medical-notes').value.trim(), status: $('#medical-status').value, statusLabel: $('#medical-status').selectedOptions[0]?.textContent || '' };
  if (kind === 'checkup') { row.completionStatus = $('#medical-completion').value; row.followUp = $('#medical-followup').value; row.metric = { name: $('#medical-metric-name').value.trim(), value: $('#medical-metric-value').value.trim(), unit: $('#medical-metric-unit').value.trim(), referenceRange: $('#medical-metric-range').value.trim() }; }
  if (kind === 'checkup') state.medical.checkups.push(row);
  else if (kind === 'timeline') state.medical.timeline.push(row);
  else state.medical.findings.push({ ...row, kind: kind === 'question' ? 'question' : 'finding' });
  persist(); closeDialog('medical-dialog'); renderMedical(); showToast('欄位已儲存在本機');
}
function addTrainingLog(type) {
  state.training.push({ id: id(), type, date: todayKey(), created_at: new Date().toISOString() }); persist(); renderTraining(); showToast(type === 'strength' ? '已記錄力量訓練' : '已記錄 Zone 2');
}
function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob); const anchor = document.createElement('a'); anchor.href = url; anchor.download = `health-goal-tracker-local-${todayKey()}.json`; anchor.click(); URL.revokeObjectURL(url); showToast('已產生本機 JSON 匯出檔');
}
function clearAllData() {
  if (!window.confirm('確定清除目前瀏覽器儲存的所有目標、簽到及資訊？此操作無法復原。')) return;
  state = blankState(); localStorage.removeItem(STORAGE_KEY); renderAll(); closeDialog('privacy-dialog'); showToast('所有本機資料已清除');
}
function changeTab(name, focus = false) {
  $$('.nav-item').forEach(button => { const active = button.dataset.tab === name; button.classList.toggle('active', active); button.setAttribute('aria-selected', String(active)); button.tabIndex = active ? 0 : -1; if (active && focus) button.focus(); });
  $$('.view-panel').forEach(panel => { panel.hidden = panel.id !== `panel-${name}`; });
  if (location.hash !== `#${name}`) history.replaceState(null, '', `#${name}`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('click', event => {
  const tab = event.target.closest('[data-tab]'); if (tab) return changeTab(tab.dataset.tab);
  if (event.target.closest('[data-action="create-goal"]')) return openGoalDialog();
  const close = event.target.closest('[data-close]'); if (close) return closeDialog(close.dataset.close);
  const edit = event.target.closest('[data-edit-goal]'); if (edit) return openGoalDialog(state.goals.find(goal => goal.id === edit.dataset.editGoal));
  const status = event.target.closest('[data-status-goal]'); if (status) { const goal = state.goals.find(row => row.id === status.dataset.statusGoal); if (goal) { goal.status = goal.status === 'active' ? 'paused' : 'active'; persist(); renderAll(); showToast(goal.status === 'paused' ? '目標已暫停' : '目標已啟用'); } return; }
  const done = event.target.closest('[data-done-goal]'); if (done) { const goal = state.goals.find(row => row.id === done.dataset.doneGoal); if (goal) { goal.status = goal.status === 'done' ? 'active' : 'done'; persist(); renderAll(); showToast(goal.status === 'done' ? '目標已完成' : '目標已重新啟用'); } return; }
  const delGoal = event.target.closest('[data-delete-goal]'); if (delGoal) { if (window.confirm('刪除目標也會一併刪除它的所有簽到，確定繼續？')) { const target = delGoal.dataset.deleteGoal; state.goals = state.goals.filter(row => row.id !== target); state.checkins = state.checkins.filter(row => row.goal_id !== target); persist(); renderAll(); showToast('目標與相關簽到已刪除'); } return; }
  const delCheckin = event.target.closest('[data-delete-checkin]'); if (delCheckin) { if (window.confirm('只刪除這一筆簽到？')) deleteCheckin(delCheckin.dataset.deleteCheckin, delCheckin.dataset.checkinDate); return; }
  const addMedical = event.target.closest('[data-medical-add]'); if (addMedical) return openMedical(addMedical.dataset.medicalAdd);
  const training = event.target.closest('[data-training-log]'); if (training) return addTrainingLog(training.dataset.trainingLog);
  const jump=event.target.closest('[data-jump]'); if(jump){const dest=jump.dataset.jump;const tabByTarget={'nutrition-section':'diet','supplement-section':'diet','records-section':'records','training-plan-section':'training'};const tab=tabByTarget[dest];if(tab)changeTab(tab);const target=document.getElementById(dest);if(target){setTimeout(()=>{target.scrollIntoView({behavior:'smooth',block:'center'});target.classList.add('jump-highlight');setTimeout(()=>target.classList.remove('jump-highlight'),1400);},tab?80:0);}return;}
  const editEq=event.target.closest('[data-edit-equipment]');if(editEq)return editEquipment(editEq.dataset.editEquipment);const editEx=event.target.closest('[data-edit-exercise]');if(editEx)return editExercise(editEx.dataset.editExercise);
  const deleteExercise = event.target.closest('[data-delete-exercise]'); if (deleteExercise) { state.exercises = (state.exercises || []).filter(item => item.id !== deleteExercise.dataset.deleteExercise); persist(); renderExercises(); return; }
  const deleteTraining=event.target.closest('[data-delete-training]');if(deleteTraining){state.training=state.training.filter(row=>row.id!==deleteTraining.dataset.deleteTraining);persist();renderAll();return;}
  const deleteEquipment = event.target.closest('[data-delete-equipment]'); if (deleteEquipment) { state.equipmentInventory = (state.equipmentInventory || []).filter(item => item.id !== deleteEquipment.dataset.deleteEquipment); persist(); renderEquipmentInventory(); showToast('器械已從你的器械庫移除。'); return; }
  if (event.target.closest('#edit-briefing')) return openBriefingDialog();
  if (event.target.closest('#open-summary')) return openSummary();
  if (event.target.closest('#privacy-open, #privacy-open-top, #privacy-open-footer')) { event.preventDefault(); return openDialog('privacy-dialog'); }
  if (event.target.closest('#export-data')) return exportData();
  if (event.target.closest('#clear-all-data')) return clearAllData();
  if (event.target.closest('#adjust-training-goals')) { $('#strength-target').value = state.trainingTargets.strength; $('#zone2-target').value = state.trainingTargets.zone2; return openDialog('training-goal-dialog'); }
});
$('#goal-form').addEventListener('submit', saveGoal);
$('#equipment-form')?.addEventListener('submit', saveEquipment); $('#equipment-image-url')?.addEventListener('input',previewEquipmentImage); $('#equipment-cancel')?.addEventListener('click',resetEquipmentForm); $('#exercise-cancel')?.addEventListener('click',resetExerciseForm);
$('#exercise-form')?.addEventListener('submit', saveExercise);
$('#exercise-search')?.addEventListener('input', renderExercises);
$('#goal-kind').addEventListener('change', updateGoalTargetLabel);
$('#quick-log-form').addEventListener('submit', event => { event.preventDefault(); const goalId = $('#checkin-goal').value; const raw = $('#checkin-value').value.trim(); const value = raw === '' ? NaN : Number(raw); if (!goalId) return showToast('請先選擇目標。'); if (!Number.isFinite(value) || value < 0) return showToast('請輸入 0 或正數；0 會保留為一筆記錄。'); logCheckin(goalId, todayKey(), value); $('#checkin-value').value = ''; });
$('#checkin-goal').addEventListener('change', () => { const goal = activeGoals().find(item => item.id === $('#checkin-goal').value); $('#checkin-unit').textContent = goal?.unit || '數值'; });
$('#briefing-form').addEventListener('submit', saveBriefing);
$('#briefing-suitable').addEventListener('change', event => { $('#indoor-alt-wrap').hidden = event.target.value !== 'false'; });
$('#summary-form').addEventListener('submit', saveSummary);
$('#medical-form').addEventListener('submit', saveMedical);
$('#training-goal-form').addEventListener('submit', event => { event.preventDefault(); const strength = Number($('#strength-target').value); const zone2 = Number($('#zone2-target').value); if (!Number.isInteger(strength) || strength < 0 || !Number.isInteger(zone2) || zone2 < 0) return showToast('每週目標請輸入非負整數。'); state.trainingTargets = { strength, zone2 }; persist(); closeDialog('training-goal-dialog'); renderTraining(); showToast('每週目標已更新'); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') return; if (event.altKey && ['1','2','3','4','5','6'].includes(event.key)) { event.preventDefault(); changeTab(['today','training','diet','records','medical','emotion'][Number(event.key) - 1], true); } if (event.target.matches('[role="tab"]') && ['ArrowRight','ArrowLeft'].includes(event.key)) { event.preventDefault(); const buttons = $$('.nav-item'); const index = buttons.indexOf(event.target); const next = (index + (event.key === 'ArrowRight' ? 1 : buttons.length - 1)) % buttons.length; changeTab(buttons[next].dataset.tab, true); } });
$('#strength-target')?.closest('.section-head');
const adjustButton = document.createElement('button'); adjustButton.type = 'button'; adjustButton.id = 'adjust-training-goals'; adjustButton.className = 'button button-quiet button-small'; adjustButton.textContent = '設定每週目標'; $('.view-panel#panel-training .section-head')?.append(adjustButton);

function renderDashboard(){const nutrition=(state.nutrition||[]),protein=nutrition.find(x=>/protein|蛋白/i.test(x.name)),cal=nutrition.find(x=>/calor|熱量/i.test(x.name)),sleep=state.briefings[todayKey()]?.sleep_asleep_minutes;const todaySupp=(state.supplements||[]).length;const n=state.workouts.filter(x=>x.date>=startOfWeek(todayKey())&&x.date<=todayKey()).length;const cards=[["蛋白質／熱量",[protein,cal].filter(Boolean).map(x=>x.name).join(' · ')||'尚未設定欄位','nutrition-section'],['睡眠',sleep==null?'尚未記錄':`${sleep} 分鐘`,'records-section'],['補充品',todaySupp?`${todaySupp} 個自訂項目`:'尚未新增','supplement-section'],['每週訓練',`${n} 堂`,'training-plan-section']];$('#dashboard-content').innerHTML=cards.map(([label,val,dest])=>`<button type="button" class="dash-card summary-tile" data-jump="${dest}"><span class="dash-card-top"><span>${label}</span></span><span class="dash-value">${escapeHtml(val)}</span><span class="dash-foot">前往查看或編輯</span></button>`).join('');$('#today-training-line').textContent=n?`本週已完成 ${n} 堂訓練。`:'本週尚未記錄訓練。';$('#today-yesterday').textContent='可在 Records 查看昨天的簽到回顧。';$('#today-outlook').textContent='依自己的狀態安排今天；摘要不提供健康建議。'}
function renderDiet(){const ns=state.nutrition||[],ss=state.supplements||[];$('#nutrition-list').innerHTML=ns.length?ns.map(x=>`<article class="generic-row"><strong>${escapeHtml(x.name)}</strong><span>${x.target===''?'目標未設定':escapeHtml(x.target)} ${escapeHtml(x.unit||'')}</span><button class="small-action" data-edit-nutrition="${x.id}">編輯</button><button class="small-action" data-delete-nutrition="${x.id}">刪除</button></article>`).join(''):'<p class="empty-state">尚未新增營養欄位。</p>';$('#supplement-list').innerHTML=ss.length?ss.map(x=>`<article class="generic-row"><strong>${escapeHtml(x.name)}</strong><span>${escapeHtml(x.note||'')}</span><button class="small-action" data-edit-supplement="${x.id}">編輯</button><button class="small-action" data-delete-supplement="${x.id}">刪除</button></article>`).join(''):'<p class="empty-state">尚未新增補充品。</p>'}
function renderTraining(){const week=weekDates(),plan=state.plan||[];$('#training-week').textContent=`${dateFormat(week[0])} — ${dateFormat(week[6])}`;$('#training-progress').innerHTML=`<article class="training-stat"><strong>本週訓練</strong><div class="training-stat-count">${state.workouts.filter(x=>x.date>=week[0]&&x.date<=todayKey()).length}</div></article>`;const select=$('#plan-exercise'),prev=select.value;select.innerHTML=(state.exercises||[]).map(x=>`<option value="${x.id}">${escapeHtml(x.name_zh||x.name_en)}</option>`).join('')||'<option value="">先建立動作</option>';if((state.exercises||[]).some(x=>x.id===prev))select.value=prev;$('#training-plan').innerHTML=plan.length?plan.map((x,i)=>{const ex=state.exercises.find(e=>e.id===x.exerciseId);return `<article class="training-stat"><strong>${escapeHtml(ex?.name_zh||ex?.name_en||'已移除動作')}</strong><p>${escapeHtml(x.goal)} · ${x.sets.length} 組 · ${escapeHtml(x.reps||'')}</p>${x.sets.map((set,j)=>`<div class="generic-row"><span>第 ${j+1} 組 · 休息 ${escapeHtml(set.rest||'')} 秒 ${set.equipment?`· ${escapeHtml(set.equipment)}`:''}</span><button type="button" class="small-action" data-remove-set="${i}-${j}" aria-label="移除第 ${j+1} 組">移除組</button></div>`).join('')}<button class="small-action" data-remove-plan="${i}">移除動作</button><button class="small-action" data-add-set="${i}">＋ 加一組</button><label>替代器械<select data-substitute="${i}"><option value="">選擇個人器械</option>${(state.equipmentInventory||[]).map(e=>`<option>${escapeHtml(e.name_zh||e.name_en)}</option>`).join('')}</select></label></article>`}).join(''):'<p class="empty-state">課表空白；先建立動作，再選擇目標與處方。</p>';$('#workout-history').innerHTML=state.workouts.length?state.workouts.slice().reverse().map(w=>`<article class="generic-row"><strong>${escapeHtml(w.date)} · ${escapeHtml(w.name||'訓練')}</strong><span>${w.entries?.length||0} 組記錄</span></article>`).join(''):'<p class="empty-state">尚無訓練歷史。</p>';}
function startWorkout(){if(!state.plan.length)return showToast('請先加入課表動作。');const work={id:id(),date:todayKey(),name:$('#plan-name').value.trim(),entries:[]};$('#active-workout').innerHTML=state.plan.map((x,i)=>{const ex=state.exercises.find(e=>e.id===x.exerciseId);return `<section class="training-stat"><h3>${escapeHtml(ex?.name_zh||ex?.name_en||'動作')}</h3>${x.sets.map((_,j)=>`<div class="set-row"><label>第 ${j+1} 組重量<input inputmode="decimal" data-weight="${i}-${j}" aria-label="${escapeHtml(ex?.name_zh||'動作')} 第 ${j+1} 組重量"></label><label>次數<input inputmode="numeric" data-reps="${i}-${j}" aria-label="${escapeHtml(ex?.name_zh||'動作')} 第 ${j+1} 組次數"></label></div><button type="button" class="button button-outline" data-rest="${escapeHtml(x.sets[j].rest||0)}">開始休息計時</button>`).join('')}</section>`}).join('')+'<button class="button button-primary" id="finish-workout">完成並儲存訓練</button>';$('#active-workout').dataset.workout=work.id}
document.addEventListener('change',e=>{const sub=e.target.closest('[data-substitute]');if(sub){const item=state.plan[+sub.dataset.substitute];item.equipment=sub.value;persist();showToast('替代器械已儲存');}});
function resetNutritionForm(){ $('#nutrition-form').reset(); $('#nutrition-id').value=''; $('#nutrition-submit').textContent='新增欄位'; $('#nutrition-cancel').hidden=true; }
function resetSupplementForm(){ $('#supplement-form').reset(); $('#supplement-id').value=''; $('#supplement-submit').textContent='新增補充品'; $('#supplement-cancel').hidden=true; }
function editNutrition(x){$('#nutrition-id').value=x.id;$('#nutrition-name').value=x.name||'';$('#nutrition-target').value=x.target??'';$('#nutrition-unit').value=x.unit||'';$('#nutrition-submit').textContent='更新欄位';$('#nutrition-cancel').hidden=false;$('#nutrition-form').scrollIntoView({behavior:'smooth',block:'center'});}
function editSupplement(x){$('#supplement-id').value=x.id;$('#supplement-name').value=x.name||'';$('#supplement-note').value=x.note||'';$('#supplement-submit').textContent='更新補充品';$('#supplement-cancel').hidden=false;$('#supplement-form').scrollIntoView({behavior:'smooth',block:'center'});}
document.addEventListener('submit',e=>{if(e.target.id==='nutrition-form'){e.preventDefault();const eid=$('#nutrition-id').value;const row={id:eid||id(),name:$('#nutrition-name').value.trim(),target:$('#nutrition-target').value,unit:$('#nutrition-unit').value.trim()};state.nutrition=state.nutrition||[];if(eid)state.nutrition=state.nutrition.map(x=>x.id===eid?row:x);else state.nutrition.push(row);persist();resetNutritionForm();renderDiet();renderDashboard();return}if(e.target.id==='supplement-form'){e.preventDefault();const eid=$('#supplement-id').value;const row={id:eid||id(),name:$('#supplement-name').value.trim(),note:$('#supplement-note').value.trim()};state.supplements=state.supplements||[];if(eid)state.supplements=state.supplements.map(x=>x.id===eid?row:x);else state.supplements.push(row);persist();resetSupplementForm();renderDiet();renderDashboard();return}if(e.target.id==='plan-form'){e.preventDefault();const ex=state.exercises.find(x=>x.id===$('#plan-exercise').value);if(!ex)return showToast('請先新增並選擇動作。');const pr=ex.prescriptions?.[$('#plan-goal').value]||{};state.plan.push({exerciseId:ex.id,goal:$('#plan-goal').value,reps:pr.reps||'',sets:Array.from({length:Math.max(1,Number(pr.sets)||1)},()=>({rest:pr.rest||''}))});persist();renderTraining();}});
document.addEventListener('click',e=>{const en=e.target.closest('[data-edit-nutrition]');if(en){const x=state.nutrition.find(y=>y.id===en.dataset.editNutrition);if(x)editNutrition(x);return}const es=e.target.closest('[data-edit-supplement]');if(es){const x=state.supplements.find(y=>y.id===es.dataset.editSupplement);if(x)editSupplement(x);return}const deln=e.target.closest('[data-delete-nutrition]');if(deln){state.nutrition=state.nutrition.filter(x=>x.id!==deln.dataset.deleteNutrition);persist();renderDiet();renderDashboard();return}const dels=e.target.closest('[data-delete-supplement]');if(dels){state.supplements=state.supplements.filter(x=>x.id!==dels.dataset.deleteSupplement);persist();renderDiet();renderDashboard();return}const rp=e.target.closest('[data-remove-plan]');if(rp){state.plan.splice(+rp.dataset.removePlan,1);persist();renderTraining();return}const aset=e.target.closest('[data-add-set]');if(aset){state.plan[+aset.dataset.addSet].sets.push({rest:''});persist();renderTraining();return}const rset=e.target.closest('[data-remove-set]');if(rset){const [pi,si]=rset.dataset.removeSet.split('-').map(Number);const sets=state.plan[pi]?.sets;if(sets?.length>1){sets.splice(si,1);persist();renderTraining()}else showToast('每個動作至少保留一組。');return}if(e.target.id==='start-workout')startWorkout();if(e.target.id==='finish-workout'){const rows=$$('#active-workout input');const w={id:$('#active-workout').dataset.workout,date:todayKey(),name:$('#plan-name').value.trim(),entries:[...new Set(rows.map(i=>(i.dataset.weight||i.dataset.reps).split('-')[0]+'-'+(i.dataset.weight||i.dataset.reps).split('-')[1]))].map(k=>({key:k,weight:rows.find(i=>i.dataset.weight===k)?.value||'',reps:rows.find(i=>i.dataset.reps===k)?.value||''}))};state.workouts.push(w);persist();$('#active-workout').innerHTML='';renderTraining();renderDashboard()}const rest=e.target.closest('[data-rest]');if(rest){let sec=Number(rest.dataset.rest);rest.disabled=true;rest.textContent=`休息中 ${sec} 秒`;const timer=setInterval(()=>{sec--;rest.textContent=sec>0?`休息中 ${sec} 秒`:'休息完成';if(sec<=0){clearInterval(timer);rest.disabled=false}},1000)}});
$('#nutrition-cancel').addEventListener('click',resetNutritionForm);$('#supplement-cancel').addEventListener('click',resetSupplementForm);

const initialTab = ['today','training','diet','records','medical','emotion'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'today';
changeTab(initialTab);
renderAll();
