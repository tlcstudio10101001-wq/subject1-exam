/* =========================================================
 * 科目一零基礎備考系統 - 擴充資料庫 (data_ext.js)
 * 新增：3 堂進階白話課、18 組 SVG（標誌/標線/儀表/交警8手勢）、
 *      18 張翻牌閃卡、90 題高頻必考題（總計 155 題）、速記口訣擴充
 * ========================================================= */

(function () {
  const DATA = window.EXAM_DATA;
  if (!DATA) return;

  // 補充繁轉簡字表（確保新增題庫中特殊字也能正確轉簡體）
  const EXTRA_T2S = {
    '誌': '志', '雙': '双', '柵': '栅', '桿': '杆', '剎': '刹',
    '擋': '挡', '檔': '档', '懸': '悬', '牽': '牵', '掛': '挂',
    '駛': '驶', '駐': '驻', '燈': '灯', '輛': '辆', '駕': '驾',
    '證': '证', '標': '标', '線': '线', '車': '车', '鐵': '铁',
    '監': '监', '報': '报', '溫': '温', '險': '险', '錯': '错',
    '題': '题', '練': '练', '習': '习', '讀': '读', '記': '记',
    '號': '号', '碼': '码', '違': '违', '規': '规', '暫': '暂',
    '銷': '销', '審': '审', '驗': '验', '換': '换', '補': '补',
    '遺': '遗', '實': '实', '滿': '满', '週': '周', '歲': '岁',
    '營': '营', '運': '运', '貨': '货', '載': '载', '輪': '轮',
    '軸': '轴', '氣': '气', '盤': '盘', '撥': '拨', '啟': '启',
    '閉': '闭', '調': '调', '節': '节', '環': '环', '霧': '雾',
    '掃': '扫', '鏡': '镜', '視': '视', '點': '点', '預': '预',
    '輔': '辅', '緊': '紧', '動': '动', '統': '统', '應': '应',
    '緩': '缓', '讓': '让', '轉': '转', '彎': '弯', '變': '变',
    '側': '侧', '揮': '挥', '擺': '摆', '豎': '竖', '橫': '横',
    '區': '区', '間': '间', '處': '处', '罰': '罚', '執': '执',
    '責': '责', '賠': '赔', '償': '偿', '飲': '饮', '藥': '药',
    '裝': '装', '廢': '废', '偽': '伪', '塗': '涂', '損': '损',
    '偵': '侦', '測': '测', '鎖': '锁', '壓': '压', '欄': '栏',
    '島': '岛', '勢': '势', '舉': '举', '離': '离', '訊': '讯',
    '息': '息', '駛': '驶', '滅': '灭', '滅': '灭', '熄': '熄',
    '滑': '滑', '漫': '漫', '橋': '桥', '隧': '隧', '栓': '栓',
    '隊': '队', '門': '门', '學': '学', '減': '减', '免': '免',
    '註': '注', '復': '复', '體': '体', '檢': '检', '組': '组',
    '織': '织', '弊': '弊', '嚴': '严', '構': '构', '競': '竞',
    '劣': '劣', '傷': '伤', '財': '财', '產': '产', '獄': '狱',
    '役': '役', '關': '关', '機': '机', '辦': '办', '發': '发',
    '達': '达', '劃': '划', '區': '区', '網': '网', '狀': '状',
    '導': '导', '單': '单', '雙': '双', '虛': '虚', '寬': '宽',
    '長': '长', '進': '进', '退': '退', '還': '还', '這': '这',
    '個': '个', '為': '为', '對': '对', '與': '与', '從': '从',
    '當': '当', '無': '无', '會': '会', '過': '过', '時': '时',
    '後': '后', '裡': '里', '並': '并', '僅': '仅', '則': '则',
    '將': '将', '須': '须', '應': '应', '該': '该', '說': '说',
    '請': '请', '讓': '让', '給': '给', '開': '开', '關': '关',
    '頭': '头', '頂': '顶', '麵': '面', '臉': '脸', '腳': '脚'
  };

  const origToSimp = DATA.toSimp;
  DATA.toSimp = function (text) {
    const base = origToSimp(text);
    if (!base) return '';
    let out = '';
    for (let i = 0; i < base.length; i++) {
      out += EXTRA_T2S[base[i]] || base[i];
    }
    return out;
  };

  // =========================================================
  // 新增 18 組清晰向量 SVG（標誌 / 標線 / 儀表 / 交警 8 種手勢）
  // =========================================================
  Object.assign(DATA.SVG_ICONS, {
    // 交通標誌
    sign_rail_guarded: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <polygon points="60,12 110,102 10,102" fill="#facc15" stroke="#0f172a" stroke-width="8" stroke-linejoin="round"/>
      <rect x="33" y="62" width="54" height="6" fill="#0f172a"/>
      <rect x="33" y="80" width="54" height="6" fill="#0f172a"/>
      <rect x="38" y="54" width="6" height="38" fill="#0f172a"/>
      <rect x="50" y="54" width="6" height="38" fill="#0f172a"/>
      <rect x="64" y="54" width="6" height="38" fill="#0f172a"/>
      <rect x="76" y="54" width="6" height="38" fill="#0f172a"/>
    </svg>`,

    sign_rail_unguarded: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <polygon points="60,12 110,102 10,102" fill="#facc15" stroke="#0f172a" stroke-width="8" stroke-linejoin="round"/>
      <rect x="36" y="66" width="46" height="22" rx="3" fill="#0f172a"/>
      <rect x="42" y="52" width="12" height="16" fill="#0f172a"/>
      <rect x="64" y="56" width="16" height="12" fill="#0f172a"/>
      <circle cx="46" cy="91" r="5" fill="#0f172a"/>
      <circle cx="60" cy="91" r="5" fill="#0f172a"/>
      <circle cx="74" cy="91" r="5" fill="#0f172a"/>
      <path d="M48,48 Q54,40 62,44 Q68,38 76,42" fill="none" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
    </svg>`,

    sign_roundabout: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="50" fill="#2563eb"/>
      <path d="M60,24 A36,36 0 0,0 28,74" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>
      <polygon points="20,66 36,68 27,84" fill="#ffffff"/>
      <path d="M36,88 A36,36 0 0,0 94,70" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>
      <polygon points="86,74 102,75 95,58" fill="#ffffff"/>
      <path d="M90,46 A36,36 0 0,0 64,24" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/>
      <polygon points="70,15 70,32 54,24" fill="#ffffff"/>
    </svg>`,

    sign_no_left: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="47" fill="#ffffff" stroke="#dc2626" stroke-width="11"/>
      <path d="M72,88 L72,54 Q72,44 62,44 L44,44" fill="none" stroke="#0f172a" stroke-width="10" stroke-linecap="round"/>
      <polygon points="48,32 48,56 28,44" fill="#0f172a"/>
      <line x1="26" y1="26" x2="94" y2="94" stroke="#dc2626" stroke-width="10"/>
    </svg>`,

    sign_crosswalk: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="12" width="96" height="96" rx="10" fill="#2563eb"/>
      <polygon points="60,22 98,96 22,96" fill="#ffffff"/>
      <circle cx="60" cy="46" r="6" fill="#0f172a"/>
      <path d="M60,54 L58,72 M60,58 L49,66 M60,58 L71,64 M58,72 L50,86 M58,72 L68,86" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>
      <rect x="34" y="88" width="12" height="4" fill="#0f172a"/>
      <rect x="54" y="88" width="12" height="4" fill="#0f172a"/>
      <rect x="74" y="88" width="12" height="4" fill="#0f172a"/>
    </svg>`,

    sign_turn_both: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <polygon points="60,12 110,102 10,102" fill="#facc15" stroke="#0f172a" stroke-width="8" stroke-linejoin="round"/>
      <path d="M56,92 L56,82 C56,74 72,74 72,66 C72,58 48,58 48,50 L48,44" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/>
      <polygon points="38,48 58,48 48,32" fill="#0f172a"/>
    </svg>`,

    // 地面標線
    mark_yellow_double: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="104" height="104" rx="14" fill="#334155"/>
      <rect x="50" y="14" width="7" height="92" fill="#facc15"/>
      <rect x="63" y="14" width="7" height="92" fill="#facc15"/>
      <path d="M30,86 L30,42" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
      <polygon points="22,46 38,46 30,32" fill="#ffffff"/>
      <path d="M90,34 L90,78" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
      <polygon points="82,74 98,74 90,88" fill="#ffffff"/>
    </svg>`,

    mark_yellow_dash_solid: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="104" height="104" rx="14" fill="#334155"/>
      <rect x="50" y="14" width="7" height="92" fill="#facc15"/>
      <line x1="66" y1="18" x2="66" y2="104" stroke="#facc15" stroke-width="7" stroke-dasharray="16 12"/>
      <path d="M88,82 Q88,60 72,54" fill="none" stroke="#4ade80" stroke-width="5" stroke-linecap="round"/>
      <polygon points="74,46 72,62 60,52" fill="#4ade80"/>
    </svg>`,

    mark_tidal: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="104" height="104" rx="14" fill="#334155"/>
      <line x1="34" y1="14" x2="34" y2="106" stroke="#facc15" stroke-width="5" stroke-dasharray="14 10"/>
      <line x1="42" y1="14" x2="42" y2="106" stroke="#facc15" stroke-width="5" stroke-dasharray="14 10"/>
      <line x1="78" y1="14" x2="78" y2="106" stroke="#facc15" stroke-width="5" stroke-dasharray="14 10"/>
      <line x1="86" y1="14" x2="86" y2="106" stroke="#facc15" stroke-width="5" stroke-dasharray="14 10"/>
      <path d="M60,36 L60,84" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
      <polygon points="52,42 68,42 60,28" fill="#ffffff"/>
      <polygon points="52,78 68,78 60,92" fill="#ffffff"/>
    </svg>`,

    // 車內按鍵與儀表燈
    dash_rear_fog: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="104" height="104" rx="18" fill="#0f172a"/>
      <path d="M56,36 C36,36 25,46 25,60 C25,74 36,84 56,84 Z" fill="none" stroke="#f59e0b" stroke-width="6"/>
      <line x1="66" y1="45" x2="96" y2="45" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
      <line x1="66" y1="60" x2="96" y2="60" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
      <line x1="66" y1="75" x2="96" y2="75" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
      <path d="M80,36 Q87,48 80,60 T80,86" fill="none" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
    </svg>`,

    dash_defog_front: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="104" height="104" rx="18" fill="#0f172a"/>
      <path d="M24,42 Q60,28 96,42 L84,82 Q60,72 36,82 Z" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linejoin="round"/>
      <path d="M44,88 Q38,74 44,62 T44,48" fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M60,88 Q54,74 60,62 T60,48" fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M76,88 Q70,74 76,62 T76,48" fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>
    </svg>`,

    dash_defog_rear: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="104" height="104" rx="18" fill="#0f172a"/>
      <rect x="26" y="38" width="68" height="44" rx="4" fill="none" stroke="#f59e0b" stroke-width="6"/>
      <path d="M44,90 Q38,74 44,60 T44,44" fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M60,90 Q54,74 60,60 T60,44" fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M76,90 Q70,74 76,60 T76,44" fill="none" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>
    </svg>`,

    dash_airbag: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="104" height="104" rx="18" fill="#0f172a"/>
      <circle cx="72" cy="36" r="8" fill="#ef4444"/>
      <path d="M72,48 L66,76 L46,76 L42,92" fill="none" stroke="#ef4444" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="42" cy="52" r="15" fill="none" stroke="#ef4444" stroke-width="5"/>
    </svg>`,

    dash_tpms: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="104" height="104" rx="18" fill="#0f172a"/>
      <path d="M36,34 C22,48 24,78 40,86 L80,86 C96,78 98,48 84,34" fill="none" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
      <line x1="40" y1="86" x2="40" y2="94" stroke="#f59e0b" stroke-width="5"/>
      <line x1="53" y1="86" x2="53" y2="94" stroke="#f59e0b" stroke-width="5"/>
      <line x1="67" y1="86" x2="67" y2="94" stroke="#f59e0b" stroke-width="5"/>
      <line x1="80" y1="86" x2="80" y2="94" stroke="#f59e0b" stroke-width="5"/>
      <line x1="60" y1="42" x2="60" y2="66" stroke="#f59e0b" stroke-width="7" stroke-linecap="round"/>
      <circle cx="60" cy="76" r="4" fill="#f59e0b"/>
    </svg>`,

    dash_coolant: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="104" height="104" rx="18" fill="#0f172a"/>
      <line x1="60" y1="26" x2="60" y2="68" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
      <circle cx="60" cy="72" r="8" fill="#ef4444"/>
      <line x1="60" y1="36" x2="72" y2="36" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
      <line x1="60" y1="46" x2="72" y2="46" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
      <line x1="60" y1="56" x2="72" y2="56" stroke="#ef4444" stroke-width="4" stroke-linecap="round"/>
      <path d="M24,84 Q34,76 44,84 T64,84 T84,84 T96,84" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>
      <path d="M24,96 Q34,88 44,96 T64,96 T84,96 T96,96" fill="none" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>
    </svg>`,

    dash_brake: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="8" y="8" width="104" height="104" rx="18" fill="#0f172a"/>
      <circle cx="60" cy="60" r="28" fill="none" stroke="#ef4444" stroke-width="6"/>
      <path d="M24,38 A40,40 0 0,0 24,82" fill="none" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
      <path d="M96,38 A40,40 0 0,1 96,82" fill="none" stroke="#ef4444" stroke-width="6" stroke-linecap="round"/>
      <line x1="60" y1="44" x2="60" y2="64" stroke="#ef4444" stroke-width="7" stroke-linecap="round"/>
      <circle cx="60" cy="74" r="4" fill="#ef4444"/>
    </svg>`,

    // 交警 8 種手勢示意圖（正面面對交警視角：圖右側為交警左手，圖左側為交警右手）
    police_stop: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="108" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
      <circle cx="56" cy="38" r="10" fill="#1e3a8a"/>
      <rect x="44" y="50" width="24" height="36" rx="6" fill="#1e3a8a"/>
      <line x1="48" y1="86" x2="48" y2="106" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="64" y1="86" x2="64" y2="106" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="44" y1="56" x2="36" y2="82" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="68" y1="54" x2="78" y2="20" stroke="#dc2626" stroke-width="8" stroke-linecap="round"/>
      <circle cx="79" cy="18" r="6" fill="#dc2626"/>
      <text x="60" y="112" text-anchor="middle" fill="#0369a1" font-size="10" font-weight="800">左臂過頭頂·掌心向前</text>
    </svg>`,

    police_straight: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="108" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
      <circle cx="60" cy="34" r="10" fill="#1e3a8a"/>
      <rect x="48" y="46" width="24" height="36" rx="6" fill="#1e3a8a"/>
      <line x1="52" y1="82" x2="52" y2="102" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="68" y1="82" x2="68" y2="102" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="72" y1="54" x2="104" y2="54" stroke="#2563eb" stroke-width="8" stroke-linecap="round"/>
      <line x1="48" y1="54" x2="16" y2="54" stroke="#2563eb" stroke-width="8" stroke-linecap="round"/>
      <path d="M22,42 Q34,34 46,44" fill="none" stroke="#dc2626" stroke-width="3.5" stroke-dasharray="4 3"/>
      <text x="60" y="112" text-anchor="middle" fill="#0369a1" font-size="10" font-weight="800">雙臂平伸·右臂屈擺</text>
    </svg>`,

    police_left: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="108" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
      <circle cx="60" cy="34" r="10" fill="#1e3a8a"/>
      <rect x="48" y="46" width="24" height="36" rx="6" fill="#1e3a8a"/>
      <line x1="52" y1="82" x2="52" y2="102" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="68" y1="82" x2="68" y2="102" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="48" y1="54" x2="20" y2="54" stroke="#dc2626" stroke-width="8" stroke-linecap="round"/>
      <line x1="72" y1="56" x2="94" y2="74" stroke="#2563eb" stroke-width="8" stroke-linecap="round"/>
      <path d="M98,66 Q88,82 74,78" fill="none" stroke="#2563eb" stroke-width="3.5"/>
      <text x="60" y="112" text-anchor="middle" fill="#0369a1" font-size="10" font-weight="800">右臂平伸·左手下擺</text>
    </svg>`,

    police_left_wait: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="108" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
      <circle cx="54" cy="34" r="10" fill="#1e3a8a"/>
      <rect x="42" y="46" width="24" height="36" rx="6" fill="#1e3a8a"/>
      <line x1="46" y1="82" x2="46" y2="102" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="62" y1="82" x2="62" y2="102" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="42" y1="54" x2="34" y2="78" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="66" y1="56" x2="98" y2="72" stroke="#2563eb" stroke-width="8" stroke-linecap="round"/>
      <path d="M100,58 L100,84" stroke="#dc2626" stroke-width="3.5" stroke-dasharray="4 3"/>
      <text x="60" y="112" text-anchor="middle" fill="#0369a1" font-size="10" font-weight="800">單左手斜下·上下擺動</text>
    </svg>`,

    police_right: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="108" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
      <circle cx="60" cy="34" r="10" fill="#1e3a8a"/>
      <rect x="48" y="46" width="24" height="36" rx="6" fill="#1e3a8a"/>
      <line x1="52" y1="82" x2="52" y2="102" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="68" y1="82" x2="68" y2="102" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="72" y1="54" x2="100" y2="54" stroke="#dc2626" stroke-width="8" stroke-linecap="round"/>
      <line x1="48" y1="56" x2="26" y2="74" stroke="#2563eb" stroke-width="8" stroke-linecap="round"/>
      <path d="M22,66 Q32,82 46,78" fill="none" stroke="#2563eb" stroke-width="3.5"/>
      <text x="60" y="112" text-anchor="middle" fill="#0369a1" font-size="10" font-weight="800">左臂平伸·右手下擺</text>
    </svg>`,

    police_lane: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="108" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
      <circle cx="62" cy="34" r="10" fill="#1e3a8a"/>
      <rect x="50" y="46" width="24" height="36" rx="6" fill="#1e3a8a"/>
      <line x1="54" y1="82" x2="54" y2="102" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="70" y1="82" x2="70" y2="102" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="74" y1="54" x2="82" y2="78" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="50" y1="54" x2="20" y2="54" stroke="#2563eb" stroke-width="8" stroke-linecap="round"/>
      <path d="M20,42 L44,42" stroke="#dc2626" stroke-width="3.5"/>
      <polygon points="40,36 40,48 50,42" fill="#dc2626"/>
      <text x="60" y="112" text-anchor="middle" fill="#0369a1" font-size="10" font-weight="800">單右手平伸·向左擺動</text>
    </svg>`,

    police_slow: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="108" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
      <circle cx="64" cy="34" r="10" fill="#1e3a8a"/>
      <rect x="52" y="46" width="24" height="36" rx="6" fill="#1e3a8a"/>
      <line x1="56" y1="82" x2="56" y2="102" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="72" y1="82" x2="72" y2="102" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="76" y1="54" x2="84" y2="78" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="52" y1="56" x2="20" y2="56" stroke="#2563eb" stroke-width="8" stroke-linecap="round"/>
      <path d="M22,42 L22,72" stroke="#dc2626" stroke-width="3.5" stroke-dasharray="4 3"/>
      <polygon points="16,66 28,66 22,76" fill="#dc2626"/>
      <text x="60" y="112" text-anchor="middle" fill="#0369a1" font-size="10" font-weight="800">單右手掌心向下·下壓</text>
    </svg>`,

    police_pullover: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="6" width="108" height="108" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>
      <circle cx="60" cy="38" r="10" fill="#1e3a8a"/>
      <rect x="48" y="50" width="24" height="34" rx="6" fill="#1e3a8a"/>
      <line x1="52" y1="84" x2="52" y2="102" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="68" y1="84" x2="68" y2="102" stroke="#1e3a8a" stroke-width="7" stroke-linecap="round"/>
      <line x1="72" y1="54" x2="84" y2="20" stroke="#dc2626" stroke-width="8" stroke-linecap="round"/>
      <line x1="48" y1="56" x2="22" y2="78" stroke="#2563eb" stroke-width="8" stroke-linecap="round"/>
      <path d="M18,70 Q34,88 52,82" fill="none" stroke="#2563eb" stroke-width="3.5"/>
      <text x="60" y="112" text-anchor="middle" fill="#0369a1" font-size="10" font-weight="800">左手高舉＋右手下擺</text>
    </svg>`
  });

  // =========================================================
  // 新增 3 堂零基礎進階必修課 (L7 ~ L9)
  // =========================================================
  DATA.LESSONS.push(
    {
      id: 'L7',
      title: '第 7 課：汽車英文縮寫與車內按鍵／儀表符號',
      badge: '高頻失分區',
      summary: '考場必出 3~5 題汽車英文縮寫！用中文字母聯想法 3 分鐘全記熟。',
      body: `
        <div class="callout warn">
          <div class="callout-title">為什麼新手最怕這類題？</div>
          很多題目只給你 3 個英文字母（例如 <b>AEB、FCW、LDW、BSD</b>），問你是什麼輔助駕駛系統。其實拆開字首超好記！
        </div>
        <table class="lesson-table">
          <thead><tr><th>英文縮寫</th><th>標準中文名稱</th><th>白話聯想秒記</th></tr></thead>
          <tbody>
            <tr><td><b>ABS</b></td><td>防抱死制動系統</td><td>防止急煞車輪鎖死打滑</td></tr>
            <tr><td><b>EBD</b></td><td>電子制動力分配系統</td><td>D = 分配（Distribute），分配四輪煞車力</td></tr>
            <tr><td><b>ESP</b></td><td>車身電子穩定系統</td><td>S = 穩定（Stability），防甩尾側滑</td></tr>
            <tr><td><b>CCS</b></td><td>定速巡航系統</td><td>C = Cruise 巡航（固定速度）</td></tr>
            <tr><td><b>ACC</b></td><td>自適應巡航控制系統</td><td>A = Adaptive 自適應（會自動跟車加減速）</td></tr>
            <tr><td><b>AEB</b></td><td>自動緊急制動系統</td><td>E = Emergency 緊急，B = Brake 煞車</td></tr>
            <tr><td><b>FCW</b></td><td>前方碰撞預警系統</td><td>F = Front 前方，W = Warning 預警</td></tr>
            <tr><td><b>LDW</b></td><td>車道偏離預警系統</td><td>L = Lane 車道，W = Warning 偏離預警</td></tr>
            <tr><td><b>BSD</b></td><td>盲點監測系統</td><td>B = Blind 盲區，提醒側後方來車</td></tr>
            <tr><td><b>ALC</b></td><td>自動變道輔助系統</td><td>A = Auto 自動，L = Lane 車道，C = Change 變道</td></tr>
            <tr><td><b>TMC</b></td><td>實時交通訊息系統</td><td>T = Traffic 交通訊息</td></tr>
            <tr><td><b>RSA</b></td><td>交通標誌識別系統</td><td>R = Road Sign 標誌識別</td></tr>
          </tbody>
        </table>
        <h4>車內高頻按鍵與報警燈一眼分清</h4>
        <ul class="lesson-list">
          <li><b>扇形弧線＋三條波浪</b> ＝ <b>前</b>擋風玻璃除霧；<b>長方形＋三條波浪</b> ＝ <b>後</b>擋風玻璃除霧（前扇後長）。</li>
          <li><b>胎壓燈（輪胎截面＋驚嘆號）</b> ＝ 輪胎氣壓異常；<b>紅油壺</b> ＝ 機油報警；<b>紅溫度計＋水波</b> ＝ 水溫/冷卻液溫度過高。</li>
          <li><b>小人前面一個大氣球</b> ＝ 安全氣囊（SRS）故障燈。</li>
        </ul>
      `
    },
    {
      id: 'L8',
      title: '第 8 課：交警 8 種指揮手勢・看「手往哪擺」秒辨認',
      badge: '圖題必備',
      summary: '不用死背長串動作描述！記住「高舉＝停、雙平＝直、下擺看哪手」，8 個手勢一秒分清。',
      body: `
        <div class="callout good">
          <div class="callout-title">交警手勢兩條核心鐵律</div>
          1. 現場交警指揮權威最大：<b>交警手勢 ＞ 紅綠燈 ＞ 標誌標線</b>。<br/>
          2. 判斷左右轉看「<b>上面那隻直伸的手</b>」還是「<b>下方擺動的手</b>」：<b>交警左手在下方擺＝左轉；交警右手在下方擺＝右轉！</b>
        </div>
        <table class="lesson-table">
          <thead><tr><th>手勢名稱</th><th>最明顯的動作特徵</th><th>一秒辨認口訣</th></tr></thead>
          <tbody>
            <tr><td><b>1. 停止信號</b></td><td>單獨左臂高舉過頭頂，掌心向前</td><td>一手舉高高＝立刻停</td></tr>
            <tr><td><b>2. 示意靠邊停車</b></td><td>左臂高舉過頭頂 <b>＋</b> 右手在下方左右擺動</td><td>舉高叫停＋下方揮手＝靠邊停</td></tr>
            <tr><td><b>3. 直行信號</b></td><td>兩臂同時向兩側水平伸直，右臂屈肘擺動</td><td>雙臂攤平＝請直行</td></tr>
            <tr><td><b>4. 左轉彎信號</b></td><td>右臂向前平伸，<b>左手在下方</b>擺動</td><td>左手下擺＝左轉彎</td></tr>
            <tr><td><b>5. 右轉彎信號</b></td><td>左臂向前平伸，<b>右手在下方</b>擺動</td><td>右手下擺＝右轉彎</td></tr>
            <tr><td><b>6. 左轉彎待轉</b></td><td>只有<b>左手</b>向左下方斜伸，上下擺動</td><td>單左手斜下上下拍＝左轉待轉</td></tr>
            <tr><td><b>7. 減速慢行</b></td><td>只有<b>右手</b>向右前方平伸，掌心向下上下按壓</td><td>單右手往下壓＝壓低車速（減速慢行）</td></tr>
            <tr><td><b>8. 變道信號</b></td><td>只有<b>右手</b>向前平伸，掌心向左，左右橫向擺動</td><td>單右手橫著揮＝請變道</td></tr>
          </tbody>
        </table>
      `
    },
    {
      id: 'L9',
      title: '第 9 課：罰款金額、扣車／扣證與刑事責任（酒駕 vs 醉駕）',
      badge: '法規深水區',
      summary: '考題常問罰多少錢、扣車還是扣證、什麼叫危險駕駛罪？一頁口訣全打包。',
      body: `
        <h4>1. 酒駕 vs 醉駕（必考分界線：20 / 80）</h4>
        <table class="lesson-table">
          <thead><tr><th>分類</th><th>血液酒精含量</th><th>法律處罰</th></tr></thead>
          <tbody>
            <tr><td><b>飲酒駕駛（酒駕）</b></td><td>≥ <b>20</b> mg/100ml 且 &lt; 80</td><td><b>首次</b>：記 12 分、暫扣駕照 6 個月、罰 <b>1000～2000 元</b>。<br/><b>二次酒駕</b>：<b>10 日以下拘留</b>、罰 1000～2000 元、<b>吊銷駕照</b>。</td></tr>
            <tr><td><b>醉酒駕駛（醉駕）</b></td><td>≥ <b>80</b> mg/100ml</td><td>構成<b>危險駕駛罪</b>（刑事犯罪！處拘役並罰金），吊銷駕照且 <b>5 年</b>內不得重考（營運車 10 年）。</td></tr>
          </tbody>
        </table>
        <h4>2. 罰款區間與拘留速記</h4>
        <ul class="lesson-list">
          <li><b>20～200 元（輕微違規）</b>：不貼實習標誌、補證後繼續用舊證、逾期未報廢小雜項、違反一般停車/通行規定。</li>
          <li><b>200～500 元</b>：逾期不參加審驗仍開車。</li>
          <li><b>200～2000 元（嚴重違法）</b>：無證駕駛（可併處 15 日以下拘留）、把車借給無證人開（可吊銷駕照）、肇事逃逸未構成犯罪（可併處 15 日以下拘留）、開拼裝/報廢車（吊銷駕照）。</li>
          <li><b>2000～5000 元（偽造假牌假證）</b>：偽造/變造或使用偽造號牌、行駛證、駕駛證（收繳＋扣車＋15 日以下拘留）。</li>
        </ul>
        <h4>3. 扣車 vs 刑責兩大罪名</h4>
        <ul class="lesson-list">
          <li><b>扣留機動車（5 種常見）</b>：沒掛車牌、沒放檢驗標誌、沒放保險標誌、沒隨車帶行駛證/駕駛證、使用偽造/變造證牌。</li>
          <li><b>危險駕駛罪（處拘役並罰金）</b>：醉酒駕駛、追逐競駛情節惡劣、校車/客車嚴重超員或嚴重超速、違規運輸危化品。</li>
          <li><b>交通肇事罪（處有期徒刑）</b>：致人重傷/死亡或重大財產損失 → <b>3 年以下</b>；肇事後逃逸 → <b>3～7 年</b>；因逃逸致人死亡 → <b>7 年以上</b>！</li>
        </ul>
      `
    }
  );

  // =========================================================
  // 新增 18 張認圖翻牌閃卡（總計 35 張）
  // =========================================================
  DATA.FLASHCARDS.push(
    { id: 'c18', cat: '警告標誌', svg: 'sign_rail_guarded', name: '有人看守鐵路道口', tip: '黃三角裡面是「柵欄」：有柵欄代表有人放下欄桿看守！' },
    { id: 'c19', cat: '警告標誌', svg: 'sign_rail_unguarded', name: '無人看守鐵路道口', tip: '黃三角裡面是「火車頭」：沒人看守，直接畫火車提醒你一停二看三通過！' },
    { id: 'c20', cat: '指示標誌', svg: 'sign_roundabout', name: '環島行駛', tip: '藍底三個逆時針箭頭圍成圈：進環島須逆時針行駛，讓已在環島內的車輛先行，出環島開右轉燈。' },
    { id: 'c21', cat: '禁令標誌', svg: 'sign_no_left', name: '禁止向左轉彎', tip: '重要考點：看到「禁止左轉」標誌時，同時也「禁止掉頭」！' },
    { id: 'c22', cat: '指示標誌', svg: 'sign_crosswalk', name: '人行橫道（指示標誌）', tip: '藍底白三角黑行人（方形）：表示此處就是人行橫道（對比黃底正三角是「注意行人」警告標誌）。' },
    { id: 'c23', cat: '警告標誌', svg: 'sign_turn_both', name: '連續彎路', tip: '黃三角裡一條 S 型多彎箭頭（3 個以上連續彎）：提醒前方有多個連續急彎，需減速慢行。' },
    { id: 'c24', cat: '地面標線', svg: 'mark_yellow_double', name: '雙黃實線', tip: '分隔對向車道，嚴禁任何情況下壓線、越線超車、左轉或掉頭。' },
    { id: 'c25', cat: '地面標線', svg: 'mark_yellow_dash_solid', name: '黃色虛實線', tip: '虛線那一側允許越線超車、左轉或掉頭；實線那一側嚴禁越線！' },
    { id: 'c26', cat: '地面標線', svg: 'mark_tidal', name: '潮汐車道線', tip: '兩條並排的「雙黃虛線」夾著的車道：會隨早晚高峰車流方向改變行駛方向，須看上方指示燈通行。' },
    { id: 'c27', cat: '儀表板燈號', svg: 'dash_rear_fog', name: '後霧燈指示燈', tip: '黃色＋光線朝右＋豎波浪線：記住「左前右後，波浪代表霧」！' },
    { id: 'c28', cat: '儀表板燈號', svg: 'dash_defog_front', name: '前擋風玻璃除霧', tip: '「扇形弧面」＋三條向上波浪線：記住「前扇後長」（前擋是扇形，後擋是長方形）。' },
    { id: 'c29', cat: '儀表板燈號', svg: 'dash_defog_rear', name: '後擋風玻璃除霧', tip: '「長方形」＋三條向上波浪線：電熱絲除霧開關（前扇後長）。' },
    { id: 'c30', cat: '儀表板燈號', svg: 'dash_airbag', name: '安全氣囊故障燈', tip: '紅色小人面前一個圓氣球：行駛中常亮代表安全氣囊（SRS）系統故障，需檢修。' },
    { id: 'c31', cat: '儀表板燈號', svg: 'dash_tpms', name: '胎壓監測報警燈（TPMS）', tip: '黃色輪胎截面中間一個驚嘆號：代表某條輪胎氣壓異常（漏氣或胎壓過低/過高），應安全靠邊檢查。' },
    { id: 'c32', cat: '儀表板燈號', svg: 'dash_coolant', name: '冷卻液溫度過高（水溫燈）', tip: '紅色溫度計插在水波裡：俗稱「開鍋」，應立即安全停車，待水溫下降後檢查冷卻液。' },
    { id: 'c33', cat: '儀表板燈號', svg: 'dash_brake', name: '制動系統報警燈', tip: '紅色圓圈內驚嘆號（兩側帶括號）：代表手煞車未完全放下，或煞車油不足／煞車系統故障。' },
    { id: 'c34', cat: '交警手勢', svg: 'police_stop', name: '交警手勢：停止信號', tip: '左臂單獨高舉過頭頂、掌心向前：面對交警的車輛一律停車等待。' },
    { id: 'c35', cat: '交警手勢', svg: 'police_pullover', name: '交警手勢：示意靠邊停車', tip: '左臂高舉過頭頂（先叫停）＋右手在下方擺動（示意往邊上靠）：兩手並用＝靠邊停車！' }
  );

  // =========================================================
  // 擴充題庫分類（總計 9 大類）
  // =========================================================
  DATA.CATEGORIES.push(
    { id: 'abbr', name: '英文縮寫與按鍵' },
    { id: 'police', name: '交警手勢' },
    { id: 'penalty', name: '罰款扣車與刑責' }
  );

  // =========================================================
  // 新增 90 題高頻必考題（ID 66 ~ 155，總題庫擴充至 155 題）
  // =========================================================
  DATA.QUESTIONS.push(
    // --- 英文縮寫與車內按鍵 (abbr: 66~83) ---
    {
      id: 66, cat: 'abbr', type: 'mc',
      q: '機動車防抱死制動系統的英文縮寫是什麼？',
      options: ['ABS', 'ESP', 'EBD', 'ACC'], ans: 0,
      hint: '最經典的煞車防鎖死系統縮寫！',
      explain: 'ABS（Anti-lock Braking System）即防抱死制動系統，能在緊急煞車時防止車輪完全鎖死，保留轉向控制能力。',
      mnemonic: 'ABS ＝ 防抱死制動'
    },
    {
      id: 67, cat: 'abbr', type: 'mc',
      q: '車輛「車身電子穩定系統」的英文縮寫是什麼？',
      options: ['ABS', 'ESP', 'CCS', 'LDW'], ans: 1,
      hint: '關鍵字母 S = Stability（穩定）！',
      explain: 'ESP（Electronic Stability Program）即車身電子穩定系統，可防止車輛急轉彎或濕滑路面發生側滑甩尾。',
      mnemonic: 'ESP（S=穩定）＝ 車身電子穩定系統'
    },
    {
      id: 68, cat: 'abbr', type: 'mc',
      q: '車輛「自適應巡航控制系統」的英文縮寫是什麼？',
      options: ['CCS', 'ACC', 'ALC', 'AEB'], ans: 1,
      hint: '比定速巡航（CCS）多了 Adaptive（自適應）的 A！',
      explain: 'ACC（Adaptive Cruise Control）即自適應巡航控制系統，可根據前車速度自動加減速保持車距。',
      mnemonic: 'ACC（A=自適應）＝ 自適應巡航；CCS＝定速巡航'
    },
    {
      id: 69, cat: 'abbr', type: 'mc',
      q: '車輛「自動緊急制動系統」（主動煞車）的英文縮寫是什麼？',
      options: ['ABS', 'EBD', 'AEB', 'BSD'], ans: 2,
      hint: 'A = Auto（自動）、E = Emergency（緊急）、B = Brake（制動）！',
      explain: 'AEB（Autonomous Emergency Braking）即自動緊急制動系統，偵測到碰撞風險時會自動介入緊急煞車。',
      mnemonic: 'AEB ＝ 自動緊急制動（主動煞車）'
    },
    {
      id: 70, cat: 'abbr', type: 'mc',
      q: '英文縮寫「FCW」代表哪種駕駛輔助系統？',
      options: ['車道偏離預警系統', '前方碰撞預警系統', '盲點監測系統', '自動變道輔助系統'], ans: 1,
      hint: 'F = Forward（前方）、C = Collision（碰撞）、W = Warning（預警）。',
      explain: 'FCW（Forward Collision Warning）即前方碰撞預警系統，提醒駕駛人與前車距離過近可能發生追尾。',
      mnemonic: 'FCW（F=前方，W=預警）＝ 前方碰撞預警'
    },
    {
      id: 71, cat: 'abbr', type: 'mc',
      q: '英文縮寫「LDW」代表哪種安全輔助系統？',
      options: ['車道偏離預警系統', '交通標誌識別系統', '實時交通訊息系統', '車身穩定系統'], ans: 0,
      hint: 'L = Lane（車道）、D = Departure（偏離）、W = Warning（預警）。',
      explain: 'LDW（Lane Departure Warning）即車道偏離預警系統，未打轉向燈偏離車道時發出聲光或方向盤震動提醒。',
      mnemonic: 'LDW（L=車道，W=預警）＝ 車道偏離預警'
    },
    {
      id: 72, cat: 'abbr', type: 'mc',
      q: '英文縮寫「BSD」表示哪一項車輛安全系統？',
      options: ['電子制動力分配系統', '盲點監測系統', '防抱死制動系統', '自動泊車系統'], ans: 1,
      hint: 'B = Blind（盲區）、S = Spot（點）！',
      explain: 'BSD（Blind Spot Detection）即盲點監測系統，變道時監測後視鏡盲區內是否有來車並發出警示。',
      mnemonic: 'BSD（B=盲區）＝ 盲點監測系統'
    },
    {
      id: 73, cat: 'abbr', type: 'mc',
      q: '車輛「電子制動力分配系統」的英文縮寫是什麼？',
      options: ['EBD', 'ESP', 'AEB', 'TMC'], ans: 0,
      hint: 'B = Brake（制動），D = Distribution（分配）！',
      explain: 'EBD（Electronic Brakeforce Distribution）即電子制動力分配系統，輔助 ABS 平衡四個車輪的制動力。',
      mnemonic: 'EBD（D=分配）＝ 電子制動力分配'
    },
    {
      id: 74, cat: 'abbr', type: 'mc',
      q: '車輛「定速巡航系統」的英文縮寫是什麼？',
      options: ['ACC', 'CCS', 'ALC', 'GPS'], ans: 1,
      hint: 'CC = Cruise Control（巡航控制），沒有自適應的 A！',
      explain: 'CCS（Cruise Control System）即定速巡航系統，開啟後車輛按設定速度勻速行駛（不會自動跟車減速）。',
      mnemonic: 'CCS ＝ 定速巡航；ACC ＝ 自適應巡航'
    },
    {
      id: 75, cat: 'abbr', type: 'mc',
      q: '車載系統中的英文縮寫「TMC」代表什麼？',
      options: ['交通標誌識別系統', '實時交通訊息系統', '胎壓監測系統', '自動變道輔助系統'], ans: 1,
      hint: 'T = Traffic（交通）、M = Message（訊息）！',
      explain: 'TMC（Traffic Message Channel）即實時交通訊息頻道/系統，用於接收即時路況與擁堵資訊。',
      mnemonic: 'TMC（Traffic Message）＝ 實時交通訊息'
    },
    {
      id: 76, cat: 'abbr', type: 'mc',
      q: '英文縮寫「ALC」代表哪種輔助駕駛功能？',
      options: ['自動變道輔助系統', '防抱死制動系統', '自動緊急制動系統', '自適應巡航系統'], ans: 0,
      hint: 'A = Auto（自動）、L = Lane（車道）、C = Change（變換）！',
      explain: 'ALC（Auto Lane Change）即自動變道輔助系統，在符合安全條件下協助車輛切換車道。',
      mnemonic: 'ALC（Auto Lane Change）＝ 自動變道輔助'
    },
    {
      id: 77, cat: 'abbr', type: 'mc',
      q: '英文縮寫「GPS」在車載導航中代表什麼？',
      options: ['車身電子穩定系統', '全球定位系統', '交通標誌識別系統', '實時路況系統'], ans: 1,
      hint: '大家最熟悉的衛星定位縮寫！',
      explain: 'GPS（Global Positioning System）即全球定位系統。',
      mnemonic: 'GPS ＝ 全球定位系統'
    },
    {
      id: 78, cat: 'abbr', type: 'mc',
      q: '英文縮寫「RSA」在輔助駕駛中代表什麼系統？',
      options: ['交通標誌識別系統', '盲點監測系統', '車道保持系統', '定速巡航系統'], ans: 0,
      hint: 'R = Road（道路）、S = Sign（標誌）！',
      explain: 'RSA（Road Sign Assist）即交通標誌識別系統，透過攝影機辨識限速牌等標誌並顯示在儀表板上。',
      mnemonic: 'RSA（Road Sign）＝ 交通標誌識別'
    },
    {
      id: 79, cat: 'abbr', type: 'mc', svg: 'dash_defog_front',
      q: '車內中控台這個「扇形＋向上波浪線」的按鈕代表什麼功能？',
      options: ['後擋風玻璃除霧', '前擋風玻璃除霧', '空調內循環', '座椅加熱'], ans: 1,
      hint: '口訣：「前扇後長」——扇形是前擋，長方形是後擋！',
      explain: '扇形代表有弧度的前擋風玻璃，波浪箭頭代表熱風除霧，此鍵為「前擋風玻璃除霧器開關」。',
      mnemonic: '前扇後長：扇形＝前擋除霧'
    },
    {
      id: 80, cat: 'abbr', type: 'mc', svg: 'dash_defog_rear',
      q: '車內中控台這個「長方形＋向上波浪線」的按鈕代表什麼功能？',
      options: ['前擋風玻璃除霧', '後擋風玻璃除霧', '前霧燈開關', '危險報警閃光燈'], ans: 1,
      hint: '口訣：「前扇後長」——長方形對應哪一塊玻璃？',
      explain: '長方形加上三條波浪線代表「後擋風玻璃除霧／除霜器開關」。',
      mnemonic: '前扇後長：長方形＝後擋除霧'
    },
    {
      id: 81, cat: 'abbr', type: 'mc', svg: 'dash_airbag',
      q: '行車中儀表板上亮起這個紅色圖示，代表車輛哪個系統出現故障？',
      options: ['安全帶未繫提醒', '安全氣囊系統故障', '引擎蓋未關', '車門未關'], ans: 1,
      hint: '小人面前有一個大圓球！',
      explain: '此為安全氣囊（SRS）故障指示燈。行駛中常亮表示安全氣囊系統存在故障，碰撞時可能無法彈出，應儘速檢修。',
      mnemonic: '小人面前大氣球＝安全氣囊故障'
    },
    {
      id: 82, cat: 'abbr', type: 'mc', svg: 'dash_tpms',
      q: '行駛中儀表板上這個黃色「括號輪胎＋驚嘆號」燈亮起時，表示什麼？',
      options: ['制動系統故障', 'ABS 故障', '輪胎氣壓異常', '冷卻液不足'], ans: 2,
      hint: '外框長得像一條扁掉的輪胎剖面，底下還有胎紋！',
      explain: '這是胎壓監測報警燈（TPMS），亮起表示輪胎氣壓過低、過高或漏氣，應減速靠邊檢查輪胎。',
      mnemonic: '輪胎剖面驚嘆號＝胎壓異常'
    },
    {
      id: 83, cat: 'abbr', type: 'mc', svg: 'dash_coolant',
      q: '儀表板上這個紅色「溫度計＋水波」警示燈亮起，表示什麼？',
      options: ['機油壓力過低', '發動機冷卻液溫度過高', '玻璃水不足', '電瓶虧電'], ans: 1,
      hint: '上面是一支溫度計，下面是水波紋！',
      explain: '這是發動機冷卻液溫度（水溫）過高報警燈，俗稱水箱開鍋，應立即安全靠邊停車降溫檢查。',
      mnemonic: '紅溫度計插水裡＝冷卻液溫度過高'
    },

    // --- 交警手勢 (police: 84~93) ---
    {
      id: 84, cat: 'police', type: 'mc', svg: 'police_stop',
      q: '圖中交通警察（左臂單獨高舉過頭頂，掌心向前）發出的是什麼信號？',
      options: ['直行信號', '停止信號', '左轉彎待轉信號', '示意靠邊停車信號'], ans: 1,
      hint: '只有左手舉高高過頭頂，另一隻手自然下垂！',
      explain: '交警左臂向前上方直伸、掌心向前，不准前方車輛通行，為「停止信號」。',
      mnemonic: '單手舉高過頭頂＝停止信號'
    },
    {
      id: 85, cat: 'police', type: 'mc', svg: 'police_straight',
      q: '圖中交通警察（雙臂向兩側平伸，右臂屈肘擺動）發出的是什麼信號？',
      options: ['直行信號', '變道信號', '減速慢行信號', '右轉彎信號'], ans: 0,
      hint: '兩隻手臂像一條直線一樣平伸出去！',
      explain: '交警左臂向左平伸、右臂向右平伸並向左平擺，准許左右兩方直行車輛通行，為「直行信號」。',
      mnemonic: '雙臂攤平＝直行信號'
    },
    {
      id: 86, cat: 'police', type: 'mc', svg: 'police_left',
      q: '圖中交通警察（右臂向前平伸，左手在下方擺動）發出的是什麼信號？',
      options: ['右轉彎信號', '左轉彎信號', '左轉彎待轉信號', '變道信號'], ans: 1,
      hint: '看下面在擺動的是交警的哪一隻手：左手下擺＝？',
      explain: '右臂向前平伸（擋住直行），左手在下方平擺示意左轉，為「左轉彎信號」。',
      mnemonic: '左手下擺＝左轉彎；右手下擺＝右轉彎'
    },
    {
      id: 87, cat: 'police', type: 'mc', svg: 'police_left_wait',
      q: '圖中交通警察（僅左臂向左下方斜伸，掌心向下上下擺動）發出的是什麼信號？',
      options: ['停止信號', '減速慢行信號', '左轉彎待轉信號', '右轉彎信號'], ans: 2,
      hint: '單獨左手往斜下方壓著擺動（對比單獨右手往下壓才是減速慢行）！',
      explain: '左臂向左下方平伸、掌心向下，左臂與手掌平直向下方擺動，表示「左轉彎待轉信號」，准許左方左轉車輛進入路口待轉區等候。',
      mnemonic: '單左手斜下上下拍＝左轉彎待轉'
    },
    {
      id: 88, cat: 'police', type: 'mc', svg: 'police_right',
      q: '圖中交通警察（左臂向前平伸，右手在下方擺動）發出的是什麼信號？',
      options: ['左轉彎信號', '右轉彎信號', '示意靠邊停車信號', '直行信號'], ans: 1,
      hint: '看下面在擺動的是交警的「右手」！',
      explain: '左臂向前平伸（攔停對向），右手在下方擺動示意右轉，為「右轉彎信號」。',
      mnemonic: '右手下擺＝右轉彎'
    },
    {
      id: 89, cat: 'police', type: 'mc', svg: 'police_lane',
      q: '圖中交通警察（僅右臂向前平伸、掌心向左，並向左擺動）發出的是什麼信號？',
      options: ['減速慢行信號', '變道信號', '停止信號', '直行信號'], ans: 1,
      hint: '單獨右手水平橫著揮動，就像叫你往旁邊車道挪！',
      explain: '右臂向前平伸、掌心向左，右臂向左水平擺動，示意車輛騰空指定車道、減速變更車道，為「變道信號」。',
      mnemonic: '單右手水平橫揮＝變道信號'
    },
    {
      id: 90, cat: 'police', type: 'mc', svg: 'police_slow',
      q: '圖中交通警察（僅右臂向右前方平伸、掌心向下，上下壓動）發出的是什麼信號？',
      options: ['減速慢行信號', '變道信號', '左轉彎待轉信號', '停止信號'], ans: 0,
      hint: '右手掌心朝下，像把車速「往下壓」一樣！',
      explain: '右臂向右前方平伸、掌心向下，上下擺動示意車輛降低車速，為「減速慢行信號」。',
      mnemonic: '單右手掌心向下壓＝減速慢行'
    },
    {
      id: 91, cat: 'police', type: 'mc', svg: 'police_pullover',
      q: '圖中交通警察（左手高舉過頭頂，同時右手向左下方擺動）發出的是什麼信號？',
      options: ['停止信號', '左轉彎信號', '示意車輛靠邊停車信號', '減速慢行信號'], ans: 2,
      hint: '左手高舉叫停 ＋ 右手在下方揮動叫你靠邊！',
      explain: '左手過頭頂掌心向前，右手向右下方平伸並向左下方擺動，表示「示意車輛靠邊停車信號」。',
      mnemonic: '左手舉高＋右手下擺＝靠邊停車'
    },
    {
      id: 92, cat: 'police', type: 'tf',
      q: '當路口交通信號燈為綠燈，但現場交通警察發出停止手勢時，駕駛人應當按照信號燈指示繼續通行。',
      options: ['正確', '錯誤'], ans: 1,
      hint: '交警現場指揮跟紅綠燈衝突時，聽誰的？',
      explain: '道路交通法規定：交通警察的現場指揮優先級最高，與交通信號燈、標誌標線不一致時，必須服從交警指揮。',
      mnemonic: '交警手勢 ＞ 紅綠燈 ＞ 標誌標線'
    },
    {
      id: 93, cat: 'police', type: 'tf',
      q: '交通警察發出左轉彎待轉信號時，左轉彎的車輛應當立即加速通過路口完成左轉。',
      options: ['正確', '錯誤'], ans: 1,
      hint: '注意「待轉」兩個字的意思是「等待左轉」！',
      explain: '「左轉彎待轉信號」是指准許左轉車輛進入路口內的「左轉待轉區」等待放行信號，而非直接加速轉過去。',
      mnemonic: '待轉＝進待轉區等候，不可直接搶行'
    },

    // --- 罰款、扣車、扣證與刑責 (penalty: 94~111) ---
    {
      id: 94, cat: 'penalty', type: 'mc',
      q: '未取得機動車駕駛證（無證駕駛）駕駛機動車的，由公安機關交通管理部門處多少元罰款，並可併處 15 日以下拘留？',
      options: ['20 元以上 200 元以下', '200 元以上 500 元以下', '200 元以上 2000 元以下', '2000 元以上 5000 元以下'], ans: 2,
      hint: '無證駕駛屬於嚴重違法，罰款區間是「200～2000 元」！',
      explain: '未取得駕駛證、駕駛證被吊銷或暫扣期間駕駛機動車的，處 200 元以上 2000 元以下罰款，可以併處 15 日以下拘留。',
      mnemonic: '無證駕駛：罰 200~2000 元，可拘留 15 日以下'
    },
    {
      id: 95, cat: 'penalty', type: 'mc',
      q: '將機動車交由未取得機動車駕駛證或者駕駛證被吊銷、暫扣的人駕駛的，除處 200～2000 元罰款外，還可以併處什麼處罰？',
      options: ['記 3 分', '吊銷機動車駕駛證', '拘留 15 日', '沒收車輛'], ans: 1,
      hint: '把車借給無證的人開，車主自己的駕照可能會保不住！',
      explain: '把機動車交由無證、駕照被吊銷或暫扣者駕駛，對車主/交車人處 200~2000 元罰款，並可以併處吊銷機動車駕駛證。',
      mnemonic: '借車給無證者：罰 200~2000，可吊銷駕照'
    },
    {
      id: 96, cat: 'penalty', type: 'mc',
      q: '飲酒後駕駛普通機動車（首次酒駕）的，處暫扣 6 個月機動車駕駛證，並處多少元罰款？',
      options: ['200 元以上 500 元以下', '500 元以上 1000 元以下', '1000 元以上 2000 元以下', '2000 元以上 5000 元以下'], ans: 2,
      hint: '酒駕罰款是「一千到兩千」！',
      explain: '首次飲酒後駕駛普通機動車：一次記 12 分、暫扣 6 個月駕駛證，並處 1000 元以上 2000 元以下罰款。',
      mnemonic: '首次酒駕：暫扣 6 月，罰 1000~2000 元'
    },
    {
      id: 97, cat: 'penalty', type: 'mc',
      q: '因飲酒後駕駛機動車被處罰，再次飲酒後駕駛機動車（二次酒駕）的，處 10 日以下拘留、1000～2000 元罰款，並對駕駛證作何處理？',
      options: ['暫扣 6 個月', '暫扣 12 個月', '吊銷機動車駕駛證', '記 6 分'], ans: 2,
      hint: '一犯再犯就不再只是暫扣，直接吊銷駕照！',
      explain: '再次飲酒後駕駛機動車：處 10 日以下拘留，並處 1000～2000 元罰款，吊銷機動車駕駛證。',
      mnemonic: '二次酒駕：拘 10 日以下、罰 1000~2000、吊銷駕照'
    },
    {
      id: 98, cat: 'penalty', type: 'mc',
      q: '駕駛人血液中酒精含量大於或等於多少毫克／100 毫升時，屬於「醉酒駕駛機動車」？',
      options: ['20 毫克', '50 毫克', '80 毫克', '100 毫克'], ans: 2,
      hint: '記住兩個數字：20 是酒駕，80 是醉駕！',
      explain: '血液酒精含量 ≥ 20 mg/100ml 且 < 80 mg/100ml 為飲酒駕駛；≥ 80 mg/100ml 即為醉酒駕駛。',
      mnemonic: '20 酒駕，80 醉駕'
    },
    {
      id: 99, cat: 'penalty', type: 'tf',
      q: '駕駛人每 100 毫升血液中酒精含量達到 20 毫克以上、未滿 80 毫克的，屬於飲酒後駕駛機動車。',
      options: ['正確', '錯誤'], ans: 0,
      hint: '對應口訣：20 酒駕、80 醉駕！',
      explain: '標準明確規定：≥ 20 mg/100ml 為飲酒駕駛，≥ 80 mg/100ml 為醉酒駕駛。',
      mnemonic: '20~79 飲酒駕車，≥80 醉酒駕車'
    },
    {
      id: 100, cat: 'penalty', type: 'mc',
      q: '在道路上醉酒駕駛機動車的，依法構成什麼罪名？',
      options: ['交通肇事罪', '危險駕駛罪', '重大責任事故罪', '危害公共安全罪'], ans: 1,
      hint: '還沒撞死人光靠「醉駕」就入刑，叫做「危險駕駛罪」！',
      explain: '《刑法》規定，在道路上醉酒駕駛機動車，構成「危險駕駛罪」，處拘役，並處罰金。',
      mnemonic: '醉駕、飆車競駛＝危險駕駛罪（處拘役）'
    },
    {
      id: 101, cat: 'penalty', type: 'mc',
      q: '在道路上駕駛機動車追逐競駛，情節惡劣的，依法追究什麼刑事責任？',
      options: ['以危險駕駛罪定罪處罰（處拘役，並處罰金）', '僅需行政罰款 200 元', '處 3 年以上有期徒刑', '只扣 6 分不追究刑責'], ans: 0,
      hint: '馬路飆車追逐競駛情節惡劣，跟醉駕同罪！',
      explain: '追逐競駛情節惡劣屬於《刑法》危險駕駛罪的四種情形之一，處拘役並處罰金。',
      mnemonic: '馬路追逐競駛情節惡劣＝危險駕駛罪'
    },
    {
      id: 102, cat: 'penalty', type: 'mc',
      q: '違反交通運輸管理法規，因而發生重大事故，致人重傷、死亡或者使公私財產遭受重大損失的，構成什麼罪？',
      options: ['危險駕駛罪', '交通肇事罪', '過失殺人罪', '擾亂公共秩序罪'], ans: 1,
      hint: '已經造成重大傷亡事故了，這叫「交通肇事罪」！',
      explain: '發生重大事故致人重傷、死亡或重大財產損失，構成「交通肇事罪」，處 3 年以下有期徒刑或者拘役。',
      mnemonic: '出重大傷亡事故＝交通肇事罪（3 年以下）'
    },
    {
      id: 103, cat: 'penalty', type: 'mc',
      q: '違反交通運輸管理法規發生重大事故，因逃逸致人死亡的，處多少年以上有期徒刑？',
      options: ['3 年以上', '5 年以上', '7 年以上', '10 年以上'], ans: 2,
      hint: '交通肇事罪三檔刑期：一般 3 年以下、逃逸 3~7 年、逃逸致死「7 年以上」！',
      explain: '《刑法》第 133 條：一般交通肇事 3 年以下；交通肇事後逃逸處 3 年以上 7 年以下；因逃逸致人死亡處 7 年以上有期徒刑。',
      mnemonic: '肇事 3 以下，逃逸 3 到 7，逃逸致死 7 以上'
    },
    {
      id: 104, cat: 'penalty', type: 'mc',
      q: '偽造、變造或者使用偽造、變造的機動車號牌、行駛證、駕駛證的，除收繳、扣留機動車並處 15 日以下拘留外，還處多少元罰款？',
      options: ['200 元以上 2000 元以下', '1000 元以上 2000 元以下', '2000 元以上 5000 元以下', '5000 元以上 10000 元以下'], ans: 2,
      hint: '假牌假證是金額最高的那一檔罰款！',
      explain: '偽造、變造或使用偽造、變造證牌的，由交管部門收繳、扣留該機動車，處 15 日以下拘留，並處 2000 元以上 5000 元以下罰款。',
      mnemonic: '偽造變造假牌假證：扣車、拘 15 日、罰 2000~5000'
    },
    {
      id: 105, cat: 'penalty', type: 'mc',
      q: '上道路行駛的機動車未懸掛機動車號牌，或者未隨車攜帶行駛證、駕駛證的，交警應當採取什麼強制措施？',
      options: ['直接吊銷駕駛證', '扣留機動車', '現場沒收車輛', '拘留 15 日'], ans: 1,
      hint: '沒牌、沒標誌、沒帶行駛證/駕駛證，交警會先把車暫時扣下！',
      explain: '未懸掛號牌、未放置檢驗合格標誌/保險標誌，或未隨車攜帶行駛證/駕駛證的，公安交管部門應當「扣留機動車」，通知當事人提供相應牌證後退還。',
      mnemonic: '無牌、無標、沒帶兩證 → 扣留機動車'
    },
    {
      id: 106, cat: 'penalty', type: 'mc',
      q: '機動車駕駛人在實習期內駕駛機動車，未按規定粘貼或者懸掛統一式樣實習標誌的，處多少元罰款？',
      options: ['20 元以上 200 元以下', '200 元以上 500 元以下', '500 元以上 1000 元以下', '1000 元以上 2000 元以下'], ans: 0,
      hint: '沒貼實習貼紙屬於最輕微的罰款檔次！',
      explain: '實習期未按規定張貼或懸掛統一式樣實習標誌的，處 20 元以上 200 元以下罰款。',
      mnemonic: '沒貼實習標誌：罰 20~200 元'
    },
    {
      id: 107, cat: 'penalty', type: 'mc',
      q: '機動車駕駛人逾期不參加審驗仍駕駛機動車的，由公安機關交通管理部門處多少元罰款？',
      options: ['20 元以上 200 元以下', '200 元以上 500 元以下', '500 元以上 1000 元以下', '1000 元以上 2000 元以下'], ans: 1,
      hint: '考題裡唯一最常考「200～500 元」的就是這條！',
      explain: '逾期不參加審驗仍駕駛機動車的，處 200 元以上 500 元以下罰款。',
      mnemonic: '逾期不審驗仍開車：罰 200~500 元'
    },
    {
      id: 108, cat: 'penalty', type: 'mc',
      q: '補領機動車駕駛證後，繼續使用原機動車駕駛證的，公安交管部門將收回原證並處多少元罰款？',
      options: ['20 元以上 200 元以下', '200 元以上 500 元以下', '500 元以上 2000 元以下', '2000 元以上 5000 元以下'], ans: 0,
      hint: '屬於輕微程序違規，最低那一檔罰款。',
      explain: '補發新證後原駕駛證自動作廢，繼續使用原證的處 20 元以上 200 元以下罰款並收回原證。',
      mnemonic: '補證後繼續用舊證：罰 20~200 元'
    },
    {
      id: 109, cat: 'penalty', type: 'mc',
      q: '造成交通事故後逃逸，尚不構成犯罪的，由公安機關交通管理部門處 200～2000 元罰款，還可以併處什麼處罰？',
      options: ['3 日以下拘留', '7 日以下拘留', '15 日以下拘留', '有期徒刑 1 年'], ans: 2,
      hint: '行政拘留的天數上限通常是 15 日以下！',
      explain: '肇事逃逸尚不構成犯罪的，處 200 元以上 2000 元以下罰款，可以併處 15 日以下拘留。',
      mnemonic: '逃逸未構成犯罪：罰 200~2000，可拘留 15 日以下'
    },
    {
      id: 110, cat: 'penalty', type: 'mc',
      q: '駕駛拼裝的機動車或者已達到報廢標準的機動車上道路行駛的，除收繳報廢車輛並處 200～2000 元罰款外，對駕駛人還應？',
      options: ['記 6 分', '暫扣駕駛證 6 個月', '吊銷機動車駕駛證', '警告教育'], ans: 2,
      hint: '開報廢車或拼裝車上路非常危險，駕照直接沒收吊銷！',
      explain: '駕駛拼裝或已達報廢標準的機動車上路，收繳車輛強制報廢，處 200~2000 元罰款，並吊銷機動車駕駛證。',
      mnemonic: '開拼裝/報廢車：收繳報廢＋吊銷駕照'
    },
    {
      id: 111, cat: 'penalty', type: 'tf',
      q: '在機動車駕駛人考試中，組織考試作弊或者代替他人參加考試的，情節嚴重將依法追究刑事責任。',
      options: ['正確', '錯誤'], ans: 0,
      hint: '駕考屬於國家法律規定的考試，槍手代考或組織作弊會坐牢！',
      explain: '依《刑法》規定，在法律規定的國家考試中組織作弊或代替他人參加考試（找槍手），構成組織考試作弊罪或代替考試罪。',
      mnemonic: '駕考作弊/找槍手＝刑事犯罪'
    },

    // --- 標誌、標線與儀表盤擴充 (signs: 112~125) ---
    {
      id: 112, cat: 'signs', type: 'mc', svg: 'sign_rail_guarded',
      q: '這個黃色三角形標誌（裡面像柵欄）表示前方是什麼？',
      options: ['無人看守鐵路道口', '有人看守鐵路道口', '前方施工路段', '村莊入口'], ans: 1,
      hint: '有柵欄擋著＝有人看守；畫火車頭＝無人看守！',
      explain: '黃三角內畫柵欄為「有人看守鐵路道口」警告標誌；畫火車頭則為「無人看守鐵路道口」。',
      mnemonic: '柵欄有人守，火車無人守'
    },
    {
      id: 113, cat: 'signs', type: 'mc', svg: 'sign_rail_unguarded',
      q: '這個黃色三角形標誌（裡面是火車頭）提醒前方是什麼？',
      options: ['有人看守鐵路道口', '無人看守鐵路道口', '火車站停車場', '高架橋路段'], ans: 1,
      hint: '沒有柵欄直接畫火車頭衝過來，代表有沒有人看守？',
      explain: '黃三角內畫火車頭為「無人看守鐵路道口」，通過前須減速（最高 30 km/h）、一停二看三通過。',
      mnemonic: '火車頭＝無人看守鐵路道口'
    },
    {
      id: 114, cat: 'signs', type: 'mc', svg: 'sign_roundabout',
      q: '這個藍底三個白色箭頭圍成圓圈的標誌是什麼含義？',
      options: ['允許掉頭', '環島行駛', '前方立交橋', '單行路'], ans: 1,
      hint: '藍底為指示標誌，三個箭頭逆時針繞著轉！',
      explain: '此為「環島行駛」指示標誌，表示只准一切車輛靠右環行（逆時針繞環島行駛）。',
      mnemonic: '藍圓三箭頭繞圈＝環島行駛'
    },
    {
      id: 115, cat: 'signs', type: 'tf', svg: 'sign_no_left',
      q: '在設有這個「禁止向左轉彎」標誌的路口，車輛雖然不能左轉，但可以原地掉頭。',
      options: ['正確', '錯誤'], ans: 1,
      hint: '重要規則：禁止左轉的地方，掉頭也不允許！',
      explain: '依據《道路交通安全法實施條例》，在禁止掉頭或者「禁止左轉彎」標誌、標線的地點，均不得掉頭。',
      mnemonic: '禁止左轉＝同時禁止掉頭'
    },
    {
      id: 116, cat: 'signs', type: 'mc', svg: 'sign_crosswalk',
      q: '圖中這個藍底白三角的方形標誌是什麼含義？',
      options: ['注意行人', '人行橫道', '步行街', '注意兒童'], ans: 1,
      hint: '藍底方形是「指示標誌」，告訴你斑馬線就在這！',
      explain: '藍底方形內有白三角與行人踏在斑馬線上，為「人行橫道」指示標誌。',
      mnemonic: '藍方白三角行人＝人行橫道'
    },
    {
      id: 117, cat: 'signs', type: 'mc', svg: 'sign_turn_both',
      q: '圖中這個黃色三角形標誌表示前方道路是什麼情況？',
      options: ['向左急轉彎', '反向彎路', '連續彎路', '傍山險路'], ans: 2,
      hint: '看裡面彎了好多個彎（三個以上連續彎道）！',
      explain: '三個及以上連續彎道構成的波折箭頭為「連續彎路」警告標誌（只有兩個相反的彎則是反向彎路）。',
      mnemonic: '多彎波折箭頭＝連續彎路'
    },
    {
      id: 118, cat: 'signs', type: 'mc', svg: 'mark_yellow_double',
      q: '路中央這兩條並排的「雙黃實線」表示什麼含義？',
      options: ['可以臨時越線超車', '嚴格禁止車輛跨線超車、壓線行駛或掉頭', '潮汐車道線', '僅分隔同方向車道'], ans: 1,
      hint: '黃線分隔對向車流，實線絕對不能壓！',
      explain: '雙黃實線設於對向車道中央，嚴格禁止任何車輛跨越、壓線行駛、超車或左轉掉頭。',
      mnemonic: '黃線分對向，實線不可壓'
    },
    {
      id: 119, cat: 'signs', type: 'mc', svg: 'mark_yellow_dash_solid',
      q: '路面中央劃有「黃色虛實線」（一側實線、一側虛線）時，應該如何通行？',
      options: ['兩側車輛都可以越線超車', '兩側車輛都禁止越線', '虛線一側允許越線超車或左轉，實線一側禁止越線', '實線一側可以越線，虛線一側禁止'], ans: 2,
      hint: '牢記「虛可越、實禁壓」，看自己車道緊貼哪一條線！',
      explain: '黃色虛實線中，虛線一側在保證安全的情況下允許越線超車、左轉或掉頭；實線一側禁止跨越。',
      mnemonic: '虛實線看靠己側：靠虛可越，靠實禁越'
    },
    {
      id: 120, cat: 'signs', type: 'mc', svg: 'mark_tidal',
      q: '路面上這兩組並排的「雙黃虛線」夾成的車道，屬於什麼特殊車道？',
      options: ['公交專用車道', '潮汐車道', '應急車道', '非機動車道'], ans: 1,
      hint: '像海水漲潮退潮一樣，早晚高峰行駛方向會變換！',
      explain: '雙黃虛線為「潮汐車道線」，根據早晚交通流量變化調整該車道行駛方向，進入前須觀察上方車道信號燈。',
      mnemonic: '雙黃虛線＝潮汐車道'
    },
    {
      id: 121, cat: 'signs', type: 'mc', svg: 'dash_rear_fog',
      q: '儀表板上這個黃色、光線朝右並帶波浪線的指示燈表示什麼？',
      options: ['前霧燈開啟', '後霧燈開啟', '遠光燈開啟', '近光燈開啟'], ans: 1,
      hint: '口訣：「波浪代表霧，左前右後」！光線朝右是？',
      explain: '波浪線代表霧燈；光線向左（綠色）為前霧燈，光線向右（黃色）為後霧燈。',
      mnemonic: '波浪代表霧，左前右後'
    },
    {
      id: 122, cat: 'signs', type: 'mc', svg: 'dash_brake',
      q: '行車中儀表板上這個紅色「圓圈驚嘆號」指示燈亮起，表示什麼？',
      options: ['胎壓過低', '發動機故障', '駐車制動器（手煞車）未鬆開或制動系統故障', '安全氣囊故障'], ans: 2,
      hint: '圓圈＋兩側括號像煞車片夾著煞車盤！',
      explain: '紅色圓圈內驚嘆號（或 P）為制動系統報警燈，常見原因為手煞車沒完全放到底，或煞車油不足／制動系統異常。',
      mnemonic: '紅圈括號驚嘆號＝手煞未放或制動系統故障'
    },
    {
      id: 123, cat: 'signs', type: 'tf',
      q: '在高速公路匝道口看到的白色斜線區域（導流線），如果突然想看導航，可以臨時將車停在導流線上。',
      options: ['正確', '錯誤'], ans: 1,
      hint: '導流線絕對不能壓線，更不能停車！',
      explain: '導流線用以引導車流按規定路線行駛，嚴禁壓線、越線行駛或在導流線區域停車（高速違停記 9 分）。',
      mnemonic: '導流線不可壓、不可停'
    },
    {
      id: 124, cat: 'signs', type: 'mc',
      q: '在車道中央看到白色「菱形」地面標線，這是什麼標線？',
      options: ['減速讓行線', '人行橫道預告標線', '禁止停車線', '車距確認線'], ans: 1,
      hint: '每次快開到斑馬線前面 30～50 米時，地上會畫一個大白菱形！',
      explain: '白色菱形標線為「人行橫道預告標線」，設在到達斑馬線前 30～50 米處，提醒駕駛人提前減速注意行人。',
      mnemonic: '地上白菱形＝前方人行橫道預告'
    },
    {
      id: 125, cat: 'signs', type: 'mc',
      q: '路邊緣石（路肩邊緣）塗成「黃色實線」表示什麼含義？',
      options: ['禁止長時停放，但可臨時上下客', '禁止車輛長時和臨時停放', '允許免費停車', '僅限計程車停放'], ans: 1,
      hint: '實線最嚴格（全禁停），虛線才稍微寬鬆（禁長停、可臨停）！',
      explain: '路邊緣石「黃色實線」表示禁止長時和臨時停放；「黃色虛線」表示禁止長時停放，但可臨時停車即停即走。',
      mnemonic: '路邊黃實線＝全禁停；黃虛線＝禁長停可臨停'
    },

    // --- 163 號令記分擴充 (points: 126~135) ---
    {
      id: 126, cat: 'points', type: 'mc',
      q: '【新規高頻】駕駛普通小型載客汽車在「普通公路」（非高速/快速路）上超速 50% 以上的，一次記幾分？',
      options: ['12 分', '9 分', '6 分', '3 分'], ans: 2,
      hint: '注意是「普通小車」在「普通道路」！比高速降一檔！',
      explain: '現行 163 號令：普通小車在普通道路超速未達 20% 不記分；20%~50% 記 3 分；50% 以上記 6 分（高速超速 50% 以上才記 12 分）。',
      mnemonic: '小車普路超速：20 不扣、20~50 扣 3、50 以上扣 6'
    },
    {
      id: 127, cat: 'points', type: 'mc',
      q: '【新規高頻】駕駛普通小型載客汽車在普通道路上超速 20% 以上未達到 50% 的，一次記幾分？',
      options: ['1 分', '3 分', '6 分', '9 分'], ans: 1,
      hint: '背住小車普路口訣：20 不扣、20~50 扣 3、50 以上扣 6！',
      explain: '現行 163 號令規定，普通小客車在高速/城市快速路以外的道路超速 20% 以上未達 50%，一次記 3 分。',
      mnemonic: '小車普路超速 20%~50% 記 3 分'
    },
    {
      id: 128, cat: 'points', type: 'mc',
      q: '駕駛校車、中型以上載客載貨汽車或危化車在高速/快速路以外的普通道路上超速 50% 以上的，一次記幾分？',
      options: ['12 分', '9 分', '6 分', '3 分'], ans: 1,
      hint: '大車／校車／危化車比普通小車處罰重一檔！',
      explain: '校車、中型以上客貨車及危化車：普通路超速 50% 以上記 9 分；高速超速 20% 以上直接記 12 分。',
      mnemonic: '重點車輛普路超 50% 記 9 分，高速超 20% 記 12 分'
    },
    {
      id: 129, cat: 'points', type: 'mc',
      q: '【新規高頻】駕駛 7 座以下非營運小型載客汽車載人超過核定人數 20% 以上未達 50%（例如 5 座車坐 6 人），一次記幾分？',
      options: ['1 分', '3 分', '6 分', '12 分'], ans: 1,
      hint: '163 號令細分了小車超員：超 20%~50% 是 3 分，50%~100% 是 6 分，超 100% 是 12 分！',
      explain: '7 座以下非營運小客車超員：20% 以上未達 50% 記 3 分；50% 以上未達 100% 記 6 分；100% 以上記 12 分。',
      mnemonic: '普通小車超員：20~50 扣 3，50~100 扣 6，100 以上扣 12'
    },
    {
      id: 130, cat: 'points', type: 'mc',
      q: '駕駛機動車在高速公路上行駛低於規定最低時速（60 km/h）的，一次記幾分？',
      options: ['1 分', '3 分', '6 分', '9 分'], ans: 1,
      hint: '龜速行駛阻礙交通，跟打手機、普路逆行同一檔！',
      explain: '正常路況下在高速公路行駛低於規定最低時速，一次記 3 分。',
      mnemonic: '高速龜速低於最低限速記 3 分'
    },
    {
      id: 131, cat: 'points', type: 'mc',
      q: '駕駛機動車遇前方排隊等候或者緩慢行駛時，借道超車、佔用對向車道或穿插等候車輛（排隊加塞）的，一次記幾分？',
      options: ['1 分', '3 分', '6 分', '9 分'], ans: 1,
      hint: '排隊加塞插隊，現行 163 號令從 2 分上調了！',
      explain: '現行 163 號令取消 2 分檔，排隊加塞／穿插等候車輛上調為一次記 3 分。',
      mnemonic: '排隊加塞插隊記 3 分'
    },
    {
      id: 132, cat: 'points', type: 'mc',
      q: '駕駛機動車在普通道路（非高速/快速路）上不按規定倒車、掉頭的，一次記幾分？',
      options: ['1 分', '3 分', '6 分', '12 分'], ans: 0,
      hint: '高速倒車掉頭是 12 分，但「普通道路」違規倒車掉頭記幾分？',
      explain: '現行 163 號令規定：在高速/快速路以外的普通道路不按規定倒車、掉頭，或是不按規定會車，一次記 1 分。',
      mnemonic: '高速倒掉 12 分，普路倒掉 1 分'
    },
    {
      id: 133, cat: 'points', type: 'mc',
      q: '駕駛機動車不按規定使用燈光的，一次記幾分？',
      options: ['1 分', '3 分', '6 分', '9 分'], ans: 0,
      hint: '安全帶、壓實線、燈光、小車未年檢都是最輕的那一檔！',
      explain: '駕駛機動車不按規定使用燈光的，一次記 1 分。',
      mnemonic: '不按規定用燈光記 1 分'
    },
    {
      id: 134, cat: 'points', type: 'mc',
      q: '【新規高頻】駕駛逾期未按規定進行安全技術檢驗（未年檢）的普通家用小轎車上路行駛，一次記幾分？',
      options: ['1 分', '3 分', '6 分', '9 分'], ans: 0,
      hint: '舊規是 3 分，現行 163 號令對普通私家車逾期未年檢已經大幅降分！',
      explain: '現行 163 號令將普通非營運小客車逾期未年檢由舊規 3 分調整為一次記 1 分（營運客車/危化車等仍記 3 分）。',
      mnemonic: '普通小車逾期未年檢：現行記 1 分'
    },
    {
      id: 135, cat: 'points', type: 'mc',
      q: '連續駕駛載貨汽車超過 4 小時未停車休息，或者停車休息時間少於 20 分鐘的，一次記幾分？',
      options: ['1 分', '3 分', '6 分', '9 分'], ans: 1,
      hint: '普通貨車疲勞駕駛記 3 分；如果是「中型以上客車/危化車」才記 9 分！',
      explain: '現行 163 號令：連續駕駛載貨汽車超 4 小時未休滿 20 分鐘記 3 分；連續駕駛中型以上載客汽車或危化車超 4 小時未休滿 20 分鐘記 9 分。',
      mnemonic: '疲勞駕駛（超 4 小時休不足 20 分）：貨車 3 分，大客危化 9 分'
    },

    // --- 駕照、實習期與學法減分 (license: 136~143) ---
    {
      id: 136, cat: 'license', type: 'mc',
      q: '【新規高頻】機動車駕駛人在一個記分週期內參加「學法減分」學習考試合格，最高可以減免多少分？',
      options: ['3 分', '6 分', '9 分', '12 分'], ans: 1,
      hint: '相當於滿分 12 分的一半！',
      explain: '依 163 號令「學法減分」制度，一個記分週期內最高可累計減免 6 分（但不能預存分，只能抵扣已有記分）。',
      mnemonic: '學法減分：每週期最多減 6 分'
    },
    {
      id: 137, cat: 'license', type: 'tf',
      q: '持有 C2（小型自動擋汽車）駕駛證的駕駛人，可以駕駛 C1（小型手動擋汽車）車型。',
      options: ['正確', '錯誤'], ans: 1,
      hint: '手排（手動擋）可以向下相容自排（自動擋），反過來行不行？',
      explain: 'C1 准駕車型包含 C2；但持 C2 駕照只能開自動擋小型汽車，開手動擋車屬於「准駕車型不符」，一次記 9 分。',
      mnemonic: 'C1 可開 C2，C2 不可開 C1（違者記 9 分）'
    },
    {
      id: 138, cat: 'license', type: 'mc',
      q: '現行 162 號令新增的「C6」准駕車型是指什麼車型？',
      options: ['小型自動擋汽車', '低速載貨汽車', '輕型牽引掛車', '三輪汽車'], ans: 2,
      hint: '專門給房車露營拖掛車用的新駕照代號！',
      explain: 'C6 為「輕型牽引掛車」（總質量小於 4500kg 的汽車列車），方便民眾駕駛家用小車拖掛旅居掛車（拖掛式房車）。',
      mnemonic: 'C6 ＝ 輕型牽引掛車（拖掛房車）'
    },
    {
      id: 139, cat: 'license', type: 'tf',
      q: '機動車駕駛證遺失後，只能回到當初考取駕照的核發地車管所申請補發，不能在異地補辦。',
      options: ['正確', '錯誤'], ans: 1,
      hint: '大陸現在駕照換證、補證已經實現「全國通辦」！',
      explain: '駕駛證遺失或損毀時，可向核發地或者「核發地以外」的任意車輛管理所申請補發（也可在「交管 12123」App 線上辦理）。',
      mnemonic: '補證換證全國通辦，不限核發地'
    },
    {
      id: 140, cat: 'license', type: 'mc',
      q: '機動車駕駛證因超過有效期 1 年以上未換證被註銷，但被註銷未超過 2 年的，駕駛人參加哪個科目考試合格後可以恢復駕駛資格？',
      options: ['科目一', '科目二', '科目三', '全部科目重考'], ans: 0,
      hint: '只要在逾期 1～3 年（註銷未滿 2 年）內，考過筆試就能救回駕照！',
      explain: '逾期 1 年內可直接換證；逾期 1～3 年（註銷未滿 2 年）參加「科目一」考試合格即可恢復；逾期滿 3 年則須全部重考。',
      mnemonic: '過期 1 年內直換，1~3 年考科一恢復，超 3 年重考'
    },
    {
      id: 141, cat: 'license', type: 'tf',
      q: '初次取得 C1 機動車駕駛證的駕駛人，在 12 個月實習期內可以駕駛機動車牽引掛車上路。',
      options: ['正確', '錯誤'], ans: 1,
      hint: '實習期新手還沒完全熟練，不能拖掛車！',
      explain: '《機動車駕駛證申領和使用規定》明確規定，實習期內不得駕駛公共汽車、營運客車、執行任務的特種車，也不得牽引掛車。',
      mnemonic: '實習期 12 個月內不得牽引掛車'
    },
    {
      id: 142, cat: 'license', type: 'mc',
      q: '機動車駕駛人在一個記分週期內累積記分達到 12 分的，應當參加滿分學習並參加哪個科目考試？',
      options: ['科目一', '科目二', '科目三', '科目一和科目二'], ans: 0,
      hint: '滿 12 分重考理論科目！（如果一個週期內「兩次」達到 12 分或累計達 24 分以上，才要加考科目三。）',
      explain: '一個記分週期內記滿 12 分，須參加滿分學習並考「科目一」合格後方可清分領回駕照。',
      mnemonic: '滿 12 分考科一；滿 24 分考科一＋科三'
    },
    {
      id: 143, cat: 'license', type: 'mc',
      q: '年齡在多少週歲以上的機動車駕駛人，應當每年進行一次身體檢查，並在記分週期結束後 30 日內提交身體條件證明？',
      options: ['60 週歲', '65 週歲', '70 週歲', '75 週歲'], ans: 2,
      hint: '跟「三力測試」一樣的年齡門檻！',
      explain: '年齡在 70 週歲以上的機動車駕駛人，應當每年進行一次身體檢查並提交身體條件證明。',
      mnemonic: '70 歲以上每年體檢交證明'
    },

    // --- 限速、高速與安全駕駛擴充 (speed & safety: 144~155) ---
    {
      id: 144, cat: 'speed', type: 'mc',
      q: '機動車從匝道駛入高速公路加速車道後，應儘快將車速提高到每小時多少公里以上，再安全匯入行車道？',
      options: ['40 公里', '50 公里', '60 公里', '80 公里'], ans: 2,
      hint: '高速公路主線最低限速是多少，加速車道就要先提到那個速度！',
      explain: '駛入高速加速車道後，應將車速迅速提高到 60 km/h 以上，打左轉向燈觀察後方來車，不妨礙主線車輛時匯入。',
      mnemonic: '加速車道先提速至 60 以上再匯入'
    },
    {
      id: 145, cat: 'speed', type: 'mc',
      q: '機動車在高速公路上行駛，車速低於每小時 100 公里時，與同車道前車的距離可以適當縮短，但最小距離不得少於多少米？',
      options: ['30 米', '50 米', '80 米', '100 米'], ans: 1,
      hint: '車速超 100 距 ≥ 100 米；車速不超 100 最小不少於 50 米！',
      explain: '高速行駛時速 > 100 km/h 車距 ≥ 100 米；時速 ≤ 100 km/h 時最小車距不得少於 50 米。',
      mnemonic: '速超百距超百，不超百不少 50 米'
    },
    {
      id: 146, cat: 'speed', type: 'mc',
      q: '機動車從匝道「駛入」高速公路行車道時，應當開啟哪一側的轉向燈？',
      options: ['左轉向燈', '右轉向燈', '危險報警閃光燈', '遠光燈'], ans: 0,
      hint: '匝道在主線右側，要往左切進主線，所以打哪邊燈？',
      explain: '從匝道駛入高速應開「左轉向燈」；從高速行車道駛離進入減速車道應開「右轉向燈」。',
      mnemonic: '進高速打左燈，出高速打右燈'
    },
    {
      id: 147, cat: 'speed', type: 'mc',
      q: '機動車在高速公路上發生故障無法繼續移動時，車上人員最正確的做法是什麼？',
      options: ['留在車內繫好安全帶等待救援', '站在故障車後方揮手示意來車', '開啟雙閃、車後 150 米外放警告牌，人員迅速撤離到右側路肩或護欄外並報警', '推車沿應急車道走到出口'], ans: 2,
      hint: '高速救命九字訣：「車靠邊、人撤離、即報警」！',
      explain: '高速二次事故極其致命，停車開雙閃並在來車方向 150 米外設警告牌後，所有人員務必撤離至護欄外安全處並報警。',
      mnemonic: '高速故障九字訣：車靠邊、人撤離、即報警'
    },
    {
      id: 148, cat: 'safety', type: 'mc',
      q: '機動車在距離交叉路口、急彎路、窄橋、陡坡、隧道多少米以內的路段，不得停車？',
      options: ['20 米以內', '30 米以內', '50 米以內', '100 米以內'], ans: 2,
      hint: '必背停車口訣：「口五站三」——路口/彎橋坡隧是 50 米，車站/加油站/消防栓是 30 米！',
      explain: '交叉路口、鐵路道口、急彎路、寬度不足 4 米的窄路、橋樑、陡坡、隧道及距離上述地點 50 米以內的路段，不得停車。',
      mnemonic: '口五站三：路口/彎坡橋隧 50 米內禁停'
    },
    {
      id: 149, cat: 'safety', type: 'mc',
      q: '機動車在距離公共汽車站、急救站、加油站、消防栓或者消防隊門前多少米以內的路段，除使用上述設施的以外，不得停車？',
      options: ['15 米以內', '30 米以內', '50 米以內', '100 米以內'], ans: 1,
      hint: '必背停車口訣：「口五站三」——帶「站」字或消防設施都是 30 米！',
      explain: '公共汽車站、急救站、加油站、消防栓或消防隊（站）門前及距離上述地點 30 米以內不得停車。',
      mnemonic: '口五站三：車站/加油站/消防栓 30 米內禁停'
    },
    {
      id: 150, cat: 'safety', type: 'mc',
      q: '在同方向劃有二條以上機動車道的道路上，機動車超車應當從前車的哪一側超越？',
      options: ['左側', '右側', '兩側皆可', '視前車位置決定'], ans: 0,
      hint: '大陸與台灣相同為靠右行駛，一律左側超車！',
      explain: '法規規定超車應當提前開啟左轉向燈、變換使用遠近光燈或鳴喇叭，確認安全後從前車「左側」超越。',
      mnemonic: '超車一律從左側超越'
    },
    {
      id: 151, cat: 'safety', type: 'tf',
      q: '機動車在冰雪覆蓋的道路上行駛時，煞車距離會顯著拉長，應拉大跟車距離並儘量避免緊急制動。',
      options: ['正確', '錯誤'], ans: 0,
      hint: '冰雪路面摩擦力極低，急煞車極易側滑失控！',
      explain: '冰雪道路附著係數低，煞車距離會變成乾燥路面的數倍，應低速慢行（≤ 30 km/h）、加大車距、輕柔控制方向與煞車。',
      mnemonic: '冰雪路：慢行、拉距、忌急煞'
    },
    {
      id: 152, cat: 'safety', type: 'tf',
      q: '駕駛機動車下長陡坡時，為了節省燃油，可以將變速器掛入空擋滑行。',
      options: ['正確', '錯誤'], ans: 1,
      hint: '下坡空擋滑行會失去發動機制動，煞車片容易過熱失靈！',
      explain: '下陡坡嚴禁空擋滑行或熄火滑行，應提前掛入低速擋，充分利用發動機制動控制車速。',
      mnemonic: '下陡坡：用低速擋，嚴禁空擋滑行'
    },
    {
      id: 153, cat: 'safety', type: 'mc',
      q: '駕駛機動車進入和駛離環島（圓環）路口時，關於轉向燈與讓行的正確做法是？',
      options: ['進入環島開左轉燈，不用讓環島內的車', '進入環島不開左轉燈且讓已在環島內的車先行，駛離環島時開右轉向燈', '進入與駛離都要開雙閃燈', '駛離環島時開左轉向燈'], ans: 1,
      hint: '環島口訣：「進環島讓內車不開燈，出環島開右燈」！',
      explain: '進環島時讓已在環島內行駛的車輛先行（不需開左轉燈），準備駛離環島出口時提前開啟右轉向燈。',
      mnemonic: '進環島讓內車，出環島打右燈'
    },
    {
      id: 154, cat: 'safety', type: 'mc',
      q: '駕駛機動車行經漫水路或者漫水橋時，應當如何安全通行？',
      options: ['加大油門高速衝過去', '停車察明水情，確認安全後低速通過', '緊跟前車貼近通過', '掛空擋滑行通過'], ans: 1,
      hint: '看到積水不確定深淺，第一件事永遠是先停下來觀察！',
      explain: '行經漫水路/漫水橋應先「停車察明水情」，確認水深安全後掛低速擋勻速慢行通過，切勿中途停車或猛踩油門。',
      mnemonic: '漫水路橋：先停察水情，安全再低速通過'
    },
    {
      id: 155, cat: 'safety', type: 'mc',
      q: '機動車在夜間道路臨時停車時，應當開啟什麼燈光？',
      options: ['遠光燈和霧燈', '危險報警閃光燈、示廓燈和後位燈', '只需開啟近光燈', '關閉所有燈光以省電'], ans: 1,
      hint: '晚上臨停要讓前後來車都看得到你的車身輪廓！',
      explain: '夜間臨時停車應開啟危險報警閃光燈（雙閃）、示廓燈（小燈）和後位燈，警示後方來車避免追尾。',
      mnemonic: '夜間臨停開三燈：雙閃＋示廓燈＋後位燈'
    }
  );

  // =========================================================
  // 擴充考前 1 分鐘速記寶典
  // =========================================================
  DATA.CHEATSHEET.push(
    {
      title: '5. 汽車英文縮寫 & 儀表除霧一秒記',
      items: [
        '【煞車穩定】ABS 防抱死、EBD 制動力分配（D=分配）、ESP 車身穩定（S=穩定）、AEB 自動緊急制動',
        '【預警輔助】FCW 前方碰撞預警、LDW 車道偏離預警、BSD 盲點監測、ALC 自動變道輔助、RSA 標誌識別',
        '【巡航路況】CCS 定速巡航、ACC 自適應巡航、TMC 實時交通訊息、GPS 全球定位',
        '【儀表按鍵】前扇後長（扇形＝前擋除霧、長方＝後擋除霧）；紅油壺＝機油、紅溫度計＝水溫、輪胎驚嘆號＝胎壓'
      ]
    },
    {
      title: '6. 交警手勢、停車距離與刑罰口訣',
      items: [
        '【交警手勢】單手舉高＝停；舉高＋下擺＝靠邊停；雙臂平伸＝直行；左手下擺＝左轉；右手下擺＝右轉；單左手斜下拍＝左轉待轉；單右手下壓＝減速；單右手橫揮＝變道',
        '【停車口五站三】路口/彎路/窄橋/陡坡/隧道 50 米內禁停；公車站/急救站/加油站/消防栓 30 米內禁停',
        '【酒駕 vs 醉駕】20 酒駕（首犯扣 6 月罰 1000~2000，再犯拘 10 日吊銷）；80 醉駕（危險駕駛罪拘役＋吊銷 5 年）',
        '【刑期三檔】交通肇事一般 3 年以下，逃逸 3~7 年，因逃逸致死 7 年以上；假牌假證罰 2000~5000 拘 15 日'
      ]
    }
  );
})();
