(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  52683,
  (e) => {
    "use strict";
    let t, a, l, s, n;
    var r,
      o = e.i(43476),
      i = e.i(71645);
    function d(e) {
      let [t, a, l] = e.split("-").map(Number);
      return new Date(t, (a || 1) - 1, l || 1);
    }
    function c(e) {
      let t = e.getFullYear(),
        a = String(e.getMonth() + 1).padStart(2, "0"),
        l = String(e.getDate()).padStart(2, "0");
      return `${t}-${a}-${l}`;
    }
    function m(e = new Date()) {
      return c(e);
    }
    function x(e, t) {
      let a = new Date(e.getFullYear(), e.getMonth(), e.getDate());
      return a.setDate(a.getDate() + t), a;
    }
    function u(e, t) {
      return Math.round((d(c(e)).getTime() - d(c(t)).getTime()) / 864e5);
    }
    function h(e) {
      return c(x(d(e), 280));
    }
    function p(e) {
      return c(x(d(e), -280));
    }
    function b(e, t = new Date()) {
      let a = u(t, d(p(e))),
        l = u(d(e), t),
        s = Math.floor(a / 7);
      return {
        week: a < 0 ? 0 : s,
        day: a < 0 ? 0 : ((a % 7) + 7) % 7,
        totalDays: a,
        daysUntil: l,
        overdue: l < 0,
      };
    }
    function f(e, t, a = 0) {
      return c(x(d(p(e)), 7 * t + a));
    }
    function g(e) {
      let t = d(e);
      return `${k(t.getMonth() + 1)}/${k(t.getDate())}`;
    }
    function w(e = new Date()) {
      let t = e.getHours();
      return t < 11 ? "早安" : t < 17 ? "午安" : "晚安";
    }
    function k(e) {
      return String(e).padStart(2, "0");
    }
    function j(e) {
      let t = d(e),
        a = (t.getDay() + 6) % 7;
      return c(x(t, -a));
    }
    let y = [
        {
          id: "nhi-1",
          group: "nhi",
          title: "第 1 次產檢",
          week: 8,
          focus: "例行檢查、流產徵兆與孕期營養衛教。第一次超音波建議在 8–16 週",
          bring: "健保卡、身分證",
          note: "國健署建議週數是第 8 週，請在懷孕未滿 13 週完成。抽血（血型、德國麻疹、B 肝、梅毒、愛滋、血液常規）多安排在第 2 次。實際項目依院所當天安排。",
        },
        {
          id: "nhi-2",
          group: "nhi",
          title: "第 2 次產檢",
          week: 12,
          focus: "問診、身體檢查、血液常規、血型、德國麻疹、B 肝、梅毒、愛滋與尿液",
          bring: "健保卡、孕婦健康手冊",
          note: "國健署建議週數是第 12 週。若第 8 週還沒抽血，這次會補上。有問題先寫下來，產檢時一起問。",
        },
        {
          id: "nhi-3",
          group: "nhi",
          title: "第 3 次產檢",
          week: 16,
          focus: "例行檢查（體重、血壓、胎心、水腫）與早產防治衛教",
          bring: "健保卡、孕婦健康手冊",
          note: "國健署建議週數是第 16 週。日期可依醫院門診調整。",
        },
        {
          id: "nhi-4",
          group: "nhi",
          title: "第 4 次產檢",
          week: 20,
          focus: "例行檢查，以及第二次超音波（約 20 週：胎數、心跳、大小、胎盤、羊水）",
          bring: "健保卡、孕婦健康手冊",
          note: "國健署建議週數是第 20 週。高層次超音波是另外的自費項目，建議提早預約。",
        },
        {
          id: "nhi-5",
          group: "nhi",
          title: "第 5 次產檢",
          week: 24,
          focus: "例行檢查、貧血檢驗與妊娠糖尿病篩檢（糖水）",
          bring: "健保卡、孕婦健康手冊",
          note: "國健署把貧血與妊娠糖尿病篩檢安排在第 24–28 週，建議週數是第 24 週。糖水前常需禁食，時數以醫院通知為準。結束後幫她準備點心。",
        },
        {
          id: "nhi-6",
          group: "nhi",
          title: "第 6 次產檢",
          week: 28,
          focus: "例行檢查",
          bring: "健保卡、孕婦健康手冊",
          note: "國健署建議週數是第 28 週，仍屬妊娠第二期。可問問下一階段的產檢間隔。",
        },
        {
          id: "nhi-7",
          group: "nhi",
          title: "第 7 次產檢",
          week: 30,
          focus: "例行檢查（體重、血壓、胎心、胎位、水腫、尿蛋白與尿糖）",
          bring: "健保卡、孕婦健康手冊",
          note: "國健署建議週數是第 30 週，進入妊娠第三期。產檢變密是時程如此，不代表有問題。",
        },
        {
          id: "nhi-8",
          group: "nhi",
          title: "第 8 次產檢",
          week: 32,
          focus: "例行檢查、梅毒複檢，以及第三次超音波（32 週後：心跳、大小、胎位、胎盤、羊水）",
          bring: "健保卡、孕婦健康手冊",
          note: "國健署建議週數是第 32 週。有感染風險時，醫師可能加做愛滋病毒檢查。問清楚醫院要你們什麼情況再出發。",
        },
        {
          id: "nhi-9",
          group: "nhi",
          title: "第 9 次產檢",
          week: 34,
          focus: "例行檢查、確認胎位的說法",
          bring: "健保卡、孕婦健康手冊",
          note: "國健署建議週數是第 34 週。胎位仍可能再變，聽醫師說明即可。",
        },
        {
          id: "nhi-10",
          group: "nhi",
          title: "第 10 次產檢",
          week: 36,
          focus: "例行檢查，乙型鏈球菌篩檢多半安排在 35–37 週這附近",
          bring: "健保卡、孕婦健康手冊",
          note: "國健署建議週數是第 36 週。GBS 結果記下來，生產時給醫護看。確認待產包、路線與醫院電話。",
        },
        {
          id: "nhi-11",
          group: "nhi",
          title: "第 11 次產檢",
          week: 37,
          focus: "足月後的例行檢查",
          bring: "健保卡、孕婦健康手冊、身分證",
          note: "國健署建議週數是第 37 週。把醫師交代的出發時機記在陣痛計時器旁邊。",
        },
        {
          id: "nhi-12",
          group: "nhi",
          title: "第 12 次產檢",
          week: 38,
          focus: "例行檢查",
          bring: "健保卡、孕婦健康手冊",
          note: "國健署建議週數是第 38 週。還沒生很常見。不要用預產期催她。",
        },
        {
          id: "nhi-13",
          group: "nhi",
          title: "第 13 次產檢",
          week: 39,
          focus: "例行檢查",
          bring: "健保卡、孕婦健康手冊",
          note: "國健署建議週數是第 39 週。手機、充電器、證件放在固定位置。",
        },
        {
          id: "nhi-14",
          group: "nhi",
          title: "第 14 次產檢",
          week: 40,
          focus: "預產期當週的例行檢查",
          bring: "健保卡、孕婦健康手冊、身分證",
          note: "國健署建議週數是第 40 週。超過預產期之後怎麼安排，完全照醫師的說法。",
        },
        {
          id: "opt-nt",
          group: "opt",
          title: "初期唐氏症篩檢",
          week: 11,
          weekEnd: 13,
          focus: "頸部透明帶與抽血，自費",
          note: "常見窗口約 11 週到 13 週 6 天。做不做由你們和醫師決定。",
        },
        {
          id: "opt-nipt",
          group: "opt",
          title: "NIPT",
          week: 10,
          weekEnd: 13,
          focus: "非侵入性胎兒染色體檢測，自費",
          note: "許多院所 10 週以後可做。它不能取代所有檢查，結果請醫師解釋。",
        },
        {
          id: "opt-sma",
          group: "opt",
          title: "帶因篩檢",
          week: 8,
          weekEnd: 12,
          focus: "例如 SMA、脆折症，自費、選擇性",
          note: "不是每人需要。可先問產檢院所有沒有配合的項目。",
        },
        {
          id: "opt-amnio",
          group: "opt",
          title: "羊膜穿刺",
          week: 16,
          weekEnd: 18,
          focus: "只有醫師建議時才需要考慮",
          note: "不是常規項目。請醫師說明原因與風險後再決定。",
        },
        {
          id: "opt-level2",
          group: "opt",
          title: "高層次超音波",
          week: 20,
          weekEnd: 24,
          focus: "自費，檢查時間通常較長",
          note: "很多醫院要提早約。當天帶水與外套，結束先讓她休息。",
        },
        {
          id: "opt-tdap",
          group: "opt",
          title: "百日咳疫苗（Tdap）",
          week: 28,
          weekEnd: 36,
          focus: "約 27–36 週，依醫師建議",
          note: "打不打、什麼時候打，聽產檢醫師的。",
        },
        {
          id: "opt-gbs",
          group: "opt",
          title: "GBS 乙型鏈球菌",
          week: 35,
          weekEnd: 37,
          focus: "多數院所在 35–37 週採檢",
          note: "國民健康署補助項目，建議懷孕第 35–37 週（滿 35 週至未達 38 週）做一次。結果記下來，生產時給醫護看。",
        },
      ],
      N = [
        { id: "mom", label: "媽媽" },
        { id: "baby", label: "寶寶" },
        { id: "dad", label: "爸爸" },
        { id: "docs", label: "證件" },
        { id: "pretty", label: "愛漂亮媽媽" },
      ],
      v = [
        { id: "d1", group: "docs", label: "媽媽健保卡" },
        { id: "d2", group: "docs", label: "孕婦健康手冊（媽媽）" },
        { id: "d3", group: "docs", label: "媽媽身分證" },
        { id: "d8", group: "docs", label: "產檢報告／超音波資料（媽媽）" },
        { id: "d5", group: "docs", label: "爸爸身分證" },
        { id: "d6", group: "docs", label: "印章（爸爸或媽媽，部分院所會要）" },
        { id: "d9", group: "docs", label: "戶口名簿（出生登記用）" },
        { id: "d4", group: "docs", label: "醫院滿意書／掛號資料" },
        {
          id: "vn1",
          group: "mom",
          scope: "vaginal",
          label: "甜甜圈坐墊（會陰傷口減壓坐墊）",
        },
        {
          id: "vn4",
          group: "mom",
          scope: "vaginal",
          label: "產褥墊／產後護墊",
          qty: "至少 3 包",
        },
        {
          id: "vn2",
          group: "mom",
          scope: "vaginal",
          label: "冰冰墊／冰涼護墊",
          must: !0,
          note: "產後墊在內褲上，會舒服很多；沒有可用退熱枕代替",
        },
        {
          id: "vn3",
          group: "mom",
          scope: "vaginal",
          label: "沖洗瓶／會陰沖洗器",
          note: "很多病房會提供，可先問護理站要不要自備",
        },
        {
          id: "cs1",
          group: "mom",
          scope: "cesarean",
          label: "束腹帶／腹帶",
          note: "用來托住傷口。先問醫院要不要自備，依醫師建議",
        },
        {
          id: "cs2",
          group: "mom",
          scope: "cesarean",
          label: "高腰柔軟內褲",
          note: "腰頭避開傷口，比一般產褲高",
        },
        {
          id: "cs3",
          group: "mom",
          scope: "cesarean",
          label: "吸管杯",
          note: "躺著也好喝",
        },
        {
          id: "cs4",
          group: "mom",
          scope: "cesarean",
          label: "止痛與傷口護理（先問醫院）",
          note: "先問醫院會準備什麼，再決定要不要自備。這張只是提醒，不是用藥建議",
        },
        { id: "m1", group: "mom", label: "產褥墊／日用夜用衛生棉" },
        { id: "m2", group: "mom", label: "免洗內褲、產後褲" },
        { id: "m3", group: "mom", label: "哺乳內衣 2 件" },
        { id: "m4", group: "mom", label: "前開襟睡衣／月子服" },
        { id: "m5", group: "mom", label: "襪子、保暖外套" },
        {
          id: "m6",
          group: "mom",
          label: "盥洗用品與毛巾（牙刷、洗面乳、梳子）",
        },
        { id: "m7", group: "mom", label: "拖鞋" },
        { id: "m8", group: "mom", label: "水杯" },
        { id: "m10", group: "mom", label: "乳頭保護霜" },
        { id: "m11", group: "mom", label: "溢乳墊" },
        { id: "m12", group: "mom", label: "髮圈、髮夾" },
        { id: "m13", group: "pretty", label: "護唇膏" },
        {
          id: "pr1",
          group: "pretty",
          label: "隱形眼鏡",
          note: "第一時間看清楚寶寶",
        },
        { id: "m14", group: "mom", label: "手機長充電線" },
        { id: "m15", group: "mom", label: "出院衣服（寬鬆）" },
        { id: "m16", group: "mom", label: "點心或小餅乾" },
        { id: "b1", group: "baby", label: "新生兒包巾" },
        { id: "b2", group: "baby", label: "蝴蝶衣、紗布衣 2–3 件" },
        { id: "b3", group: "baby", label: "帽子與襪子" },
        { id: "b4", group: "baby", label: "尿布（新生兒尺寸）" },
        { id: "b5", group: "baby", label: "濕紙巾", qty: "3–5 包" },
        { id: "b5b", group: "baby", label: "紗布巾" },
        { id: "b6", group: "baby", label: "小毯子" },
        { id: "b7", group: "baby", label: "嬰兒汽車安全座椅（出院用）" },
        { id: "b8", group: "baby", label: "備用奶瓶（先問醫院要不要）" },
        { id: "p1", group: "dad", label: "換洗衣物" },
        { id: "p2", group: "dad", label: "盥洗用品" },
        { id: "p3", group: "dad", label: "行動電源與充電器" },
        { id: "p4", group: "dad", label: "自己的點心與水" },
        { id: "p5", group: "dad", label: "悠遊卡、少量現金" },
        { id: "p6", group: "dad", label: "外套與好走的鞋" },
        { id: "p7", group: "dad", label: "筆記本或這支手機" },
        { id: "p8", group: "dad", label: "要聯絡的家人清單" },
      ],
      F = [
        {
          id: "t1",
          title: "決定產檢院所，完成第一次產檢",
          detail: "帶健保卡。把預產期和醫師叮嚀記下來。",
          dueWeek: 8,
        },
        {
          id: "t2",
          title: "一起看要不要做初期篩檢或 NIPT",
          detail: "自費項目。先問時間、費用，決定權在你們。",
          dueWeek: 10,
        },
        {
          id: "t3",
          title: "把產檢日期放進行事曆",
          detail: "用這個 App 匯出 .ics，iPhone 會在時間到的時候提醒。",
          dueWeek: 12,
        },
        {
          id: "t4",
          title: "開始看月子中心、月嫂，或回家坐月子",
          detail: "熱門時段要早問。先參觀，再談訂金與取消規定。",
          dueWeek: 16,
        },
        {
          id: "t5",
          title: "問公司產檢假、陪產假怎麼請",
          detail:
            "台灣有陪產檢及陪產假。天數與表單以公司與最新規定為準，問人資最準。",
          dueWeek: 18,
        },
        {
          id: "t6",
          title: "預約高層次超音波",
          detail: "常見約在 20–24 週，很多院所額滿得提早打。",
          dueWeek: 20,
        },
        {
          id: "t7",
          title: "列出嬰兒用品，先研究汽座",
          detail: "汽座要後向安裝。不確定就找賣場的人看一下。",
          dueWeek: 22,
        },
        {
          id: "t8",
          title: "陪她做妊娠糖尿病篩檢",
          detail: "那天時間會拉長。幫她請假，結束後有東西可以吃。",
          dueWeek: 24,
        },
        {
          id: "t9",
          title: "若想上生產教育課，這陣子去問",
          detail: "醫院和衛生所常有課程，滿了就沒有。",
          dueWeek: 28,
        },
        {
          id: "t10",
          title: "確認月子中心或月嫂的合約",
          detail: "看探視、餐食、取消規定。付款節點寫下來。",
          dueWeek: 30,
        },
        {
          id: "t11",
          title: "待產包開始裝",
          detail: "目標在 32–34 週先裝一版，放在順手的地方。",
          dueWeek: 32,
        },
        {
          id: "t12",
          title: "汽座裝上並檢查",
          detail: "出院那天會用到。先在家裡裝一次。",
          dueWeek: 33,
        },
        {
          id: "t13",
          title: "確認去醫院的路線與夜間怎麼走",
          detail: "存好醫院電話。叫車與自己開車都想一個備案。",
          dueWeek: 34,
        },
        {
          id: "t14",
          title: "GBS 篩檢前後把結果記下來",
          detail: "35–37 週常見。生產時醫護會看這張結果。",
          dueWeek: 36,
        },
        {
          id: "t15",
          title: "跟她預演什麼情況要出門",
          detail: "照產檢時醫師給的指示，不自己硬撐判斷。",
          dueWeek: 36,
        },
        {
          id: "t16",
          title: "育嬰假、產假文件先問清楚",
          detail: "在職證明、存摺、身分證。各公司表單不同。",
          dueWeek: 37,
        },
        {
          id: "t17",
          title: "家裡清出夜奶和換尿布的動線",
          detail: "小燈、垃圾袋、換洗衣物放定點。",
          dueWeek: 38,
        },
        {
          id: "t18",
          title: "再對一次待產包和證件",
          detail: "媽媽手冊、健保卡、身分證放在同一個夾鏈袋。",
          dueWeek: 39,
        },
        {
          id: "t19",
          title: "出生登記（出生後 60 日內）",
          detail:
            "戶政事務所。帶父母身分證、印章、出生證明。期限以最新規定為準。",
          dueWeek: 42,
        },
        {
          id: "t20",
          title: "新生兒健保加保",
          detail: "可在戶所一併問，或依當年度流程辦理。",
          dueWeek: 42,
        },
        {
          id: "t21",
          title: "申請生育給付或生育津貼",
          detail: "勞保生育給付向勞保局；各縣市津貼不同，問區公所或戶政。",
          dueWeek: 42,
        },
      ],
      E = [
        {
          title: "陰道出血",
          detail: "不管量多量少，都先聯絡醫師或直接去醫院。",
        },
        {
          title: "破水",
          detail: "持續流出水狀液體，或突然一陣水。請聯絡待產醫院。",
        },
        {
          title: "胎動明顯變少",
          detail:
            "她覺得跟平常差很多，就聯絡醫師。不要用網路上的次數自己判斷安全。",
        },
        {
          title: "劇烈頭痛、視力模糊",
          detail: "或上腹痛、突然腫得厲害。請盡快就醫。",
        },
        {
          title: "未滿 37 週就有規律宮縮",
          detail:
            "肚子規則地緊、痛，間隔愈來愈短。聯絡醫院，不要在家觀察太久。",
        },
        {
          title: "幾乎吃不下也喝不下",
          detail: "持續吐、尿變少、站不穩。這需要醫師看，不是再忍一天。",
        },
        {
          title: "發燒或突然喘不過氣",
          detail: "先聯絡醫師，症狀猛的話直接去急診。",
        },
      ],
      A = ["飲食", "運動", "用藥", "注意事項", "下次回診"],
      C = [
        { id: "heartbeat", label: "第一次心跳" },
        { id: "movement", label: "第一次胎動" },
        { id: "ultrasound", label: "超音波" },
        { id: "screening", label: "篩檢" },
        { id: "ogtt", label: "糖水" },
        { id: "class", label: "上課" },
        { id: "nest", label: "準備家裡" },
        { id: "birth", label: "出生" },
        { id: "other", label: "其他" },
      ],
      $ = [
        {
          id: "photo",
          name: "第一次看見你",
          hint: "存下第一張超音波圖",
          tone: "peach",
        },
        {
          id: "heartbeat",
          name: "聽見心跳",
          hint: "日記標成第一次心跳",
          tone: "mint",
        },
        {
          id: "movement",
          name: "第一次胎動",
          hint: "日記標成第一次胎動",
          tone: "peach",
        },
        { id: "half", name: "半程英雄", hint: "滿 20 週", tone: "cream" },
        {
          id: "ogtt",
          name: "糖水通關",
          hint: "記下 24–28 週糖水這次產檢",
          tone: "lilac",
        },
        { id: "five", name: "陪產檢達人", hint: "記下 5 次產檢", tone: "mint" },
        {
          id: "streak7",
          name: "七日暖男",
          hint: "連續達標 7 天",
          tone: "peach",
        },
        {
          id: "streak30",
          name: "三十日暖男",
          hint: "連續達標 30 天",
          tone: "cream",
        },
        { id: "bag", name: "待產包完成", hint: "待產包全部打勾", tone: "mint" },
        { id: "term", name: "足月", hint: "滿 37 週", tone: "lilac" },
        {
          id: "hundred",
          name: "說了一百句",
          hint: "累計按「我說了」100 次",
          tone: "peach",
        },
        {
          id: "birth",
          name: "歡迎來到世界",
          hint: "在日記記下出生",
          tone: "cream",
        },
      ],
      D = [
        {
          id: 1,
          name: "暖暖光",
          from: 0,
          to: 3,
          nextWeek: 4,
          blurb: "還在很前面的日子，像一顆發著光的小細胞球。",
          skills: ["發光", "暖暖待著"],
          lines: [
            "我在這裡，小小的一點光。",
            "先不用急，我慢慢來。",
            "謝謝你把這裡弄得暖暖的。",
          ],
        },
        {
          id: 2,
          name: "種籽仔",
          from: 4,
          to: 5,
          nextWeek: 6,
          blurb: "小小一粒，帶著細細的胚芽，住進子宮裡。",
          skills: ["搖晃", "發芽"],
          lines: [
            "我像一粒種子，剛剛安頓好。",
            "輕一點就好，我在晃呢。",
            "媽媽休息的時候，我也在忙。",
          ],
        },
        {
          id: 3,
          name: "芽芽",
          from: 6,
          to: 7,
          nextWeek: 8,
          blurb: "身體彎彎的，心口開始一下一下地跳。",
          skills: ["心跳", "蜷著"],
          lines: [
            "聽，心口在跳喔。",
            "我彎成小小的 C。",
            "今天也在長大一點點。",
          ],
        },
        {
          id: 4,
          name: "划划",
          from: 8,
          to: 9,
          nextWeek: 10,
          blurb: "手腳像小槳，頭還占了身體好大一塊。",
          skills: ["划水", "蜷成一團"],
          lines: [
            "我的小手在划水。",
            "頭很大對不對，這是現在的樣子。",
            "陪媽媽去產檢，我可能會被看見。",
          ],
        },
        {
          id: 5,
          name: "指指",
          from: 10,
          to: 12,
          nextWeek: 13,
          blurb: "手指分開了，有時會把小手靠近臉。",
          skills: ["數手指", "彎手肘"],
          lines: [
            "我的手指分開囉。",
            "手肘會彎了，還在練習。",
            "第一孕期快走到一段落了。",
          ],
        },
        {
          id: 6,
          name: "透透",
          from: 13,
          to: 16,
          nextWeek: 17,
          blurb: "皮膚還薄薄的，粉粉透透，動作愈來愈連貫。",
          skills: ["揮手", "伸懶腰"],
          lines: [
            "我的皮膚還透透的。",
            "揮一下手，給你看。",
            "不用每天問有沒有動，我自己練。",
          ],
        },
        {
          id: 7,
          name: "踢踢",
          from: 17,
          to: 20,
          nextWeek: 21,
          blurb: "腿比較有力了，有些媽媽開始感覺到胎動。",
          skills: ["踢腿", "打嗝"],
          lines: [
            "踢你一下，有感覺嗎？",
            "每個人感覺到的時間不一樣。",
            "我在練習打嗝，像小泡泡。",
          ],
        },
        {
          id: 8,
          name: "聽聽",
          from: 21,
          to: 24,
          nextWeek: 25,
          blurb: "耳朵更靈敏，最愛聽爸爸說話的聲音。",
          skills: ["聽爸爸說話", "揮揮小手"],
          lines: [
            "今天爸爸的聲音，我聽得好清楚！",
            "你再多說一點，我在聽。",
            "低低的聲音我就認得。",
          ],
        },
        {
          id: 9,
          name: "睜睜",
          from: 25,
          to: 28,
          nextWeek: 29,
          blurb: "眼睛慢慢睜開，對熟悉的聲音會有反應。",
          skills: ["眨眼", "聽聲轉身"],
          lines: [
            "我睜一隻眼看這裡。",
            "熟悉的聲音我會動一動。",
            "脂肪慢慢多起來，圓一點了。",
          ],
        },
        {
          id: 10,
          name: "嘟嘟",
          from: 29,
          to: 32,
          nextWeek: 33,
          blurb: "圓嘟嘟的，會抓、會踢，頭髮也冒出來了。",
          skills: ["抓抓手", "踢一腳"],
          lines: [
            "我變圓了，踢起來比較有份量。",
            "空間變小，我會推你一下。",
            "待產的東西可以慢慢收了。",
          ],
        },
        {
          id: 11,
          name: "倒倒",
          from: 33,
          to: 36,
          nextWeek: 37,
          blurb: "很多寶寶這時會把頭轉向下，準備出生的方向。",
          skills: ["翻身", "頭朝下"],
          lines: [
            "我可能把頭轉下去了，也可能還沒。",
            "兩種都常見，產檢時再看。",
            "證件要放在找得到的地方。",
          ],
        },
        {
          id: 12,
          name: "等你",
          from: 37,
          to: 40,
          nextWeek: null,
          blurb: "足月之後的每一天都算數，我在這裡等你們。",
          skills: ["招手", "撒亮亮"],
          lines: [
            "我準備好了，但也許還想再等幾天。",
            "預產期不是截止日期。",
            "你先深呼吸，我跟媽媽一起。",
          ],
        },
      ];
    function M(e) {
      let t = Math.max(0, e);
      return D.find((e) => t >= e.from && t <= e.to) ?? D[D.length - 1];
    }
    function z(e) {
      return String(e).padStart(2, "0");
    }
    let S = () => ({
      setupComplete: !1,
      babyName: "小豆",
      partnerName: "老婆",
      dueDate: "",
      method: "edd",
      lmpDate: "",
      transferDate: "",
      embryoDay: 5,
      twins: !1,
      hospitalName: "",
      hospitalPhone: "",
    });
    function _(e) {
      return y.map((t) => ({
        id: t.id,
        group: t.group,
        title: t.title,
        week: t.week,
        weekEnd: t.weekEnd,
        date: f(e, t.week, 0),
        time: "",
        focus: t.focus,
        bring: t.bring || "",
        note: t.note,
        dateEdited: !1,
      }));
    }
    function T(e) {
      let t = "cesarean" === e.delivery ? "cesarean" : "vaginal";
      return e.bag.filter(
        (e) => !e.scope || "shared" === e.scope || e.scope === t,
      );
    }
    function W() {
      return "u" > typeof crypto && crypto.randomUUID
        ? crypto.randomUUID()
        : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
    }
    function q(e) {
      if (
        !e ||
        "object" != typeof e ||
        !e.profile?.dueDate ||
        !e.profile.setupComplete
      )
        return null;
      let t = { ...S(), ...e.profile, setupComplete: !0 };
      return {
        version: 1,
        profile: t,
        plans: aFixPlans(Array.isArray(e.plans) ? e.plans : [], t.dueDate),
        records: e.records ?? [],
        logs: e.logs ?? [],
        bag: (function (e) {
          let t = v.map((e) => ({ ...e, checked: !1 }));
          if (!e?.length) return t;
          let a = new Map(e.map((e) => [e.id, e]));
          return [
            ...t.map((e) => {
              let t = a.get(e.id);
              return t
                ? {
                    ...e,
                    checked: !!t.checked,
                    custom: t.custom,
                    updatedAt: t.updatedAt,
                  }
                : e;
            }),
            ...e.filter((e) => e.custom && !t.some((t) => t.id === e.id)),
          ];
        })(e.bag),
        todos: (function (e) {
          let t = F.map((e) => ({ ...e, checked: !1 }));
          if (!e?.length) return t;
          let a = new Map(e.map((e) => [e.id, e]));
          return [
            ...t.map((e) => {
              let t = a.get(e.id);
              return t
                ? {
                    ...e,
                    checked: !!t.checked,
                    updatedAt: t.updatedAt,
                    custom: t.custom,
                  }
                : e;
            }),
            ...e.filter((e) => e.custom && !t.some((t) => t.id === e.id)),
          ];
        })(e.todos),
        contractions: e.contractions ?? [],
        milestones: e.milestones ?? [],
        said: e.said ?? {},
        favorites: e.favorites ?? [],
        dadDone: e.dadDone ?? {},
        bonus: e.bonus ?? {},
        vitals: e.vitals ?? {},
        delivery: "cesarean" === e.delivery ? "cesarean" : "vaginal",
        seenForm: e.seenForm || M(b(t.dueDate).week).id,
        birth: e.birth,
        gameEnabled: !1 !== e.gameEnabled,
        sharePrefs: aPrefs(e.sharePrefs),
        postpartum: aPp(e.postpartum, e.birth),
        profileUpdatedAt: e.profileUpdatedAt || 0,
        saidAt: e.saidAt && "object" == typeof e.saidAt ? e.saidAt : {},
      };
    }
    function B(e, t) {
      let a = !!e.said[t],
        l = e.logs.some((e) => e.date === t && I(e)),
        s = Object.values(e.dadDone).some((e) => e === t);
      return {
        quote: a,
        log: l,
        task: s,
        points: 10 * !!a + 10 * !!l + 10 * !!s,
        bonus: e.bonus[t] ?? 0,
      };
    }
    function I(e) {
      return (
        null != e.mood ||
        null != e.nausea ||
        null != e.swelling ||
        null != e.sleep ||
        null != e.weight ||
        null != e.moves ||
        !!e.note?.trim()
      );
    }
    function L(e, t) {
      return B(e, t).points >= 20;
    }
    function O(e, t = m()) {
      let a = d(t);
      L(e, t) || (a = x(a, -1));
      let l = 0,
        s = 0,
        n = new Set();
      for (let t = 0; t < 420; t += 1) {
        let t = c(a);
        if (L(e, t)) (l += 1), (s = 0);
        else {
          if ((s += 1) >= 2) break;
          let e = j(t);
          if (n.has(e)) break;
          n.add(e);
        }
        a = x(a, -1);
      }
      return l;
    }
    function R(e, t = new Date()) {
      return b(e.profile.dueDate, t);
    }
    function P(e, t = m()) {
      return [...e.plans]
        .filter((a) => !U(e, a.id) && a.date >= c(x(d(t), -1)))
        .sort((e, t) => (e.date + e.time).localeCompare(t.date + t.time))[0];
    }
    function U(e, t) {
      return e.records.some((e) => e.planId === t);
    }
    let G = "zhunba-v1",
      V = (0, i.createContext)(null);
    function H({ children: e }) {
      let [t, a] = (0, i.useState)(null),
        [l, s] = (0, i.useState)(!1),
        [n, r] = (0, i.useState)("");
      (0, i.useEffect)(() => {
        let e = window.setTimeout(() => {
          try {
            let e = localStorage.getItem(G);
            e && a(q(JSON.parse(e)));
          } catch {
            a(null);
          }
          s(!0);
        }, 0);
        return () => window.clearTimeout(e);
      }, []),
        (0, i.useEffect)(() => {
          if (l && t)
            try {
              localStorage.setItem(G, JSON.stringify(t)),
                window.setTimeout(() => r(""), 0);
            } catch {
              window.setTimeout(
                () =>
                  r(
                    "手機空間不夠，照片可能沒存上。請先匯出備份，或刪掉幾張舊的超音波圖。",
                  ),
                0,
              );
            }
        }, [t, l]);
      let d = (0, i.useMemo)(
        () => ({
          ready: l,
          state: t,
          persistError: n,
          update: (e) => a((t) => (t ? e(t) : t)),
          replace: (e) => a(q(e) ?? e),
          completeSetup: (e) => {
            var t, l;
            let s = b(e.dueDate);
            a(
              ((t = { ...e, setupComplete: !0 }),
              (l = M(s.week).id),
              {
                version: 1,
                profile: t,
                plans: _(t.dueDate),
                records: [],
                logs: [],
                bag: v.map((e) => ({ ...e, checked: !1 })),
                todos: F.map((e) => ({ ...e, checked: !1 })),
                contractions: [],
                milestones: [],
                said: {},
                favorites: [],
                dadDone: {},
                bonus: {},
                vitals: {},
                delivery: "vaginal",
                seenForm: l,
                gameEnabled: !0,
                sharePrefs: aPrefs(),
                postpartum: aPp(null, null),
                profileUpdatedAt: 0,
                saidAt: {},
              }),
            );
          },
          reset: () => {
            localStorage.removeItem(G), a(null);
          },
        }),
        [l, t, n],
      );
      return (0, o.jsx)(V.Provider, { value: d, children: e });
    }
    function Y() {
      let e = (0, i.useContext)(V);
      if (!e) throw Error("store");
      return e;
    }
    let J = (...e) => {
        let t = new Set();
        for (let a of e)
          if ("string" == typeof a) for (let e of a.split(/\s+/)) e && t.add(e);
        return [...t].join(" ");
      },
      Z = {
        xmlns: "http://www.w3.org/2000/svg",
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        "stroke-width": 2,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
      },
      K = (0, i.createContext)({}),
      Q = (0, i.forwardRef)(
        (
          {
            color: e,
            size: t,
            width: a,
            height: l,
            strokeWidth: s,
            absoluteStrokeWidth: n,
            nonScalingStroke: r,
            className: o = "",
            children: d,
            iconNode: c = [],
            icon: m = { node: c, aliases: [], size: 24 },
            ...x
          },
          u,
        ) => {
          let {
              size: h = 24,
              strokeWidth: p = 2,
              absoluteStrokeWidth: b = !1,
              nonScalingStroke: f = !1,
              color: g = "currentColor",
              className: w = "",
            } = (0, i.useContext)(K) ?? {},
            k =
              !!d ||
              ((e) => {
                if (null == e || "object" != typeof e) return !1;
                for (let t in e)
                  if (
                    Object.prototype.hasOwnProperty.call(e, t) &&
                    (t.startsWith("aria-") || "role" === t || "title" === t) &&
                    null != e[t]
                  )
                    return !0;
                return !1;
              })(x),
            [j, y, N = []] = (function (e, t = {}) {
              return (function (e, t = {}) {
                let a = t.attributeNames ?? {},
                  l = (e) => a[e] ?? e,
                  s = e.size ?? e.width ?? Z.width,
                  n = e.size ?? e.height ?? Z.height,
                  r =
                    e.aliases
                      ?.filter((e) => "string" == typeof e && "" !== e.trim())
                      .map((e) => `lucide-${e}`) ?? [],
                  o = [...(e.name ? [`lucide-${e.name}`] : []), ...r],
                  i = t.className?.split(" ").filter(Boolean) ?? [],
                  d =
                    !1 === t.includeDefaultClasses
                      ? J(...i)
                      : J("lucide", ...o, ...i),
                  c = t.strokeWidth ?? Z["stroke-width"];
                if (t.absoluteStrokeWidth) {
                  let a =
                    (Number(c) * Number(e.size ?? e.width ?? Z.width)) /
                    Number(t.size ?? t.width ?? Z.width);
                  Number.isFinite(a) && (c = a);
                }
                return [
                  "svg",
                  {
                    ...Object.entries(Z).reduce(
                      (e, [t, a]) => ((e[l(t)] = a), e),
                      {},
                    ),
                    ...("color" in t && t.color && { [l("stroke")]: t.color }),
                    ...("size" in t &&
                      null != t.size && {
                        [l("width")]: t.size,
                        [l("height")]: t.size,
                      }),
                    ...("width" in t &&
                      null != t.width && { [l("width")]: t.width }),
                    ...("height" in t &&
                      null != t.height && { [l("height")]: t.height }),
                    [l("stroke-width")]: c,
                    ...(d && { [l("class")]: d }),
                    [l("viewBox")]: `0 0 ${s} ${n}`,
                    ...(!1 === t.hasA11yProp
                      ? { [l("aria-hidden")]: "true" }
                      : {}),
                    ...("attributes" in t && t.attributes),
                  },
                  e.node.map((e) => {
                    let [a, s, n] = e,
                      r = t.nonScalingStroke
                        ? { [l("vector-effect")]: "non-scaling-stroke", ...s }
                        : s;
                    return n ? [a, r, n] : [a, r];
                  }),
                ];
              })(e, {
                ...t,
                attributeNames: {
                  ...t.attributeNames,
                  class: "className",
                  "stroke-width": "strokeWidth",
                  "stroke-linecap": "strokeLinecap",
                  "stroke-linejoin": "strokeLinejoin",
                  "vector-effect": "vectorEffect",
                },
              });
            })(m, {
              color: e ?? g,
              width: a ?? t ?? h,
              height: l ?? t ?? h,
              strokeWidth: s ?? p,
              absoluteStrokeWidth: n ?? b,
              nonScalingStroke: r ?? f,
              className: J(w, o),
              hasA11yProp: k,
              attributes: x,
            });
          return (0, i.createElement)(j, { ref: u, ...y }, [
            ...N.map(([e, t]) => (0, i.createElement)(e, t)),
            ...(Array.isArray(d) ? d : [d]),
          ]);
        },
      );
    function X(e, t = [], a = []) {
      let l,
        s =
          "string" == typeof e
            ? (function (e, t, a = []) {
                if (null == t)
                  throw Error(
                    "[lucide]: iconNode is required when icon name is used",
                  );
                return {
                  name: (e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g) ?? [])
                    .join("-")
                    .toLowerCase(),
                  size: 24,
                  node: t,
                  ...(a.length > 0 ? { aliases: a } : {}),
                };
              })(e, t, a)
            : e,
        n = (0, i.forwardRef)(({ className: e, ...t }, a) =>
          (0, i.createElement)(Q, { ref: a, icon: s, className: e, ...t }),
        );
      return (
        s.name &&
          (n.displayName =
            (l = ((e) => {
              let t = "",
                a = !1;
              for (let l of e) {
                if ("-" === l || "_" === l || l <= " ") {
                  a = t.length > 0;
                  continue;
                }
                0 === t.length
                  ? (t += l.toLowerCase())
                  : (t += a ? l.toUpperCase() : l),
                  (a = !1);
              }
              return t;
            })(s.name))
              .charAt(0)
              .toUpperCase() + l.slice(1)),
        n
      );
    }
    let ee = {
      name: "house",
      size: 24,
      node: [
        [
          "path",
          { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" },
        ],
        [
          "path",
          {
            d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
            key: "r6nss1",
          },
        ],
      ],
      aliases: ["home"],
    };
    ee.node;
    let et = X(ee),
      ea = {
        name: "layout-grid",
        size: 24,
        node: [
          [
            "rect",
            { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" },
          ],
          [
            "rect",
            {
              width: "7",
              height: "7",
              x: "14",
              y: "3",
              rx: "1",
              key: "6d4xhi",
            },
          ],
          [
            "rect",
            {
              width: "7",
              height: "7",
              x: "14",
              y: "14",
              rx: "1",
              key: "nxv5o0",
            },
          ],
          [
            "rect",
            {
              width: "7",
              height: "7",
              x: "3",
              y: "14",
              rx: "1",
              key: "1bb6yr",
            },
          ],
        ],
      };
    ea.node;
    let el = X(ea),
      es = {
        name: "list-checks",
        size: 24,
        node: [
          ["path", { d: "M13 5h8", key: "a7qcls" }],
          ["path", { d: "M13 12h8", key: "h98zly" }],
          ["path", { d: "M13 19h8", key: "c3s6r1" }],
          ["path", { d: "m3 17 2 2 4-4", key: "1jhpwq" }],
          ["path", { d: "m3 7 2 2 4-4", key: "1obspn" }],
        ],
      };
    es.node;
    let en = X(es),
      er = {
        name: "notebook-pen",
        size: 24,
        node: [
          [
            "path",
            {
              d: "M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4",
              key: "re6nr2",
            },
          ],
          ["path", { d: "M2 6h4", key: "aawbzj" }],
          ["path", { d: "M2 10h4", key: "l0bgd4" }],
          ["path", { d: "M2 14h4", key: "1gsvsf" }],
          ["path", { d: "M2 18h4", key: "1bu2t1" }],
          [
            "path",
            {
              d: "M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z",
              key: "pqwjuv",
            },
          ],
        ],
      };
    er.node;
    let eo = X(er);
    function ei(e) {
      let t = e.replace(/^\//, "");
      return `./${t}`;
    }
    let ed = (e = new Map(), t = null, a) => ({
        nextPart: e,
        validators: t,
        classGroupId: a,
      }),
      ec = [],
      em = (e, t, a) => {
        if (0 == e.length - t) return a.classGroupId;
        let l = e[t],
          s = a.nextPart.get(l);
        if (s) {
          let a = em(e, t + 1, s);
          if (a) return a;
        }
        let n = a.validators;
        if (null === n) return;
        let r = 0 === t ? e.join("-") : e.slice(t).join("-"),
          o = n.length;
        for (let e = 0; e < o; e++) {
          let t = n[e];
          if (t.validator(r)) return t.classGroupId;
        }
      },
      ex = (e, t) => {
        let a = ed();
        for (let l in e) eu(e[l], a, l, t);
        return a;
      },
      eu = (e, t, a, l) => {
        let s = e.length;
        for (let n = 0; n < s; n++) eh(e[n], t, a, l);
      },
      eh = (e, t, a, l) => {
        "string" == typeof e
          ? ep(e, t, a)
          : "function" == typeof e
            ? eb(e, t, a, l)
            : ef(e, t, a, l);
      },
      ep = (e, t, a) => {
        ("" === e ? t : eg(t, e)).classGroupId = a;
      },
      eb = (e, t, a, l) => {
        ew(e)
          ? eu(e(l), t, a, l)
          : (null === t.validators && (t.validators = []),
            t.validators.push({ classGroupId: a, validator: e }));
      },
      ef = (e, t, a, l) => {
        let s = Object.entries(e),
          n = s.length;
        for (let e = 0; e < n; e++) {
          let [n, r] = s[e];
          eu(r, eg(t, n), a, l);
        }
      },
      eg = (e, t) => {
        let a = e,
          l = t.split("-"),
          s = l.length;
        for (let e = 0; e < s; e++) {
          let t = l[e],
            s = a.nextPart.get(t);
          s || ((s = ed()), a.nextPart.set(t, s)), (a = s);
        }
        return a;
      },
      ew = (e) => "isThemeGetter" in e && !0 === e.isThemeGetter,
      ek = [],
      ej = (e, t, a, l, s) => ({
        modifiers: e,
        hasImportantModifier: t,
        baseClassName: a,
        maybePostfixModifierPosition: l,
        isExternal: s,
      }),
      ey = /\s+/,
      eN = (e) => {
        let t;
        if ("string" == typeof e) return e;
        let a = "";
        for (let l = 0; l < e.length; l++)
          e[l] && (t = eN(e[l])) && (a && (a += " "), (a += t));
        return a;
      },
      ev = [],
      eF = (e) => {
        let t = (t) => t[e] || ev;
        return (t.isThemeGetter = !0), (t.themeKey = e), t;
      },
      eE = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
      eA = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
      eC = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
      e$ = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
      eD =
        /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/,
      eM =
        /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i,
      ez =
        /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i,
      eS = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
      e_ =
        /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
      eT = (e) => eC.test(e),
      eW = (e) => !!e && !Number.isNaN(Number(e)),
      eq = (e) => !!e && Number.isInteger(Number(e)),
      eB = (e) => e.endsWith("%") && eW(e.slice(0, -1)),
      eI = (e) => e$.test(e),
      eL = () => !0,
      eO = (e) => eD.test(e) && !eM.test(e),
      eR = (e) => ez.test(e) && !eM.test(e),
      eP = () => !1,
      eU = (e) => eS.test(e),
      eG = (e) => e_.test(e),
      eV = (e) => !eJ(e) && !e8(e),
      eH = (e) =>
        e.startsWith("@container") &&
        (("/" === e[10] && void 0 !== e[11]) ||
          ("s" === e[11] && void 0 !== e[16] && e.startsWith("-size/", 10)) ||
          ("n" === e[11] && void 0 !== e[18] && e.startsWith("-normal/", 10))),
      eY = (e) => tl(e, to, eP),
      eJ = (e) => eE.test(e),
      eZ = (e) => tl(e, ti, eO),
      eK = (e) => tl(e, td, eR),
      eQ = (e) => tl(e, tc, eW),
      eX = (e) => tl(e, tx, eL),
      e0 = (e) => tl(e, tm, eP),
      e1 = (e) => tl(e, tn, eP),
      e2 = (e) => tl(e, tr, eG),
      e3 = (e) => tl(e, tu, eU),
      e8 = (e) => eA.test(e),
      e6 = (e) => ts(e, ti),
      e5 = (e) => ts(e, td, !0),
      e4 = (e) => ts(e, tm),
      e7 = (e) => ts(e, tn),
      e9 = (e) => ts(e, to),
      te = (e) => ts(e, tr),
      tt = (e) => ts(e, tu, !0),
      ta = (e) => ts(e, tx, !0),
      tl = (e, t, a) => {
        let l = eE.exec(e);
        return !!l && (l[1] ? t(l[1]) : a(l[2]));
      },
      ts = (e, t, a = !1) => {
        let l = eA.exec(e);
        return !!l && (l[1] ? t(l[1]) : a);
      },
      tn = (e) => "position" === e || "percentage" === e,
      tr = (e) => "image" === e || "url" === e,
      to = (e) => "length" === e || "size" === e || "bg-size" === e,
      ti = (e) => "length" === e,
      td = (e) => "color" !== e,
      tc = (e) => "number" === e,
      tm = (e) => "family-name" === e,
      tx = (e) => "number" === e || "weight" === e,
      tu = (e) => "shadow" === e,
      th =
        ((r = () => {
          let e = eF("color"),
            t = eF("font"),
            a = eF("text"),
            l = eF("font-weight"),
            s = eF("tracking"),
            n = eF("leading"),
            r = eF("breakpoint"),
            o = eF("container"),
            i = eF("spacing"),
            d = eF("radius"),
            c = eF("shadow"),
            m = eF("inset-shadow"),
            x = eF("text-shadow"),
            u = eF("drop-shadow"),
            h = eF("blur"),
            p = eF("perspective"),
            b = eF("aspect"),
            f = eF("ease"),
            g = eF("animate"),
            w = () => [
              "auto",
              "avoid",
              "all",
              "avoid-page",
              "page",
              "left",
              "right",
              "column",
            ],
            k = () => [
              "center",
              "top",
              "bottom",
              "left",
              "right",
              "top-left",
              "left-top",
              "top-right",
              "right-top",
              "bottom-right",
              "right-bottom",
              "bottom-left",
              "left-bottom",
            ],
            j = () => [...k(), e8, eJ],
            y = () => ["auto", "hidden", "clip", "visible", "scroll"],
            N = () => ["auto", "contain", "none"],
            v = () => [e8, eJ, i],
            F = () => [eT, "full", "auto", ...v()],
            E = () => [eq, "none", "subgrid", e8, eJ],
            A = () => ["auto", { span: ["full", eq, e8, eJ] }, eq, e8, eJ],
            C = () => [eq, "auto", e8, eJ],
            $ = () => ["auto", "min", "max", "fr", e8, eJ],
            D = () => [
              "start",
              "end",
              "center",
              "between",
              "around",
              "evenly",
              "stretch",
              "baseline",
              "center-safe",
              "end-safe",
            ],
            M = () => [
              "start",
              "end",
              "center",
              "stretch",
              "center-safe",
              "end-safe",
            ],
            z = () => ["auto", ...v()],
            S = () => [
              eT,
              "auto",
              "full",
              "dvw",
              "dvh",
              "lvw",
              "lvh",
              "svw",
              "svh",
              "min",
              "max",
              "fit",
              ...v(),
            ],
            _ = () => [
              o,
              eT,
              "screen",
              "full",
              "dvw",
              "lvw",
              "svw",
              "min",
              "max",
              "fit",
              ...v(),
            ],
            T = () => [
              eT,
              "screen",
              "full",
              "lh",
              "dvh",
              "lvh",
              "svh",
              "min",
              "max",
              "fit",
              ...v(),
            ],
            W = () => [e, e8, eJ],
            q = () => [...k(), e7, e1, { position: [e8, eJ] }],
            B = () => [
              "no-repeat",
              { repeat: ["", "x", "y", "space", "round"] },
            ],
            I = () => ["auto", "cover", "contain", e9, eY, { size: [e8, eJ] }],
            L = () => [eB, e6, eZ],
            O = () => ["", "none", "full", d, e8, eJ],
            R = () => ["", eW, e6, eZ],
            P = () => ["solid", "dashed", "dotted", "double"],
            U = () => [
              "normal",
              "multiply",
              "screen",
              "overlay",
              "darken",
              "lighten",
              "color-dodge",
              "color-burn",
              "hard-light",
              "soft-light",
              "difference",
              "exclusion",
              "hue",
              "saturation",
              "color",
              "luminosity",
            ],
            G = () => [eW, eB, e5, eK],
            V = () => ["", "none", h, e8, eJ],
            H = () => ["none", eW, e8, eJ],
            Y = () => ["none", eW, e8, eJ],
            J = () => [eW, e8, eJ],
            Z = () => [eT, "full", ...v()];
          return {
            cacheSize: 500,
            theme: {
              animate: ["spin", "ping", "pulse", "bounce"],
              aspect: ["video"],
              blur: [eI],
              breakpoint: [eI],
              color: [eL],
              container: [eI],
              "drop-shadow": [eI],
              ease: ["in", "out", "in-out"],
              font: [eV],
              "font-weight": [
                "thin",
                "extralight",
                "light",
                "normal",
                "medium",
                "semibold",
                "bold",
                "extrabold",
                "black",
              ],
              "inset-shadow": [eI],
              leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
              perspective: [
                "dramatic",
                "near",
                "normal",
                "midrange",
                "distant",
                "none",
              ],
              radius: [eI],
              shadow: [eI],
              spacing: ["px", eW],
              text: [eI],
              "text-shadow": [eI],
              tracking: [
                "tighter",
                "tight",
                "normal",
                "wide",
                "wider",
                "widest",
              ],
            },
            classGroups: {
              aspect: [{ aspect: ["auto", "square", eT, eJ, e8, b] }],
              container: ["container"],
              "container-type": [
                { "@container": ["", "normal", "size", e8, eJ] },
              ],
              "container-named": [eH],
              columns: [{ columns: [eW, "auto", eJ, e8, o] }],
              "break-after": [{ "break-after": w() }],
              "break-before": [{ "break-before": w() }],
              "break-inside": [
                {
                  "break-inside": [
                    "auto",
                    "avoid",
                    "avoid-page",
                    "avoid-column",
                  ],
                },
              ],
              "box-decoration": [{ "box-decoration": ["slice", "clone"] }],
              box: [{ box: ["border", "content"] }],
              display: [
                "block",
                "inline-block",
                "inline",
                "flex",
                "inline-flex",
                "table",
                "inline-table",
                "table-caption",
                "table-cell",
                "table-column",
                "table-column-group",
                "table-footer-group",
                "table-header-group",
                "table-row-group",
                "table-row",
                "flow-root",
                "grid",
                "inline-grid",
                "contents",
                "list-item",
                "hidden",
              ],
              sr: ["sr-only"],
              "not-sr": ["not-sr-only"],
              float: [{ float: ["right", "left", "none", "start", "end"] }],
              clear: [
                { clear: ["left", "right", "both", "none", "start", "end"] },
              ],
              isolation: ["isolate", "isolation-auto"],
              "object-fit": [
                { object: ["contain", "cover", "fill", "none", "scale-down"] },
              ],
              "object-position": [{ object: j() }],
              overflow: [{ overflow: y() }],
              "overflow-x": [{ "overflow-x": y() }],
              "overflow-y": [{ "overflow-y": y() }],
              overscroll: [{ overscroll: N() }],
              "overscroll-x": [{ "overscroll-x": N() }],
              "overscroll-y": [{ "overscroll-y": N() }],
              position: ["static", "fixed", "absolute", "relative", "sticky"],
              inset: [{ inset: F() }],
              "inset-x": [{ "inset-x": F() }],
              "inset-y": [{ "inset-y": F() }],
              start: [{ "inset-s": F(), start: F() }],
              end: [{ "inset-e": F(), end: F() }],
              "inset-bs": [{ "inset-bs": F() }],
              "inset-be": [{ "inset-be": F() }],
              top: [{ top: F() }],
              right: [{ right: F() }],
              bottom: [{ bottom: F() }],
              left: [{ left: F() }],
              visibility: ["visible", "invisible", "collapse"],
              z: [{ z: [eq, "auto", e8, eJ] }],
              basis: [{ basis: [eT, "full", "auto", o, ...v()] }],
              "flex-direction": [
                { flex: ["row", "row-reverse", "col", "col-reverse"] },
              ],
              "flex-wrap": [{ flex: ["nowrap", "wrap", "wrap-reverse"] }],
              flex: [{ flex: [eW, eT, "auto", "initial", "none", e8, eJ] }],
              grow: [{ grow: ["", eW, e8, eJ] }],
              shrink: [{ shrink: ["", eW, e8, eJ] }],
              order: [{ order: [eq, "first", "last", "none", e8, eJ] }],
              "grid-cols": [{ "grid-cols": E() }],
              "col-start-end": [{ col: A() }],
              "col-start": [{ "col-start": C() }],
              "col-end": [{ "col-end": C() }],
              "grid-rows": [{ "grid-rows": E() }],
              "row-start-end": [{ row: A() }],
              "row-start": [{ "row-start": C() }],
              "row-end": [{ "row-end": C() }],
              "grid-flow": [
                {
                  "grid-flow": [
                    "row",
                    "col",
                    "dense",
                    "row-dense",
                    "col-dense",
                  ],
                },
              ],
              "auto-cols": [{ "auto-cols": $() }],
              "auto-rows": [{ "auto-rows": $() }],
              gap: [{ gap: v() }],
              "gap-x": [{ "gap-x": v() }],
              "gap-y": [{ "gap-y": v() }],
              "justify-content": [{ justify: [...D(), "normal"] }],
              "justify-items": [{ "justify-items": [...M(), "normal"] }],
              "justify-self": [{ "justify-self": ["auto", ...M()] }],
              "align-content": [{ content: ["normal", ...D()] }],
              "align-items": [{ items: [...M(), { baseline: ["", "last"] }] }],
              "align-self": [
                { self: ["auto", ...M(), { baseline: ["", "last"] }] },
              ],
              "place-content": [{ "place-content": D() }],
              "place-items": [{ "place-items": [...M(), "baseline"] }],
              "place-self": [{ "place-self": ["auto", ...M()] }],
              p: [{ p: v() }],
              px: [{ px: v() }],
              py: [{ py: v() }],
              ps: [{ ps: v() }],
              pe: [{ pe: v() }],
              pbs: [{ pbs: v() }],
              pbe: [{ pbe: v() }],
              pt: [{ pt: v() }],
              pr: [{ pr: v() }],
              pb: [{ pb: v() }],
              pl: [{ pl: v() }],
              m: [{ m: z() }],
              mx: [{ mx: z() }],
              my: [{ my: z() }],
              ms: [{ ms: z() }],
              me: [{ me: z() }],
              mbs: [{ mbs: z() }],
              mbe: [{ mbe: z() }],
              mt: [{ mt: z() }],
              mr: [{ mr: z() }],
              mb: [{ mb: z() }],
              ml: [{ ml: z() }],
              "space-x": [{ "space-x": v() }],
              "space-x-reverse": ["space-x-reverse"],
              "space-y": [{ "space-y": v() }],
              "space-y-reverse": ["space-y-reverse"],
              size: [{ size: S() }],
              "inline-size": [{ inline: ["auto", ..._()] }],
              "min-inline-size": [{ "min-inline": ["auto", ..._()] }],
              "max-inline-size": [{ "max-inline": ["none", ..._()] }],
              "block-size": [{ block: ["auto", ...T()] }],
              "min-block-size": [{ "min-block": ["auto", ...T()] }],
              "max-block-size": [{ "max-block": ["none", ...T()] }],
              w: [{ w: [o, "screen", ...S()] }],
              "min-w": [{ "min-w": [o, "screen", "none", ...S()] }],
              "max-w": [
                {
                  "max-w": [
                    o,
                    "screen",
                    "none",
                    "prose",
                    { screen: [r] },
                    ...S(),
                  ],
                },
              ],
              h: [{ h: ["screen", "lh", ...S()] }],
              "min-h": [{ "min-h": ["screen", "lh", "none", ...S()] }],
              "max-h": [{ "max-h": ["screen", "lh", "none", ...S()] }],
              "font-size": [{ text: ["base", a, e6, eZ] }],
              "font-smoothing": ["antialiased", "subpixel-antialiased"],
              "font-style": ["italic", "not-italic"],
              "font-weight": [{ font: [l, ta, eX] }],
              "font-stretch": [
                {
                  "font-stretch": [
                    "ultra-condensed",
                    "extra-condensed",
                    "condensed",
                    "semi-condensed",
                    "normal",
                    "semi-expanded",
                    "expanded",
                    "extra-expanded",
                    "ultra-expanded",
                    eB,
                    eJ,
                  ],
                },
              ],
              "font-family": [{ font: [e4, e0, t] }],
              "font-features": [{ "font-features": [eJ] }],
              "fvn-normal": ["normal-nums"],
              "fvn-ordinal": ["ordinal"],
              "fvn-slashed-zero": ["slashed-zero"],
              "fvn-figure": ["lining-nums", "oldstyle-nums"],
              "fvn-spacing": ["proportional-nums", "tabular-nums"],
              "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
              tracking: [{ tracking: [s, e8, eJ] }],
              "line-clamp": [{ "line-clamp": [eW, "none", e8, eJ] }],
              leading: [{ leading: ["none", n, ...v()] }],
              "list-image": [{ "list-image": ["none", e8, eJ] }],
              "list-style-position": [{ list: ["inside", "outside"] }],
              "list-style-type": [
                { list: ["disc", "decimal", "none", e8, eJ] },
              ],
              "text-alignment": [
                {
                  text: ["left", "center", "right", "justify", "start", "end"],
                },
              ],
              "placeholder-color": [{ placeholder: W() }],
              "text-color": [{ text: W() }],
              "text-decoration": [
                "underline",
                "overline",
                "line-through",
                "no-underline",
              ],
              "text-decoration-style": [{ decoration: [...P(), "wavy"] }],
              "text-decoration-thickness": [
                { decoration: [eW, "from-font", "auto", e6, e7, eZ] },
              ],
              "text-decoration-color": [{ decoration: W() }],
              "underline-offset": [
                { "underline-offset": [eW, "auto", e8, eJ] },
              ],
              "text-transform": [
                "uppercase",
                "lowercase",
                "capitalize",
                "normal-case",
              ],
              "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
              "text-wrap": [{ text: ["wrap", "nowrap", "balance", "pretty"] }],
              indent: [{ indent: v() }],
              "tab-size": [{ tab: [eq, e8, eJ] }],
              "vertical-align": [
                {
                  align: [
                    "baseline",
                    "top",
                    "middle",
                    "bottom",
                    "text-top",
                    "text-bottom",
                    "sub",
                    "super",
                    e8,
                    eJ,
                  ],
                },
              ],
              whitespace: [
                {
                  whitespace: [
                    "normal",
                    "nowrap",
                    "pre",
                    "pre-line",
                    "pre-wrap",
                    "break-spaces",
                  ],
                },
              ],
              break: [{ break: ["normal", "words", "all", "keep"] }],
              wrap: [{ wrap: ["break-word", "anywhere", "normal"] }],
              hyphens: [{ hyphens: ["none", "manual", "auto"] }],
              content: [{ content: ["none", e8, eJ] }],
              "bg-attachment": [{ bg: ["fixed", "local", "scroll"] }],
              "bg-clip": [
                { "bg-clip": ["border", "padding", "content", "text"] },
              ],
              "bg-origin": [{ "bg-origin": ["border", "padding", "content"] }],
              "bg-position": [{ bg: q() }],
              "bg-repeat": [{ bg: B() }],
              "bg-size": [{ bg: I() }],
              "bg-image": [
                {
                  bg: [
                    "none",
                    {
                      linear: [
                        { to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"] },
                        eq,
                        e8,
                        eJ,
                      ],
                      radial: ["", e8, eJ],
                      conic: ["", eq, e8, eJ],
                    },
                    te,
                    e2,
                  ],
                },
              ],
              "bg-color": [{ bg: W() }],
              "gradient-from-pos": [{ from: L() }],
              "gradient-via-pos": [{ via: L() }],
              "gradient-to-pos": [{ to: L() }],
              "gradient-from": [{ from: W() }],
              "gradient-via": [{ via: W() }],
              "gradient-to": [{ to: W() }],
              rounded: [{ rounded: O() }],
              "rounded-s": [{ "rounded-s": O() }],
              "rounded-e": [{ "rounded-e": O() }],
              "rounded-t": [{ "rounded-t": O() }],
              "rounded-r": [{ "rounded-r": O() }],
              "rounded-b": [{ "rounded-b": O() }],
              "rounded-l": [{ "rounded-l": O() }],
              "rounded-ss": [{ "rounded-ss": O() }],
              "rounded-se": [{ "rounded-se": O() }],
              "rounded-ee": [{ "rounded-ee": O() }],
              "rounded-es": [{ "rounded-es": O() }],
              "rounded-tl": [{ "rounded-tl": O() }],
              "rounded-tr": [{ "rounded-tr": O() }],
              "rounded-br": [{ "rounded-br": O() }],
              "rounded-bl": [{ "rounded-bl": O() }],
              "border-w": [{ border: R() }],
              "border-w-x": [{ "border-x": R() }],
              "border-w-y": [{ "border-y": R() }],
              "border-w-s": [{ "border-s": R() }],
              "border-w-e": [{ "border-e": R() }],
              "border-w-bs": [{ "border-bs": R() }],
              "border-w-be": [{ "border-be": R() }],
              "border-w-t": [{ "border-t": R() }],
              "border-w-r": [{ "border-r": R() }],
              "border-w-b": [{ "border-b": R() }],
              "border-w-l": [{ "border-l": R() }],
              "divide-x": [{ "divide-x": R() }],
              "divide-x-reverse": ["divide-x-reverse"],
              "divide-y": [{ "divide-y": R() }],
              "divide-y-reverse": ["divide-y-reverse"],
              "border-style": [{ border: [...P(), "hidden", "none"] }],
              "divide-style": [{ divide: [...P(), "hidden", "none"] }],
              "border-color": [{ border: W() }],
              "border-color-x": [{ "border-x": W() }],
              "border-color-y": [{ "border-y": W() }],
              "border-color-s": [{ "border-s": W() }],
              "border-color-e": [{ "border-e": W() }],
              "border-color-bs": [{ "border-bs": W() }],
              "border-color-be": [{ "border-be": W() }],
              "border-color-t": [{ "border-t": W() }],
              "border-color-r": [{ "border-r": W() }],
              "border-color-b": [{ "border-b": W() }],
              "border-color-l": [{ "border-l": W() }],
              "divide-color": [{ divide: W() }],
              "outline-style": [{ outline: [...P(), "none", "hidden"] }],
              "outline-offset": [{ "outline-offset": [eW, e8, eJ] }],
              "outline-w": [{ outline: ["", eW, e6, eZ] }],
              "outline-color": [{ outline: W() }],
              shadow: [{ shadow: ["", "inner", "none", c, tt, e3] }],
              "shadow-color": [{ shadow: W() }],
              "inset-shadow": [{ "inset-shadow": ["none", m, tt, e3] }],
              "inset-shadow-color": [{ "inset-shadow": W() }],
              "ring-w": [{ ring: R() }],
              "ring-w-inset": ["ring-inset"],
              "ring-color": [{ ring: W() }],
              "ring-offset-w": [{ "ring-offset": [eW, eZ] }],
              "ring-offset-color": [{ "ring-offset": W() }],
              "inset-ring-w": [{ "inset-ring": R() }],
              "inset-ring-color": [{ "inset-ring": W() }],
              "text-shadow": [{ "text-shadow": ["none", x, tt, e3] }],
              "text-shadow-color": [{ "text-shadow": W() }],
              opacity: [{ opacity: [eW, e8, eJ] }],
              "mix-blend": [
                { "mix-blend": [...U(), "plus-darker", "plus-lighter"] },
              ],
              "bg-blend": [{ "bg-blend": U() }],
              "mask-clip": [
                {
                  "mask-clip": [
                    "border",
                    "padding",
                    "content",
                    "fill",
                    "stroke",
                    "view",
                  ],
                },
                "mask-no-clip",
              ],
              "mask-composite": [
                { mask: ["add", "subtract", "intersect", "exclude"] },
              ],
              "mask-image-linear-pos": [{ "mask-linear": [eW] }],
              "mask-image-linear-from-pos": [{ "mask-linear-from": G() }],
              "mask-image-linear-to-pos": [{ "mask-linear-to": G() }],
              "mask-image-linear-from-color": [{ "mask-linear-from": W() }],
              "mask-image-linear-to-color": [{ "mask-linear-to": W() }],
              "mask-image-t-from-pos": [{ "mask-t-from": G() }],
              "mask-image-t-to-pos": [{ "mask-t-to": G() }],
              "mask-image-t-from-color": [{ "mask-t-from": W() }],
              "mask-image-t-to-color": [{ "mask-t-to": W() }],
              "mask-image-r-from-pos": [{ "mask-r-from": G() }],
              "mask-image-r-to-pos": [{ "mask-r-to": G() }],
              "mask-image-r-from-color": [{ "mask-r-from": W() }],
              "mask-image-r-to-color": [{ "mask-r-to": W() }],
              "mask-image-b-from-pos": [{ "mask-b-from": G() }],
              "mask-image-b-to-pos": [{ "mask-b-to": G() }],
              "mask-image-b-from-color": [{ "mask-b-from": W() }],
              "mask-image-b-to-color": [{ "mask-b-to": W() }],
              "mask-image-l-from-pos": [{ "mask-l-from": G() }],
              "mask-image-l-to-pos": [{ "mask-l-to": G() }],
              "mask-image-l-from-color": [{ "mask-l-from": W() }],
              "mask-image-l-to-color": [{ "mask-l-to": W() }],
              "mask-image-x-from-pos": [{ "mask-x-from": G() }],
              "mask-image-x-to-pos": [{ "mask-x-to": G() }],
              "mask-image-x-from-color": [{ "mask-x-from": W() }],
              "mask-image-x-to-color": [{ "mask-x-to": W() }],
              "mask-image-y-from-pos": [{ "mask-y-from": G() }],
              "mask-image-y-to-pos": [{ "mask-y-to": G() }],
              "mask-image-y-from-color": [{ "mask-y-from": W() }],
              "mask-image-y-to-color": [{ "mask-y-to": W() }],
              "mask-image-radial": [{ "mask-radial": [e8, eJ] }],
              "mask-image-radial-from-pos": [{ "mask-radial-from": G() }],
              "mask-image-radial-to-pos": [{ "mask-radial-to": G() }],
              "mask-image-radial-from-color": [{ "mask-radial-from": W() }],
              "mask-image-radial-to-color": [{ "mask-radial-to": W() }],
              "mask-image-radial-shape": [{ mask: ["circle", "ellipse"] }],
              "mask-image-radial-size": [
                {
                  "mask-radial": [
                    {
                      closest: ["side", "corner"],
                      farthest: ["side", "corner"],
                    },
                  ],
                },
              ],
              "mask-image-radial-pos": [{ "mask-radial-at": k() }],
              "mask-image-conic-pos": [{ "mask-conic": [eW] }],
              "mask-image-conic-from-pos": [{ "mask-conic-from": G() }],
              "mask-image-conic-to-pos": [{ "mask-conic-to": G() }],
              "mask-image-conic-from-color": [{ "mask-conic-from": W() }],
              "mask-image-conic-to-color": [{ "mask-conic-to": W() }],
              "mask-mode": [{ mask: ["alpha", "luminance", "match"] }],
              "mask-origin": [
                {
                  "mask-origin": [
                    "border",
                    "padding",
                    "content",
                    "fill",
                    "stroke",
                    "view",
                  ],
                },
              ],
              "mask-position": [{ mask: q() }],
              "mask-repeat": [{ mask: B() }],
              "mask-size": [{ mask: I() }],
              "mask-type": [{ "mask-type": ["alpha", "luminance"] }],
              "mask-image": [{ mask: ["none", e8, eJ] }],
              filter: [{ filter: ["", "none", e8, eJ] }],
              blur: [{ blur: V() }],
              brightness: [{ brightness: [eW, e8, eJ] }],
              contrast: [{ contrast: [eW, e8, eJ] }],
              "drop-shadow": [{ "drop-shadow": ["", "none", u, tt, e3] }],
              "drop-shadow-color": [{ "drop-shadow": W() }],
              grayscale: [{ grayscale: ["", eW, e8, eJ] }],
              "hue-rotate": [{ "hue-rotate": [eW, e8, eJ] }],
              invert: [{ invert: ["", eW, e8, eJ] }],
              saturate: [{ saturate: [eW, e8, eJ] }],
              sepia: [{ sepia: ["", eW, e8, eJ] }],
              "backdrop-filter": [{ "backdrop-filter": ["", "none", e8, eJ] }],
              "backdrop-blur": [{ "backdrop-blur": V() }],
              "backdrop-brightness": [{ "backdrop-brightness": [eW, e8, eJ] }],
              "backdrop-contrast": [{ "backdrop-contrast": [eW, e8, eJ] }],
              "backdrop-grayscale": [
                { "backdrop-grayscale": ["", eW, e8, eJ] },
              ],
              "backdrop-hue-rotate": [{ "backdrop-hue-rotate": [eW, e8, eJ] }],
              "backdrop-invert": [{ "backdrop-invert": ["", eW, e8, eJ] }],
              "backdrop-opacity": [{ "backdrop-opacity": [eW, e8, eJ] }],
              "backdrop-saturate": [{ "backdrop-saturate": [eW, e8, eJ] }],
              "backdrop-sepia": [{ "backdrop-sepia": ["", eW, e8, eJ] }],
              "border-collapse": [{ border: ["collapse", "separate"] }],
              "border-spacing": [{ "border-spacing": v() }],
              "border-spacing-x": [{ "border-spacing-x": v() }],
              "border-spacing-y": [{ "border-spacing-y": v() }],
              "table-layout": [{ table: ["auto", "fixed"] }],
              caption: [{ caption: ["top", "bottom"] }],
              transition: [
                {
                  transition: [
                    "",
                    "all",
                    "colors",
                    "opacity",
                    "shadow",
                    "transform",
                    "none",
                    e8,
                    eJ,
                  ],
                },
              ],
              "transition-behavior": [{ transition: ["normal", "discrete"] }],
              duration: [{ duration: [eW, "initial", e8, eJ] }],
              ease: [{ ease: ["linear", "initial", f, e8, eJ] }],
              delay: [{ delay: [eW, e8, eJ] }],
              animate: [{ animate: ["none", g, e8, eJ] }],
              backface: [{ backface: ["hidden", "visible"] }],
              perspective: [{ perspective: [p, e8, eJ] }],
              "perspective-origin": [{ "perspective-origin": j() }],
              rotate: [{ rotate: H() }],
              "rotate-x": [{ "rotate-x": H() }],
              "rotate-y": [{ "rotate-y": H() }],
              "rotate-z": [{ "rotate-z": H() }],
              scale: [{ scale: Y() }],
              "scale-x": [{ "scale-x": Y() }],
              "scale-y": [{ "scale-y": Y() }],
              "scale-z": [{ "scale-z": Y() }],
              "scale-3d": ["scale-3d"],
              skew: [{ skew: J() }],
              "skew-x": [{ "skew-x": J() }],
              "skew-y": [{ "skew-y": J() }],
              transform: [{ transform: [e8, eJ, "", "none", "gpu", "cpu"] }],
              "transform-origin": [{ origin: j() }],
              "transform-style": [{ transform: ["3d", "flat"] }],
              translate: [{ translate: Z() }],
              "translate-x": [{ "translate-x": Z() }],
              "translate-y": [{ "translate-y": Z() }],
              "translate-z": [{ "translate-z": Z() }],
              "translate-none": ["translate-none"],
              zoom: [{ zoom: [eq, e8, eJ] }],
              accent: [{ accent: W() }],
              appearance: [{ appearance: ["none", "auto"] }],
              "caret-color": [{ caret: W() }],
              "color-scheme": [
                {
                  scheme: [
                    "normal",
                    "dark",
                    "light",
                    "light-dark",
                    "only-dark",
                    "only-light",
                  ],
                },
              ],
              cursor: [
                {
                  cursor: [
                    "auto",
                    "default",
                    "pointer",
                    "wait",
                    "text",
                    "move",
                    "help",
                    "not-allowed",
                    "none",
                    "context-menu",
                    "progress",
                    "cell",
                    "crosshair",
                    "vertical-text",
                    "alias",
                    "copy",
                    "no-drop",
                    "grab",
                    "grabbing",
                    "all-scroll",
                    "col-resize",
                    "row-resize",
                    "n-resize",
                    "e-resize",
                    "s-resize",
                    "w-resize",
                    "ne-resize",
                    "nw-resize",
                    "se-resize",
                    "sw-resize",
                    "ew-resize",
                    "ns-resize",
                    "nesw-resize",
                    "nwse-resize",
                    "zoom-in",
                    "zoom-out",
                    e8,
                    eJ,
                  ],
                },
              ],
              "field-sizing": [{ "field-sizing": ["fixed", "content"] }],
              "pointer-events": [{ "pointer-events": ["auto", "none"] }],
              resize: [{ resize: ["none", "", "y", "x"] }],
              "scroll-behavior": [{ scroll: ["auto", "smooth"] }],
              "scrollbar-thumb-color": [{ "scrollbar-thumb": W() }],
              "scrollbar-track-color": [{ "scrollbar-track": W() }],
              "scrollbar-gutter": [
                { "scrollbar-gutter": ["auto", "stable", "both"] },
              ],
              "scrollbar-w": [{ scrollbar: ["auto", "thin", "none"] }],
              "scroll-m": [{ "scroll-m": v() }],
              "scroll-mx": [{ "scroll-mx": v() }],
              "scroll-my": [{ "scroll-my": v() }],
              "scroll-ms": [{ "scroll-ms": v() }],
              "scroll-me": [{ "scroll-me": v() }],
              "scroll-mbs": [{ "scroll-mbs": v() }],
              "scroll-mbe": [{ "scroll-mbe": v() }],
              "scroll-mt": [{ "scroll-mt": v() }],
              "scroll-mr": [{ "scroll-mr": v() }],
              "scroll-mb": [{ "scroll-mb": v() }],
              "scroll-ml": [{ "scroll-ml": v() }],
              "scroll-p": [{ "scroll-p": v() }],
              "scroll-px": [{ "scroll-px": v() }],
              "scroll-py": [{ "scroll-py": v() }],
              "scroll-ps": [{ "scroll-ps": v() }],
              "scroll-pe": [{ "scroll-pe": v() }],
              "scroll-pbs": [{ "scroll-pbs": v() }],
              "scroll-pbe": [{ "scroll-pbe": v() }],
              "scroll-pt": [{ "scroll-pt": v() }],
              "scroll-pr": [{ "scroll-pr": v() }],
              "scroll-pb": [{ "scroll-pb": v() }],
              "scroll-pl": [{ "scroll-pl": v() }],
              "snap-align": [
                { snap: ["start", "end", "center", "align-none"] },
              ],
              "snap-stop": [{ snap: ["normal", "always"] }],
              "snap-type": [{ snap: ["none", "x", "y", "both"] }],
              "snap-strictness": [{ snap: ["mandatory", "proximity"] }],
              touch: [{ touch: ["auto", "none", "manipulation"] }],
              "touch-x": [{ "touch-pan": ["x", "left", "right"] }],
              "touch-y": [{ "touch-pan": ["y", "up", "down"] }],
              "touch-pz": ["touch-pinch-zoom"],
              select: [{ select: ["none", "text", "all", "auto"] }],
              "will-change": [
                {
                  "will-change": [
                    "auto",
                    "scroll",
                    "contents",
                    "transform",
                    e8,
                    eJ,
                  ],
                },
              ],
              fill: [{ fill: ["none", ...W()] }],
              "stroke-w": [{ stroke: [eW, e6, eZ, eQ] }],
              stroke: [{ stroke: ["none", ...W()] }],
              "forced-color-adjust": [
                { "forced-color-adjust": ["auto", "none"] },
              ],
            },
            conflictingClassGroups: {
              "container-named": ["container-type"],
              overflow: ["overflow-x", "overflow-y"],
              overscroll: ["overscroll-x", "overscroll-y"],
              inset: [
                "inset-x",
                "inset-y",
                "inset-bs",
                "inset-be",
                "start",
                "end",
                "top",
                "right",
                "bottom",
                "left",
              ],
              "inset-x": ["start", "end", "right", "left"],
              "inset-y": ["inset-bs", "inset-be", "top", "bottom"],
              flex: ["basis", "grow", "shrink"],
              gap: ["gap-x", "gap-y"],
              "place-content": ["align-content", "justify-content"],
              "place-items": ["align-items", "justify-items"],
              "place-self": ["align-self", "justify-self"],
              p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
              px: ["ps", "pe", "pr", "pl"],
              py: ["pbs", "pbe", "pt", "pb"],
              m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
              mx: ["ms", "me", "mr", "ml"],
              my: ["mbs", "mbe", "mt", "mb"],
              size: ["w", "h"],
              "fvn-normal": [
                "fvn-ordinal",
                "fvn-slashed-zero",
                "fvn-figure",
                "fvn-spacing",
                "fvn-fraction",
              ],
              "fvn-ordinal": ["fvn-normal"],
              "fvn-slashed-zero": ["fvn-normal"],
              "fvn-figure": ["fvn-normal"],
              "fvn-spacing": ["fvn-normal"],
              "fvn-fraction": ["fvn-normal"],
              "line-clamp": ["display", "overflow"],
              sr: [
                "not-sr",
                "position",
                "size",
                "w",
                "h",
                "p",
                "px",
                "py",
                "ps",
                "pe",
                "pbs",
                "pbe",
                "pt",
                "pr",
                "pb",
                "pl",
                "m",
                "mx",
                "my",
                "ms",
                "me",
                "mbs",
                "mbe",
                "mt",
                "mr",
                "mb",
                "ml",
                "overflow",
                "overflow-x",
                "overflow-y",
                "whitespace",
              ],
              "not-sr": ["sr"],
              rounded: [
                "rounded-s",
                "rounded-e",
                "rounded-t",
                "rounded-r",
                "rounded-b",
                "rounded-l",
                "rounded-ss",
                "rounded-se",
                "rounded-ee",
                "rounded-es",
                "rounded-tl",
                "rounded-tr",
                "rounded-br",
                "rounded-bl",
              ],
              "rounded-s": ["rounded-ss", "rounded-es"],
              "rounded-e": ["rounded-se", "rounded-ee"],
              "rounded-t": ["rounded-tl", "rounded-tr"],
              "rounded-r": ["rounded-tr", "rounded-br"],
              "rounded-b": ["rounded-br", "rounded-bl"],
              "rounded-l": ["rounded-tl", "rounded-bl"],
              "border-spacing": ["border-spacing-x", "border-spacing-y"],
              "border-w": [
                "border-w-x",
                "border-w-y",
                "border-w-s",
                "border-w-e",
                "border-w-bs",
                "border-w-be",
                "border-w-t",
                "border-w-r",
                "border-w-b",
                "border-w-l",
              ],
              "border-w-x": [
                "border-w-s",
                "border-w-e",
                "border-w-r",
                "border-w-l",
              ],
              "border-w-y": [
                "border-w-bs",
                "border-w-be",
                "border-w-t",
                "border-w-b",
              ],
              "border-color": [
                "border-color-x",
                "border-color-y",
                "border-color-s",
                "border-color-e",
                "border-color-bs",
                "border-color-be",
                "border-color-t",
                "border-color-r",
                "border-color-b",
                "border-color-l",
              ],
              "border-color-x": [
                "border-color-s",
                "border-color-e",
                "border-color-r",
                "border-color-l",
              ],
              "border-color-y": [
                "border-color-bs",
                "border-color-be",
                "border-color-t",
                "border-color-b",
              ],
              "mask-image-x-from-pos": [
                "mask-image-r-from-pos",
                "mask-image-l-from-pos",
              ],
              "mask-image-x-to-pos": [
                "mask-image-r-to-pos",
                "mask-image-l-to-pos",
              ],
              "mask-image-x-from-color": [
                "mask-image-r-from-color",
                "mask-image-l-from-color",
              ],
              "mask-image-x-to-color": [
                "mask-image-r-to-color",
                "mask-image-l-to-color",
              ],
              "mask-image-y-from-pos": [
                "mask-image-t-from-pos",
                "mask-image-b-from-pos",
              ],
              "mask-image-y-to-pos": [
                "mask-image-t-to-pos",
                "mask-image-b-to-pos",
              ],
              "mask-image-y-from-color": [
                "mask-image-t-from-color",
                "mask-image-b-from-color",
              ],
              "mask-image-y-to-color": [
                "mask-image-t-to-color",
                "mask-image-b-to-color",
              ],
              translate: ["translate-x", "translate-y", "translate-none"],
              "translate-none": [
                "translate",
                "translate-x",
                "translate-y",
                "translate-z",
              ],
              "scroll-m": [
                "scroll-mx",
                "scroll-my",
                "scroll-ms",
                "scroll-me",
                "scroll-mbs",
                "scroll-mbe",
                "scroll-mt",
                "scroll-mr",
                "scroll-mb",
                "scroll-ml",
              ],
              "scroll-mx": ["scroll-ms", "scroll-me", "scroll-mr", "scroll-ml"],
              "scroll-my": [
                "scroll-mbs",
                "scroll-mbe",
                "scroll-mt",
                "scroll-mb",
              ],
              "scroll-p": [
                "scroll-px",
                "scroll-py",
                "scroll-ps",
                "scroll-pe",
                "scroll-pbs",
                "scroll-pbe",
                "scroll-pt",
                "scroll-pr",
                "scroll-pb",
                "scroll-pl",
              ],
              "scroll-px": ["scroll-ps", "scroll-pe", "scroll-pr", "scroll-pl"],
              "scroll-py": [
                "scroll-pbs",
                "scroll-pbe",
                "scroll-pt",
                "scroll-pb",
              ],
              touch: ["touch-x", "touch-y", "touch-pz"],
              "touch-x": ["touch"],
              "touch-y": ["touch"],
              "touch-pz": ["touch"],
            },
            conflictingClassGroupModifiers: { "font-size": ["leading"] },
            postfixLookupClassGroups: ["container-type"],
            orderSensitiveModifiers: [
              "*",
              "**",
              "after",
              "backdrop",
              "before",
              "details-content",
              "file",
              "first-letter",
              "first-line",
              "marker",
              "placeholder",
              "selection",
            ],
          };
        }),
        (n = (e) => {
          let s = a(e);
          if (s) return s;
          let n = ((e, t) => {
            let {
                parseClassName: a,
                getClassGroupId: l,
                getConflictingClassGroupIds: s,
                sortModifiers: n,
                postfixLookupClassGroupIds: r,
              } = t,
              o = [],
              i = e.trim().split(ey),
              d = "";
            for (let e = i.length - 1; e >= 0; e -= 1) {
              let t,
                c = i[e],
                {
                  isExternal: m,
                  modifiers: x,
                  hasImportantModifier: u,
                  baseClassName: h,
                  maybePostfixModifierPosition: p,
                } = a(c);
              if (m) {
                d = c + (d.length > 0 ? " " + d : d);
                continue;
              }
              let b = !!p;
              if (b) {
                let e = (t = l(h.substring(0, p))) && r[t] ? l(h) : void 0;
                e && e !== t && ((t = e), (b = !1));
              } else t = l(h);
              if (!t) {
                if (!b || !(t = l(h))) {
                  d = c + (d.length > 0 ? " " + d : d);
                  continue;
                }
                b = !1;
              }
              let f =
                  0 === x.length ? "" : 1 === x.length ? x[0] : n(x).join(":"),
                g = u ? f + "!" : f,
                w = g + t;
              if (o.indexOf(w) > -1) continue;
              o.push(w);
              let k = s(t, b);
              for (let e = 0; e < k.length; ++e) {
                let t = k[e];
                o.push(g + t);
              }
              d = c + (d.length > 0 ? " " + d : d);
            }
            return d;
          })(e, t);
          return l(e, n), n;
        }),
        (s = (e) => {
          var o;
          let i;
          return (
            (a = (t = {
              cache: ((e) => {
                if (e < 1) return { get: () => void 0, set: () => {} };
                let t = 0,
                  a = Object.create(null),
                  l = Object.create(null),
                  s = (s, n) => {
                    (a[s] = n),
                      ++t > e && ((t = 0), (l = a), (a = Object.create(null)));
                  };
                return {
                  get(e) {
                    let t = a[e];
                    return void 0 !== t
                      ? t
                      : void 0 !== (t = l[e])
                        ? (s(e, t), t)
                        : void 0;
                  },
                  set(e, t) {
                    e in a ? (a[e] = t) : s(e, t);
                  },
                };
              })((o = [].reduce((e, t) => t(e), r())).cacheSize),
              parseClassName: ((e) => {
                let { prefix: t, experimentalParseClassName: a } = e,
                  l = (e) => {
                    let t,
                      a = [],
                      l = 0,
                      s = 0,
                      n = 0,
                      r = e.length;
                    for (let o = 0; o < r; o++) {
                      let i = e[o];
                      if (0 === l && 0 === s) {
                        if (":" === i) {
                          a.push(e.slice(n, o)), (n = o + 1);
                          continue;
                        }
                        if ("/" === i) {
                          t = o;
                          continue;
                        }
                      }
                      if ("[" === i) l++;
                      else if ("]" === i) l--;
                      else if ("(" === i) s++;
                      else if (")" === i) s--;
                      else if ("\\" === i) o++;
                      else if ('"' === i || "'" === i)
                        for (; ++o < r; ) {
                          let t = e[o];
                          if ("\\" === t) o++;
                          else if (t === i) break;
                        }
                    }
                    let o = 0 === a.length ? e : e.slice(n),
                      i = o,
                      d = !1;
                    o.endsWith("!")
                      ? ((i = o.slice(0, -1)), (d = !0))
                      : o.startsWith("!") && ((i = o.slice(1)), (d = !0));
                    let c = d && o.startsWith("!") ? 1 : 0;
                    return ej(a, d, i, t && t > n ? t - n - c : void 0);
                  };
                if (t) {
                  let e = t + ":",
                    a = l;
                  l = (t) =>
                    t.startsWith(e)
                      ? a(t.slice(e.length))
                      : ej(ek, !1, t, void 0, !0);
                }
                if (a) {
                  let e = l;
                  l = (t) => a({ className: t, parseClassName: e });
                }
                return l;
              })(o),
              sortModifiers:
                ((i = new Map()),
                o.orderSensitiveModifiers.forEach((e, t) => {
                  i.set(e, 1e6 + t);
                }),
                (e) => {
                  let t = [],
                    a = [];
                  for (let l = 0; l < e.length; l++) {
                    let s = e[l],
                      n = "[" === s[0],
                      r = i.has(s);
                    n || r
                      ? (a.length > 0 && (a.sort(), t.push(...a), (a = [])),
                        t.push(s))
                      : a.push(s);
                  }
                  return a.length > 0 && (a.sort(), t.push(...a)), t;
                }),
              postfixLookupClassGroupIds: ((e) => {
                let t = Object.create(null),
                  a = e.postfixLookupClassGroups;
                if (a) for (let e = 0; e < a.length; e++) t[a[e]] = !0;
                return t;
              })(o),
              ...((e) => {
                let t = ((e) => {
                    let { theme: t, classGroups: a } = e;
                    return ex(a, t);
                  })(e),
                  {
                    conflictingClassGroups: a,
                    conflictingClassGroupModifiers: l,
                  } = e;
                return {
                  getClassGroupId: (e) => {
                    if (e.startsWith("[") && e.endsWith("]")) {
                      var a;
                      let t, l, s;
                      return -1 === (a = e).slice(1, -1).indexOf(":")
                        ? void 0
                        : ((l = (t = a.slice(1, -1)).indexOf(":")),
                          (s = t.slice(0, l)) ? "arbitrary.." + s : void 0);
                    }
                    let l = e.split("-"),
                      s = +("" === l[0] && l.length > 1);
                    return em(l, s, t);
                  },
                  getConflictingClassGroupIds: (e, t) => {
                    if (t) {
                      let t = l[e],
                        s = a[e];
                      if (t) {
                        if (s) {
                          let e = Array(s.length + t.length);
                          for (let t = 0; t < s.length; t++) e[t] = s[t];
                          for (let a = 0; a < t.length; a++)
                            e[s.length + a] = t[a];
                          return e;
                        }
                        return t;
                      }
                      return s || ec;
                    }
                    return a[e] || ec;
                  },
                };
              })(o),
            }).cache.get),
            (l = t.cache.set),
            (s = n),
            n(e)
          );
        }),
        (...e) =>
          s(
            ((...e) => {
              let t,
                a,
                l = 0,
                s = "";
              for (; l < e.length; )
                (t = e[l++]) && (a = eN(t)) && (s && (s += " "), (s += a));
              return s;
            })(...e),
          ));
    function tp(...e) {
      return th(
        (function () {
          for (var e, t, a = 0, l = "", s = arguments.length; a < s; a++)
            (e = arguments[a]) &&
              (t = (function e(t) {
                var a,
                  l,
                  s = "";
                if ("string" == typeof t || "number" == typeof t) s += t;
                else if ("object" == typeof t)
                  if (Array.isArray(t)) {
                    var n = t.length;
                    for (a = 0; a < n; a++)
                      t[a] && (l = e(t[a])) && (s && (s += " "), (s += l));
                  } else for (l in t) t[l] && (s && (s += " "), (s += l));
                return s;
              })(e)) &&
              (l && (l += " "), (l += t));
          return l;
        })(e),
      );
    }
    function tb({ children: e, nav: t }) {
      return (0, o.jsxs)("div", {
        className:
          "mx-auto min-h-dvh w-full max-w-[430px] bg-[#FFF8F5] text-[#3F3A37]",
        children: [
          (0, o.jsx)("div", {
            className:
              "px-4 pt-[max(12px,env(safe-area-inset-top))] pb-[calc(84px+env(safe-area-inset-bottom))]",
            children: e,
          }),
          t,
        ],
      });
    }
    function tf({ children: e, className: t }) {
      return (0, o.jsx)("section", {
        className: tp(
          "rounded-[20px] bg-white p-4 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
          t,
        ),
        children: e,
      });
    }
    function tg({ children: e, onClick: t, type: a = "button", disabled: l }) {
      return (0, o.jsx)("button", {
        type: a,
        disabled: l,
        onClick: t,
        className:
          "flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F4A48A] text-[16px] font-extrabold text-white shadow-[0_8px_18px_rgba(244,164,138,0.35)] disabled:opacity-40",
        children: e,
      });
    }
    function tw({
      form: e,
      nap: t,
      boop: a,
      kick: l,
      heartbeat: s,
      className: n,
    }) {
      let r = ei(`baby/form${z(e.id)}.png`);
      return (0, o.jsxs)("div", {
        className: tp(
          "relative mx-auto aspect-square w-full max-w-[280px] overflow-hidden",
          t && "nap",
          n,
        ),
        children: [
          (0, o.jsx)("div", {
            className:
              "absolute inset-[8%] rounded-full bg-[radial-gradient(circle,#FFF6D9_0%,#FFF8F5_70%)]",
          }),
          (0, o.jsx)("span", {
            className: "spark absolute top-[12%] left-[16%] text-[#F5D98B]",
            children: "✦",
          }),
          (0, o.jsx)("span", {
            className: "spark absolute top-[20%] right-[12%] text-[#F4A48A]",
            style: { animationDelay: "0.6s" },
            children: "✦",
          }),
          (0, o.jsx)("span", {
            className: "spark absolute bottom-[16%] left-[18%] text-[#F5D98B]",
            style: { animationDelay: "1.1s" },
            children: "✦",
          }),
          (0, o.jsx)("div", {
            className: tp("baby-bob absolute inset-0", a && "baby-boop"),
            children: (0, o.jsx)("img", {
              src: r,
              alt: `${e.name}，第 ${e.from} 到 ${e.to} 週的原創寶寶`,
              className: tp(
                "baby-breathe h-full w-full object-contain",
                l && "baby-kick",
                s && "heart-pulse",
              ),
            }),
          }),
          t
            ? (0, o.jsx)("span", {
                className:
                  "zzz pointer-events-none absolute top-[18%] right-[18%] text-sm font-extrabold text-[#B7C4F0]",
                children: "z",
              })
            : null,
        ],
      });
    }
    let tk = [
      { id: "home", label: "首頁", icon: et },
      { id: "log", label: "紀錄", icon: eo },
      { id: "dex", label: "圖鑑", icon: el },
      { id: "tasks", label: "任務", icon: en },
    ];
    function tj({ tab: e, onChange: t }) {
      return (0, o.jsx)("nav", {
        className:
          "fixed bottom-0 left-1/2 z-30 w-full max-w-[430px] -translate-x-1/2 border-t border-[#F0E8E3] bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur",
        children: (0, o.jsx)("div", {
          className: "grid grid-cols-4 px-1 pt-1",
          children: tk.map((a) => {
            let l = a.id === e,
              s = a.icon;
            return (0, o.jsxs)(
              "button",
              {
                type: "button",
                onClick: () => t(a.id),
                className: tp(
                  "flex flex-col items-center gap-0.5 py-2 text-[11px] font-bold",
                  l ? "text-[#E8896C]" : "text-[#A8A29E]",
                ),
                children: [
                  (0, o.jsx)(s, { size: 22, strokeWidth: l ? 2.4 : 1.8 }),
                  a.label,
                ],
              },
              a.id,
            );
          }),
        }),
      });
    }
    let ty = {
      name: "chevron-left",
      size: 24,
      node: [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]],
    };
    ty.node;
    let tN = X(ty),
      tv = {
        name: "share",
        size: 24,
        node: [
          ["path", { d: "M12 2v13", key: "1km8f5" }],
          ["path", { d: "m16 6-4-4-4 4", key: "13yo43" }],
          [
            "path",
            { d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8", key: "1b2hhj" },
          ],
        ],
      };
    tv.node;
    let tF = X(tv);
    function tE({ onDone: e, onJoin: joinFn }) {
      let [t, a] = (0, i.useState)(0),
        [l, s] = (0, i.useState)("edd"),
        [n, r] = (0, i.useState)(""),
        [m, u] = (0, i.useState)(""),
        [p, f] = (0, i.useState)(!1),
        [g, w] = (0, i.useState)(!1),
        [j, y] = (0, i.useState)(""),
        [N, v] = (0, i.useState)(5),
        [F, E] = (0, i.useState)("小豆"),
        [A, C] = (0, i.useState)("老婆"),
        [jc, setJc] = (0, i.useState)(""),
        [jp, setJp] = (0, i.useState)(""),
        [jm, setJm] = (0, i.useState)(""),
        $ =
          g && j
            ? c(x(d(j), 3 === N ? 263 : 5 === N ? 261 : 260))
            : "lmp" === l && m
              ? h(m)
              : n,
        D = $ ? b($) : null,
        z = M(D?.week ?? 0),
        _ = !!$,
        T = (0, i.useMemo)(() => {
          if (!D || !$) return null;
          let e = D.daysUntil;
          return {
            untilText:
              e > 0
                ? `約 ${e} 天後見面`
                : 0 === e
                  ? "預產期就是今天"
                  : `已超過預產期 ${Math.abs(e)} 天`,
          };
        }, [D, $]);
      if (-1 === t)
        return (0, o.jsxs)("main", {
          className:
            "mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-[#FFF8F5] px-6 pt-16 pb-8",
          children: [
            (0, o.jsx)("h1", {
              className: "text-[26px] font-black",
              children: "用分享碼一起開始",
            }),
            (0, o.jsx)("p", {
              className: "mt-2 text-sm leading-6 text-[#7A736E]",
              children:
                "貼上另一半給你的分享碼。內容只會進這支手機，不會上傳，我們也看不到。",
            }),
            (0, o.jsx)("textarea", {
              value: jc,
              onChange: (e) => setJc(e.target.value),
              placeholder: "貼上分享碼",
              className: "mt-4 w-full resize-none rounded-xl bg-white px-3 py-2 text-xs",
              style: { minHeight: 96, wordBreak: "break-all" },
              "data-testid": "join-code",
            }),
            (0, o.jsx)("input", {
              type: "password",
              value: jp,
              onChange: (e) => setJp(e.target.value),
              placeholder: "密碼（沒有就留空）",
              className: "mt-2 w-full rounded-xl bg-white px-3 py-2",
            }),
            jm
              ? (0, o.jsx)("p", {
                  className: "mt-2 text-sm text-[#C45C5C]",
                  children: jm,
                })
              : null,
            (0, o.jsx)("div", {
              className: "mt-4",
              children: (0, o.jsx)(tg, {
                onClick: async () => {
                  let e = window.ZhunbaExtra;
                  if (!e) return setJm("分享工具沒載入，請重新整理。");
                  try {
                    let t = await e.unpack(jc, jp.trim()),
                      a = e.merge(null, t, "replace");
                    if (!a?.profile?.dueDate) return setJm("這份裡沒有預產期。");
                    joinFn && joinFn(a);
                  } catch (e) {
                    setJm(
                      e && "password" === e.message ? "密碼不對。" : "這串讀不起來。",
                    );
                  }
                },
                children: "合併並開始",
              }),
            }),
            (0, o.jsx)("button", {
              type: "button",
              onClick: () => a(0),
              className: "mt-4 text-sm font-bold text-[#7A736E]",
              children: "返回",
            }),
          ],
        });
      if (0 === t)
        return (0, o.jsxs)("main", {
          className:
            "mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-[#FFF8F5] px-6 pt-16 pb-8",
          children: [
            (0, o.jsxs)("div", {
              className:
                "flex flex-1 flex-col items-center justify-center text-center",
              children: [
                (0, o.jsx)(tw, { form: M(0), className: "max-w-[240px]" }),
                (0, o.jsx)("h1", {
                  className: "mt-6 text-[28px] font-black",
                  children: "歡迎，準爸爸",
                }),
                (0, o.jsxs)("p", {
                  className: "mt-3 text-[16px] leading-7 text-[#7A736E]",
                  children: [
                    "陪你把每一週、每一次產檢、",
                    (0, o.jsx)("br", {}),
                    "每一句想對她說的話，都好好記下來。",
                  ],
                }),
                (0, o.jsxs)("div", {
                  className: "mt-4 flex gap-2 text-xs font-bold",
                  children: [
                    (0, o.jsx)("span", {
                      className:
                        "rounded-full bg-[#E6F5EF] px-3 py-1 text-[#3F3A37]",
                      children: "不用註冊",
                    }),
                    (0, o.jsx)("span", {
                      className:
                        "rounded-full bg-[#FFE8E0] px-3 py-1 text-[#E8896C]",
                      children: "資料只存在這支手機",
                    }),
                  ],
                }),
              ],
            }),
            (0, o.jsx)(tg, { onClick: () => a(1), children: "開始設定" }),
            (0, o.jsx)("button", {
              type: "button",
              onClick: () => a(-1),
              className: "mt-3 text-center text-sm font-extrabold text-[#E8896C]",
              children: "我有分享碼，一起開始",
            }),
            (0, o.jsx)("p", {
              className: "mt-4 text-center text-xs text-[#A8A29E]",
              children: "醫療相關內容僅供參考，一切以醫師說的為準",
            }),
          ],
        });
      if (1 === t) {
        let e;
        return (0, o.jsxs)("main", {
          className:
            "mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-[#FFF8F5] px-5 pt-6 pb-8",
          children: [
            (0, o.jsxs)("div", {
              className: "mb-4 flex items-center gap-3",
              children: [
                (0, o.jsx)("button", {
                  type: "button",
                  onClick: () => a(0),
                  className:
                    "grid h-10 w-10 place-items-center rounded-full bg-white",
                  "aria-label": "返回",
                  children: (0, o.jsx)(tN, {}),
                }),
                (0, o.jsxs)("div", {
                  className: "flex flex-1 gap-1",
                  children: [
                    (0, o.jsx)("span", {
                      className: "h-1.5 flex-1 rounded-full bg-[#F4A48A]",
                    }),
                    (0, o.jsx)("span", {
                      className: "h-1.5 flex-1 rounded-full bg-[#F0E8E3]",
                    }),
                    (0, o.jsx)("span", {
                      className: "h-1.5 flex-1 rounded-full bg-[#F0E8E3]",
                    }),
                  ],
                }),
              ],
            }),
            (0, o.jsx)("h1", {
              className: "text-[26px] font-black",
              children: "怎麼算孕週？",
            }),
            (0, o.jsx)("p", {
              className: "mt-2 text-sm leading-6 text-[#7A736E]",
              children:
                "輸入醫師告訴你的預產期，或最後一次月經的第一天，我們幫你算。",
            }),
            (0, o.jsxs)("div", {
              className:
                "mt-4 grid grid-cols-2 gap-2 rounded-full bg-[#F6EFEA] p-1",
              children: [
                (0, o.jsx)("button", {
                  type: "button",
                  onClick: () => {
                    s("edd"), w(!1);
                  },
                  className: `h-10 rounded-full text-sm font-extrabold ${"edd" === l && !g ? "bg-white text-[#E8896C]" : "text-[#7A736E]"}`,
                  children: "醫師預產期",
                }),
                (0, o.jsx)("button", {
                  type: "button",
                  onClick: () => {
                    s("lmp"), w(!1);
                  },
                  className: `h-10 rounded-full text-sm font-extrabold ${"lmp" === l && !g ? "bg-white text-[#E8896C]" : "text-[#7A736E]"}`,
                  children: "最後一次月經",
                }),
              ],
            }),
            (0, o.jsxs)("label", {
              className:
                "mt-4 block rounded-[20px] bg-white p-4 text-center shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
              children: [
                (0, o.jsx)("span", {
                  className: "text-xs font-bold text-[#A8A29E]",
                  children: "lmp" === l ? "最後一次月經第一天" : "預產期",
                }),
                (0, o.jsx)("input", {
                  type: "date",
                  value: "lmp" === l ? m : n,
                  onChange: (e) =>
                    "lmp" === l ? u(e.target.value) : r(e.target.value),
                  className:
                    "mt-2 w-full bg-transparent text-center text-[28px] font-black outline-none",
                }),
                $ && !g
                  ? (0, o.jsx)("span", {
                      className: "text-xs text-[#A8A29E]",
                      children: [
                        "星期日",
                        "星期一",
                        "星期二",
                        "星期三",
                        "星期四",
                        "星期五",
                        "星期六",
                      ][d("lmp" === l ? h(m) : n).getDay()],
                    })
                  : null,
              ],
            }),
            (0, o.jsxs)("div", {
              className: "mt-4 flex items-center justify-between",
              children: [
                (0, o.jsx)("span", {
                  className: "text-sm font-bold",
                  children: "胎數",
                }),
                (0, o.jsxs)("div", {
                  className: "flex gap-2",
                  children: [
                    (0, o.jsx)("button", {
                      type: "button",
                      onClick: () => f(!1),
                      className: `rounded-full px-4 py-2 text-sm font-bold ${!p ? "bg-[#FFE8E0] text-[#E8896C]" : "bg-white text-[#7A736E]"}`,
                      children: "單胞胎",
                    }),
                    (0, o.jsx)("button", {
                      type: "button",
                      onClick: () => f(!0),
                      className: `rounded-full px-4 py-2 text-sm font-bold ${p ? "bg-[#FFE8E0] text-[#E8896C]" : "bg-white text-[#7A736E]"}`,
                      children: "雙胞胎",
                    }),
                  ],
                }),
              ],
            }),
            (0, o.jsxs)("button", {
              type: "button",
              onClick: () => w((e) => !e),
              className:
                "mt-4 flex w-full items-center justify-between border-t border-[#F0E8E3] py-3 text-left text-sm text-[#7A736E]",
              children: [
                "其他方式（選用）　植入日…",
                (0, o.jsx)("span", { children: g ? "收合" : "＞" }),
              ],
            }),
            g
              ? (0, o.jsxs)("div", {
                  className: "rounded-[20px] bg-white p-4",
                  children: [
                    (0, o.jsx)("p", {
                      className: "text-xs leading-5 text-[#7A736E]",
                      children:
                        "只有胚胎植入才需要填。第 3 天 +263 天、第 5 天 +261 天、第 6 天 +260 天估預產期。之後若醫師改期，以醫師的為準。",
                    }),
                    (0, o.jsx)("input", {
                      type: "date",
                      value: j,
                      onChange: (e) => y(e.target.value),
                      className:
                        "mt-3 w-full rounded-xl border border-[#F0E8E3] px-3 py-2",
                    }),
                    (0, o.jsx)("div", {
                      className: "mt-2 flex gap-2",
                      children: [3, 5, 6].map((e) =>
                        (0, o.jsxs)(
                          "button",
                          {
                            type: "button",
                            onClick: () => v(e),
                            className: `flex-1 rounded-full py-2 text-sm font-bold ${N === e ? "bg-[#FFE8E0] text-[#E8896C]" : "bg-[#FFF8F5]"}`,
                            children: ["D", e],
                          },
                          e,
                        ),
                      ),
                    }),
                  ],
                })
              : null,
            T && D
              ? (0, o.jsxs)("div", {
                  className:
                    "mt-4 flex items-center gap-3 rounded-[20px] bg-[#FFF6D9] p-3",
                  children: [
                    (0, o.jsx)("img", {
                      src: ei(`baby/form${String(z.id).padStart(2, "0")}.png`),
                      alt: "",
                      className: "h-16 w-16 object-contain",
                    }),
                    (0, o.jsxs)("div", {
                      children: [
                        (0, o.jsx)("p", {
                          className: "text-xs font-bold text-[#E8896C]",
                          children: "算出來了",
                        }),
                        (0, o.jsxs)("p", {
                          className: "text-lg font-black",
                          children: ["今天孕 ", D.week, " 週 ", D.day, " 天"],
                        }),
                        (0, o.jsxs)("p", {
                          className: "text-xs text-[#7A736E]",
                          children: [T.untilText, " · 現在是「", z.name, "」"],
                        }),
                        (0, o.jsxs)("p", {
                          className: "text-xs text-[#A8A29E]",
                          children: [
                            "預產期 ",
                            ((e = d($)),
                            `${e.getFullYear()} / ${k(e.getMonth() + 1)} / ${k(e.getDate())}`),
                          ],
                        }),
                      ],
                    }),
                  ],
                })
              : null,
            (0, o.jsxs)("div", {
              className: "mt-auto pt-6",
              children: [
                (0, o.jsx)(tg, {
                  disabled: !_,
                  onClick: () => _ && a(2),
                  children: "下一步",
                }),
                (0, o.jsx)("p", {
                  className: "mt-3 text-center text-xs text-[#A8A29E]",
                  children: "預產期以醫師為準，之後都可以修改",
                }),
              ],
            }),
          ],
        });
      }
      return (0, o.jsxs)("main", {
        className:
          "mx-auto flex min-h-dvh w-full max-w-[430px] flex-col bg-[#FFF8F5] px-5 pt-6 pb-8",
        children: [
          (0, o.jsxs)("div", {
            className: "mb-4 flex items-center gap-3",
            children: [
              (0, o.jsx)("button", {
                type: "button",
                onClick: () => a(1),
                className:
                  "grid h-10 w-10 place-items-center rounded-full bg-white",
                "aria-label": "返回",
                children: (0, o.jsx)(tN, {}),
              }),
              (0, o.jsxs)("div", {
                className: "flex flex-1 gap-1",
                children: [
                  (0, o.jsx)("span", {
                    className: "h-1.5 flex-1 rounded-full bg-[#F4A48A]",
                  }),
                  (0, o.jsx)("span", {
                    className: "h-1.5 flex-1 rounded-full bg-[#F4A48A]",
                  }),
                  (0, o.jsx)("span", {
                    className: "h-1.5 flex-1 rounded-full bg-[#F4A48A]",
                  }),
                ],
              }),
            ],
          }),
          (0, o.jsx)("h1", {
            className: "text-center text-[26px] font-black",
            children: "幫寶寶取個暱稱",
          }),
          (0, o.jsx)(tw, { form: z, className: "mt-2 max-w-[230px]" }),
          (0, o.jsxs)("div", {
            className:
              "mt-2 rounded-[20px] bg-white px-4 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
            children: [
              (0, o.jsxs)("label", {
                className:
                  "flex items-center gap-3 border-b border-[#F0E8E3] py-3",
                children: [
                  (0, o.jsx)("span", {
                    className: "w-24 text-sm text-[#7A736E]",
                    children: "寶寶暱稱",
                  }),
                  (0, o.jsx)("input", {
                    value: F,
                    onChange: (e) => E(e.target.value),
                    className:
                      "flex-1 bg-transparent font-extrabold outline-none",
                  }),
                ],
              }),
              (0, o.jsxs)("label", {
                className: "flex items-center gap-3 py-3",
                children: [
                  (0, o.jsx)("span", {
                    className: "w-24 text-sm text-[#7A736E]",
                    children: "我怎麼叫她",
                  }),
                  (0, o.jsx)("input", {
                    value: A,
                    onChange: (e) => C(e.target.value),
                    className:
                      "flex-1 bg-transparent font-extrabold outline-none",
                  }),
                ],
              }),
            ],
          }),
          (0, o.jsxs)("div", {
            className:
              "mt-4 flex gap-3 rounded-[20px] bg-[#FFF6D9] p-4 text-sm leading-6",
            children: [
              (0, o.jsx)(tF, { className: "mt-0.5 shrink-0 text-[#E8896C]" }),
              (0, o.jsxs)("p", {
                children: [
                  (0, o.jsxs)("b", {
                    children: ["把", F || "寶寶", "放到主畫面"],
                  }),
                  (0, o.jsx)("br", {}),
                  "用 Safari 下方的「分享」，再選「加入主畫面」，就像 App 一樣打開。",
                ],
              }),
            ],
          }),
          (0, o.jsx)("div", {
            className: "mt-auto pt-6",
            children: (0, o.jsx)(tg, {
              onClick: () => {
                e({
                  ...S(),
                  setupComplete: !0,
                  babyName: F.trim() || "小豆",
                  partnerName: A.trim() || "老婆",
                  dueDate: $,
                  method: g && j ? "ivf" : l,
                  lmpDate: m,
                  transferDate: j,
                  embryoDay: N,
                  twins: p,
                });
              },
              children: "開始使用",
            }),
          }),
        ],
      });
    }
    let tA = {
      name: "calendar-clock",
      size: 24,
      node: [
        ["path", { d: "M16 2v3", key: "otl347" }],
        ["path", { d: "M17 15.5v1.7l1 .625", key: "100ewj" }],
        [
          "path",
          {
            d: "M21 8.936V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h3.935",
            key: "g2sirp",
          },
        ],
        ["path", { d: "M3 9h9.873", key: "7y8bi6" }],
        ["path", { d: "M8 2v3", key: "1ioesn" }],
        ["circle", { cx: "17", cy: "17", r: "5", key: "1op1d2" }],
      ],
    };
    tA.node;
    let tC = X(tA),
      t$ = {
        name: "circle",
        size: 24,
        node: [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]],
      };
    t$.node;
    let tD = X(t$),
      tM = {
        name: "circle-check",
        size: 24,
        node: [
          ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
          ["path", { d: "m16 9-5.5 5.5L8 12", key: "xofnsj" }],
        ],
        aliases: ["check-circle-2"],
      };
    tM.node;
    let tz = X(tM),
      tS = (e, t) => ({ tone: e, text: t }),
      t_ = [
        {
          week: 0,
          babyTitle: "演算法裡還沒有太多故事",
          baby: [
            "孕週從最後一次月經起算，最前面這幾天多半還沒有受孕。",
            "畫面先給你一顆暖暖的光，陪你習慣這個 App。",
            "真正的發育節奏以醫師超音波為準。",
          ],
          mom: [
            "她可能完全沒有感覺。",
            "如果還沒準備好告訴別人，就先當你們兩個人的秘密。",
            "作息亂的話，先把晚上的睡眠守住。",
          ],
          dad: [
            "問她想不想被追問「有沒有好消息」。",
            "家裡常備她喝得下的水。",
            "把預產期再跟醫師核對一次。",
          ],
          length: "還幾乎看不見",
          weight: "一般參考值還沒有意義",
          quotes: [
            tS("warm", "我們慢慢來，不用今天就變成很會當爸的人。"),
            tS("act", "今晚我洗碗，妳去躺一下就好。"),
            tS("thanks", "謝謝妳願意跟我一起準備這件事。"),
            tS("fun", "我先練習把零食藏好，以免以後被妳發現。"),
            tS("warm", "不管週數怎麼算，我都在。"),
            tS("act", "明天的門診要問什麼，我們今晚寫三行就好。"),
            tS("thanks", "妳若還不想講，我就幫妳擋那些好奇的問題。"),
          ],
        },
        {
          week: 1,
          babyTitle: "週數剛開始，身體多半還沒感覺",
          baby: [
            "第 1 週在計算上通常還沒有胚胎。",
            "這是月經週期的開頭，不是已經看得到的寶寶。",
            "App 用這顆光陪你，不代表體內已經有一個成形的小孩。",
          ],
          mom: [
            "她的身體狀況跟平常差不了多少。",
            "若在備孕，作息和壓力比任何偏方都實際。",
            "不舒服就休息，不必為了「應該有症狀」緊張。",
          ],
          dad: [
            "少傳嚇人的文章給她。",
            "問她這週想吃什麼，你去買。",
            "把這個 App 的資料備份方式先看一眼。",
          ],
          length: "肉眼幾乎看不見",
          weight: "還不到能稱重的時候",
          quotes: [
            tS("warm", "沒有症狀也很好，我們不用每天檢驗心情。"),
            tS("fun", "我負責當訊息過濾器，奇怪的群組我先看。"),
            tS("thanks", "謝謝妳把身體的感覺告訴我，哪怕只是「還好」。"),
            tS("act", "今晚早點睡，手機給我，我幫妳調靜音。"),
            tS("warm", "想保密就保密，我站在妳這邊。"),
            tS("act", "葉酸或任何補充品，只吃醫師或藥師說過的那些。"),
            tS("fun", "我先把「準爸爸」這個頭銜在心裡試戴一下。"),
          ],
        },
        {
          week: 2,
          babyTitle: "排卵前後，計算上仍很早",
          baby: [
            "這一週靠近排卵，受精可能發生，也可能還沒有。",
            "細胞若開始分裂，也還只是極小的一團。",
            "驗孕太早常常看不清楚，不必一小時驗一次。",
          ],
          mom: [
            "有人完全沒感覺。",
            "情緒可以被期待牽著走，你先當穩定的那個人。",
            "若她在做試管或其他療程，節奏聽診所的。",
          ],
          dad: [
            "陪她把診所交代的時間表貼在冰箱。",
            "不要用「放輕鬆就會有」這種話。",
            "問她需要陪伴還是需要安靜。",
          ],
          length: "約一粒芝麻，或更小",
          weight: "輕到沒有日常比喻",
          quotes: [
            tS("warm", "結果還沒出來之前，我們就過普通的一天。"),
            tS("act", "妳若要去診所，我請假陪，不等妳開口。"),
            tS("thanks", "謝謝妳一個人默默記那些日期。"),
            tS("fun", "我保證不每半小時問一次「試紙呢」。"),
            tS("warm", "不管這次如何，我都不會把壓力丟回給妳。"),
            tS("act", "今晚晚餐我做，口味照妳現在吃得下的來。"),
            tS("thanks", "妳已經很努力了，這句我要當面說。"),
          ],
        },
        {
          week: 3,
          babyTitle: "受精後的細胞球，還在移動",
          baby: [
            "若已經受精，細胞會不斷分裂，形成小小的細胞球。",
            "它還在往子宮的方向走，或剛要安頓。",
            "這時超音波通常還看不到什麼，不必焦慮對照別人的照片。",
          ],
          mom: [
            "少數人有點出血或腹部緊，但不適就該問醫師，不要自己當成正常。",
            "疲倦可能開始，也可能還沒有。",
            "味道開始變得敏感的人，這週就會出現。",
          ],
          dad: [
            "家裡的垃圾桶天天倒，減少氣味。",
            "她若突然想睡，你把燈關掉就好。",
            "把醫師的聯絡方式存進手機。",
          ],
          length: "像覆盆子表面的一小團細胞",
          weight: "仍然幾乎沒有重量",
          quotes: [
            tS("warm", "就算還看不到，我也把妳的累當一回事。"),
            tS("act", "冰箱裡我會留一份清淡的，妳半夜起來找得到。"),
            tS("thanks", "謝謝妳的身體在做我幫不上的那一段。"),
            tS("fun", "從今天起，洋蔥要是太衝，我就到陽台切。"),
            tS("warm", "不想說話的時候，我坐在旁邊就好。"),
            tS("act", "出血或不放心，我們聯絡醫師，不靠搜尋結果。"),
            tS("thanks", "妳願意告訴我害怕，我很珍惜這件事。"),
          ],
        },
        {
          week: 4,
          babyTitle: "小小的胚芽要找地方安頓",
          baby: [
            "囊胚這時可能在子宮內膜安頓下來。",
            "胚胎會開始分成不同的細胞層。",
            "有些人這週驗孕會看到線，也有人還要再等幾天。",
          ],
          mom: [
            "月經沒來是一個線索，但不是診斷。",
            "胸部脹、想睡、情緒薄，都有人遇到。",
            "少量點狀出血不一定代表什麼，量多或疼痛請就醫。",
          ],
          dad: [
            "陪她把驗孕的期待說出來，不要只剩緊張。",
            "準備她目前吃得下的澱粉，例如白吐司、稀飯。",
            "決定產檢想掛哪一間，先問朋友真實經驗，不看廣告。",
          ],
          length: "大約一粒芝麻到蘋果籽之間",
          weight: "還非常輕",
          window: "若還沒有產檢院所，這陣子可以開始問",
          quotes: [
            tS("warm", "線條深或淺我們都不自己判讀，必要時問醫師。"),
            tS("fun", "我已經在練習不對每張超音波圖發表意見。"),
            tS("thanks", "謝謝妳把身體的變化一個一個告訴我。"),
            tS("act", "今晚我早點回家，妳不用等我吃飯。"),
            tS("warm", "我們可以開心，也可以還不敢相信，兩種都算數。"),
            tS("act", "我想跟妳約一間產檢院所，妳來決定要不要我陪。"),
            tS("thanks", "這週若只有疲倦，我也覺得妳很厲害。"),
          ],
        },
        {
          week: 5,
          babyTitle: "胚芽像小小的逗點",
          baby: [
            "胚胎開始有點彎曲，分成不同的細胞層。",
            "神經管在成形，所以這段時間的補充品只跟醫師確認過的為準。",
            "超音波看不看得到，跟週數和機器都有關。",
          ],
          mom: [
            "想睡會變得比較具體。",
            "有人開始噁心，尤其是空胃或聞到油煙。",
            "情緒可以忽然變薄，不是她在找碴。",
          ],
          dad: [
            "出門前先問她今天聞得了什麼。",
            "把油炸的味道隔在廚房門外。",
            "她若發脾氣，先處理事情，不跟情緒辯論。",
          ],
          length: "約蘋果籽大小（一般比喻）",
          weight: "仍輕得很",
          quotes: [
            tS("warm", "妳累的時候不用招待我，我自己會找事情做。"),
            tS("act", "今晚的菜我炒得淡一點，辣的我自己加。"),
            tS("thanks", "謝謝妳還願意告訴我哪一種味道不行。"),
            tS("fun", "我宣布油煙是這週的公敵，由我出面處理。"),
            tS("warm", "沒有孕吐也不用覺得自己不夠「有懷孕的樣子」。"),
            tS("act", "我把小餅乾放在妳枕頭邊，空胃時可以先墊一下。"),
            tS("thanks", "妳的身體在適應，我的工作是讓家裡好過一點。"),
          ],
        },
        {
          week: 6,
          babyTitle: "心口開始一下一下地跳",
          baby: [
            "身體彎成 C 形，手芽可能出現。",
            "大約這時期，超音波有機會看到心跳樣的閃動，時間人人不同。",
            "還沒看到不代表失敗，請醫師說明下次再看的時機。",
          ],
          mom: [
            "噁心常在這週變明顯。",
            "對咖啡、肉味、牙膏的感覺可能翻轉。",
            "白天也會突然想睡。",
          ],
          dad: [
            "三餐改成少量多餐，你負責備，不負責勸。",
            "產檢當天你請假陪同。",
            "把「看到心跳」的期待說成「去聽醫師怎麼說」。",
          ],
          length: "介於蘋果籽與葡萄乾之間",
          weight: "一般參考值仍很小",
          window: "許多人在這附近安排第一次超音波",
          quotes: [
            tS("warm", "吐的時候我在，不拍妳的背拍到妳更煩為止。"),
            tS("act", "我先把晚餐分成小份，妳想吃再加熱。"),
            tS("thanks", "謝謝妳一天要忍受這麼多味道。"),
            tS("fun", "從今天起，冰箱的剩菜由我負責消滅。"),
            tS("warm", "超音波前我們一起深呼吸，結果交給醫師。"),
            tS("act", "妳若只想吃同一樣，我就去買那一樣，不換菜單。"),
            tS("thanks", "妳不用為了讓我安心而假裝不噁心。"),
          ],
        },
        {
          week: 7,
          babyTitle: "腿芽冒出來，頭的比例很大",
          baby: [
            "手芽之後，腿芽也跟著出現。",
            "大腦快速發展，外形仍像彎彎的小豆。",
            "心跳若已看到，下一次主要仍是讓醫師評估生長。",
          ],
          mom: [
            "孕吐可能達到一個高峰。",
            "胸部脹痛、頻尿都常見。",
            "有人什麼都不想做，這不是懶。",
          ],
          dad: [
            "家事你先做完再問她要不要幫忙。",
            "準備一個她專用的嘔吐袋放在包裡。",
            "晚上她若失眠，你不要開燈滑手機。",
          ],
          length: "大約 1 公分上下（一般參考）",
          weight: "仍然很輕",
          quotes: [
            tS("warm", "今天什麼都不做，也算把這週過完了。"),
            tS("act", "垃圾、碗、衣服我來，妳選一件最想被處理的。"),
            tS("thanks", "謝謝妳在不舒服的時候還跟我說真話。"),
            tS("fun", "我的新職稱是氣味管理員，上任第一天。"),
            tS("warm", "頻尿不是小事，晚上我不起床開大燈。"),
            tS("act", "我陪妳走去樓下買妳唯一想吃的那包。"),
            tS("thanks", "妳已經很努力在吃得下的時候吃一點。"),
          ],
        },
        {
          week: 8,
          babyTitle: "手腳像小槳，手指開始有影",
          baby: [
            "頭仍占身體很大一塊，眼與耳的位置慢慢成形。",
            "手指開始從槳狀的手上分化。",
            "頭臀長大約 1.1 到 1.4 公分，各表略有不同。",
          ],
          mom: [
            "很多人不舒服的感覺還在。",
            "這附近常是第一次完整產檢。",
            "衣服也許還沒有變，但胸部可能已經不舒服。",
          ],
          dad: [
            "產檢前一晚把健保卡、身分證放在一起。",
            "你負責記醫師說的三件事，她負責休息。",
            "問她想不想讓家人知道，尊重她的時間表。",
          ],
          length: "頭臀長約 1.1–1.4 公分",
          weight: "約 1 公克上下（一般參考）",
          window: "第 1 次公費產檢建議在 12 週以前",
          quotes: [
            tS("warm", "產檢的問題我先寫，妳想到再補。"),
            tS("act", "明天我開車或叫車，妳不用管路。"),
            tS("thanks", "謝謝妳願意讓我一起聽醫師說話。"),
            tS("fun", "我帶筆記本，免得回家只記得醫院的冷氣很冷。"),
            tS("warm", "還沒準備好公開就先不公開，我幫妳圓。"),
            tS("act", "檢查完若妳想吃熱的，我知道附近哪家清淡。"),
            tS("thanks", "妳坐在診間裡已經很勇敢了。"),
          ],
        },
        {
          week: 9,
          babyTitle: "更像小小的人，尾巴狀的末端變短",
          baby: [
            "眼瞼開始形成，耳朵的位置往上移。",
            "手肘會彎的方向慢慢出現。",
            "頭臀長大約 1.6 到 1.8 公分。",
          ],
          mom: [
            "情緒起伏可能比身體更讓她困惑。",
            "噁心未必退，有人這週更嚴重。",
            "對「要不要說」的壓力會變大。",
          ],
          dad: [
            "家人追問時，你先接話。",
            "每天給她一個不用做決定的時段。",
            "若她哭，先抱，不急著講道理。",
          ],
          length: "頭臀長約 1.6–1.8 公分",
          weight: "約數公克（一般參考）",
          quotes: [
            tS("warm", "情緒上來的時候，不用跟我解釋原因。"),
            tS("act", "今晚的決定我來做：吃什麼、看什麼，妳有否決權。"),
            tS("thanks", "謝謝妳把害怕說給我聽，而不是藏起來。"),
            tS("fun", "若有人問預產期，我就說「醫師還在跟我們校對日曆」。"),
            tS("warm", "妳不需要一直正向，我承受得住。"),
            tS("act", "我把鬆緊舒服的衣服洗好，放在妳順手的地方。"),
            tS("thanks", "這週仍在吐的話，我看到的是堅持，不是掃興。"),
          ],
        },
        {
          week: 10,
          babyTitle: "手指分開，頭還是大的",
          baby: [
            "重要器官的雛形多半已經就位，接下來是長大與變細緻。",
            "手指不再是一片蹼的樣子。",
            "頭的比例仍然明顯。",
          ],
          mom: [
            "有人肚子還完全看不出來。",
            "疲倦與噁心可能並存。",
            "開始會聽到「初期篩檢」這幾個字。",
          ],
          dad: [
            "跟她一起看篩檢的時間與費用，不在群組裡做決定。",
            "陪她列三個想問醫師的問題。",
            "這週至少一次，你負責整間屋子的氣味。",
          ],
          length: "頭臀長約 3 公分",
          weight: "約 4 公克上下（一般參考）",
          window: "NIPT 許多院所 10 週以後可做，自費",
          quotes: [
            tS("warm", "篩檢做不做，我們看完說明再決定，不急在今晚。"),
            tS("act", "我去問診所時段，妳只要說哪几天走得開。"),
            tS("thanks", "謝謝妳願意跟我一起看那些難懂的名詞。"),
            tS("fun", "我的任務是把說明書翻譯成「所以我們要做什麼」。"),
            tS("warm", "肚子還沒明顯也很好，那是妳的身體不是展示。"),
            tS("act", "這週我每天收一次廚房，讓妳回家氣味輕一點。"),
            tS("thanks", "妳若選擇先不要做某項自費檢查，我尊重。"),
          ],
        },
        {
          week: 11,
          babyTitle: "手肘能彎，眼瞼闔上",
          baby: [
            "大約從這週起，醫學上會更常稱為胎兒。",
            "眼瞼閉合，會再過一段時間才睜開。",
            "手指腳趾更清楚。",
          ],
          mom: [
            "初期篩檢的窗口常常落在這附近。",
            "等待報告的幾天可能比檢查當天更難。",
            "身體仍可能很累。",
          ],
          dad: [
            "檢查當天你陪，報告日你也在。",
            "不要在等報告時不停搜尋別人的案例。",
            "給她一個散步或發呆的出口，不談檢查。",
          ],
          length: "頭臀長約 4 公分",
          weight: "約 7 公克上下（一般參考）",
          window: "初期唐氏症篩檢常見約 11–13 週",
          quotes: [
            tS("warm", "等報告的時候，我們做一件跟檢查無關的小事。"),
            tS("act", "我陪妳去，號碼單我拿，妳坐著。"),
            tS("thanks", "謝謝妳面對這些選擇，明明也可以裝沒事。"),
            tS("fun", "搜尋引擎這幾天由我保管，需要再打開。"),
            tS("warm", "任何結果我們都先聽醫師講完，再決定下一步。"),
            tS("act", "檢查前若要憋尿，我幫妳記時間，不一直催。"),
            tS("thanks", "妳的擔心是合理的，我不會叫妳想開點。"),
          ],
        },
        {
          week: 12,
          babyTitle: "指甲開始長，第一孕期接近尾聲",
          baby: [
            "頭臀長大約 6 公分，體重大約 14 公克，這是平均值不是標準答案。",
            "指甲開始出現，腸子也在往腹部移動。",
            "反射動作變多，媽媽通常還感覺不到。",
          ],
          mom: [
            "有些人噁心會慢慢退，有些人還要再等。",
            "這週常被說「可以公布了」，公布權在她。",
            "情緒未必跟著週數一起變輕。",
          ],
          dad: [
            "問她想用什麼方式告訴家人，你負責執行。",
            "若她還沒準備好，你幫她擋。",
            "產檢資料夾從這週固定放同一個地方。",
          ],
          length: "頭臀長約 6 公分",
          weight: "約 14 公克（一般參考值）",
          window: "第 2 次產檢常排在這附近",
          quotes: [
            tS("warm", "要不要告訴家人，由妳決定日期，我配合。"),
            tS("act", "我想幫妳準備一句話，面對愛問的長輩。"),
            tS("thanks", "第一孕期妳自己走了好長一段，我看見了。"),
            tS("fun", "若有人摸肚子，我負責禮貌地把話題帶走。"),
            tS("warm", "噁心還沒退也沒關係，沒有人該準時畢業。"),
            tS("act", "產檢單據我掃進手機，紙本也留著。"),
            tS("thanks", "謝謝妳讓我參與，而不是要我只負責高興。"),
          ],
        },
        {
          week: 13,
          babyTitle: "進入第二孕期，身體仍薄而細",
          baby: [
            "頭仍大，身體細細的，皮膚薄。",
            "聲帶開始發育，當然還不會真的出聲給你們聽。",
            "動作變多，多半仍像她自己的秘密。",
          ],
          mom: [
            "有人這週突然吃得下，食量會嚇到自己。",
            "也有人仍在吐。兩種都算常見。",
            "腰可能開始有一點點存在感。",
          ],
          dad: [
            "食慾回來就一起吃她想吃的，不評論份量。",
            "開始看寬鬆的衣服，她點頭再買。",
            "每晚問一句「今天哪裡不舒服」，然後聽完。",
          ],
          length: "頭臀長約 7–8 公分",
          weight: "約 20 多公克（一般參考）",
          quotes: [
            tS("warm", "吃得多或吃得少，我都不拿來當話題。"),
            tS("act", "這週末我想陪妳去晃一圈，只買妳說舒服的衣服。"),
            tS("thanks", "若噁心退了，我替妳高興；沒退，我繼續陪。"),
            tS("fun", "第二孕期的我，主修加熱剩菜與少發表意見。"),
            tS("warm", "妳的肚子還是妳的，別人沒有預約就不能摸。"),
            tS("act", "我把孕婦枕先看規格，妳試過再決定要不要買。"),
            tS("thanks", "謝謝妳每天仍把感覺報告給我。"),
          ],
        },
        {
          week: 14,
          babyTitle: "脖子更清楚，表情肌在練習",
          baby: [
            "脖子變得比較看得出輪廓。",
            "臉部的肌肉開始會做很小的動作。",
            "皮膚仍然薄，血管有時會讓顏色偏粉。",
          ],
          mom: [
            "精力可能回來一點，她會想安排事情。",
            "圓韌帶被拉扯時，腹股溝會刺一下，若一直痛要問醫師。",
            "鼻塞、牙齦出血有人會遇到。",
          ],
          dad: [
            "她若突然想出門，你就當司機。",
            "牙齦不舒服時，約牙科這件事你可以打電話。",
            "不要說「妳最近有精神了，那家事可以恢復」。",
          ],
          length: "頭臀長約 8–9 公分",
          weight: "約 40 公克上下（一般參考）",
          quotes: [
            tS("warm", "有精神的日子我們拿來散步，不拿來補做所有家事。"),
            tS("act", "牙科或下一次產檢，我來訂時間。"),
            tS("thanks", "謝謝妳在拉扯痛的時候還願意形容給我聽。"),
            tS("fun", "我申請當週末司機，小費收一個擁抱就好。"),
            tS("warm", "肚子刺一下若讓妳不安，我們就問，不硬撐。"),
            tS("act", "今晚我想早點收廚房，讓妳可以先去洗澡。"),
            tS("thanks", "妳不需要用恢復活力來證明懷孕很順利。"),
          ],
        },
        {
          week: 15,
          babyTitle: "骨骼在變硬，腿比較長了",
          baby: [
            "骨骼持續發育，腿相對於身體變長。",
            "寶寶會動，媽媽多半還說不出那是胎動。",
            "聽力相關的結構在發展，離「聽得懂」還很遠。",
          ],
          mom: [
            "肚子可能仍看不太出，別人亂猜會讓她煩。",
            "頭暈時不要空腹站太久。",
            "皮膚可能變乾或出油，因人而異。",
          ],
          dad: [
            "有人問「有了嗎」，你用一句話結束话题。",
            "她起身時你在旁邊，防的是頭暈不是表演。",
            "開始記她現在覺得舒服的睡姿。",
          ],
          length: "頭臀長約 10 公分",
          weight: "約 70 公克上下（一般參考）",
          quotes: [
            tS("warm", "別人看不出來也好，這不是給人看的進度條。"),
            tS("fun", "若有人盯著肚子看，我就問他午餐吃了什麼。"),
            tS("thanks", "謝謝妳還願意跟我出門，明明可能會暈。"),
            tS("act", "我在玄關放一雙防滑拖鞋，浴室也換。"),
            tS("warm", "還沒感覺到胎動很正常，我們不每天驗收。"),
            tS("act", "頭暈的話先坐下，我去倒水。"),
            tS("thanks", "妳的身體節奏跟網路上的週數表不必一樣。"),
          ],
        },
        {
          week: 16,
          babyTitle: "眼睛會慢慢動，骨頭更結實",
          baby: [
            "眼睛雖然閉著，眼球可以慢慢移動。",
            "骨架更結實，超音波上的輪廓更清楚。",
            "頭臀長大約 12 公分，體重大約 110 公克，是平均值。",
          ],
          mom: [
            "有些人這週會說肚子「有一下」，也有很多人還沒有。",
            "食慾和便秘可能同時出現。",
            "背開始會酸，尤其站久。",
          ],
          dad: [
            "買她肯用的水果和優格，不買一堆她看了就膩的。",
            "站著聊天時，你找位子讓她坐。",
            "月子中心或月嫂若要看，這週可以開始列名單，不急著付訂金。",
          ],
          length: "頭臀長約 12 公分",
          weight: "約 110 公克（一般參考值）",
          window: "第 3 次產檢常在 16 週前後",
          quotes: [
            tS("warm", "有感覺或沒感覺，我們都不拿來跟別人比。"),
            tS("act", "月子的選項我先列三家，妳刪掉不想看的。"),
            tS("thanks", "謝謝妳的背在撐，我今晚幫妳揉十分鐘。"),
            tS("fun", "便秘這種話題我也可以聽，我們之間沒有禁語。"),
            tS("warm", "坐得下的地方我先讓妳，我站著沒關係。"),
            tS("act", "產檢前我把上次的問題再念一遍。"),
            tS("thanks", "妳願意跟我討論月子，表示妳信任我一起決定。"),
          ],
        },
        {
          week: 17,
          babyTitle: "脂肪開始堆積，會打小小的嗝",
          baby: [
            "棕色脂肪開始出現，為的是以後的體溫。",
            "有機會出現打嗝樣的動作，媽媽未必感覺得到。",
            "胎動期待可以放輕，時間差很多。",
          ],
          mom: [
            "肚子圓起來的速度每個人不同。",
            "夢變多、睡得碎，很常發生。",
            "她可能開始在意自己看起來「有沒有懷孕」。",
          ],
          dad: [
            "不要每天問「今天有踢嗎」。改成「今天妳過得怎樣」。",
            "她做惡夢醒來，你醒一下陪她，不用分析夢。",
            "拍照只在她想留的時候。",
          ],
          length: "頭臀長約 13 公分",
          weight: "約 140 公克上下（一般參考）",
          quotes: [
            tS("warm", "我不問有沒有踢，我問妳今天開不開心。"),
            tS("act", "半夜醒來的話我陪妳坐一下，不開大燈。"),
            tS("thanks", "謝謝妳的睡眠被拆成一小段一小段。"),
            tS("fun", "胎動如果來了，我會假裝很淡定，其實很想鼓掌。"),
            tS("warm", "肚子的形狀沒有標準答案，我喜歡的是妳。"),
            tS("act", "我想幫妳調整枕頭，妳說高一點或低一點。"),
            tS("thanks", "妳不用表演一個很會懷孕的人給我看。"),
          ],
        },
        {
          week: 18,
          babyTitle: "耳朵的位置更清楚，聲音開始有意義",
          baby: [
            "耳朵更成形，對聲音的反應在發展中。",
            "胎脂開始準備覆蓋皮膚。",
            "有些媽媽這週會把胎動形容成泡泡或小魚。",
          ],
          mom: [
            "第一次覺得「好像有」的時候，常常很沒把握。",
            "腰酸、分泌物變多，不放心就帶回診間問。",
            "她可能希望你也摸到，但不是每次都願意被摸。",
          ],
          dad: [
            "她說好像有動，你就相信她的感覺。",
            "想摸肚子先問。",
            "對肚子說話用你平常的音量就好，不用特地捏著嗓子。",
          ],
          length: "頭臀長約 14 公分",
          weight: "約 190 公克上下（一般參考）",
          quotes: [
            tS("warm", "妳說有動，我就當有，不用拿出證據給我。"),
            tS("act", "我想跟肚子說說話，若妳今天不想被摸，我就只說話。"),
            tS("thanks", "謝謝妳把那麼細的感覺也分享給我。"),
            tS("fun", "我的聲音若很無聊，至少很穩定，適合當背景。"),
            tS("warm", "摸肚子這件事，永遠先經過妳同意。"),
            tS("act", "腰酸的話我用溫毛巾，力道妳指揮。"),
            tS("thanks", "妳的身體在做一件我只能在旁邊鼓掌的事。"),
          ],
        },
        {
          week: 19,
          babyTitle: "皮膚蓋上胎脂，感官繼續發展",
          baby: [
            "胎脂像保護霜，蓋在還很薄的皮膚上。",
            "感官繼續發展，但不是成人那種清楚的知覺。",
            "女男外觀在超音波上仍要看角度，不保證每次都看得準。",
          ],
          mom: [
            "肚圍可能這週才明顯加速。",
            "腿容易抽，尤其夜裡。",
            "她會開始收到很多「性別」的玩笑。",
          ],
          dad: [
            "抽筋時你先幫她把腳扳回舒適的角度，動作慢。",
            "性別的玩笑你來擋，她不想說就不說。",
            "高層次超音波若還沒約，這週打電話。",
          ],
          length: "頭臀長約 15 公分",
          weight: "約 240 公克上下（一般參考）",
          quotes: [
            tS("warm", "性別我們想知道再問，不想知道就讓它是驚喜。"),
            tS("act", "小腿抽筋妳踢我一下，我來幫妳慢慢扳。"),
            tS("thanks", "謝謝妳半夜還得處理這些突如其來的痛。"),
            tS("fun", "我拒絕參加猜性別賭局，彩金改拿去買水果。"),
            tS("warm", "肚子變大是工作成績，不是聊天素材。"),
            tS("act", "高層次的電話我打，妳選日期。"),
            tS("thanks", "妳願意告訴我哪裡痛，我才有辦法幫忙。"),
          ],
        },
        {
          week: 20,
          babyTitle: "一半了，胎動常常變得比較明確",
          baby: [
            "頭大約占身長的三分之一，這是這階段的比例。",
            "頭臀長約 16 公分、體重約 320 公克，國健署用的身長算法會更大，兩種都是參考。",
            "許多媽媽這週前後更確定胎動。",
          ],
          mom: [
            "肚子的重心改變，走路會想扶一下。",
            "燒心可能開始。",
            "這週常被說「已經一半」，她未必覺得輕鬆。",
          ],
          dad: [
            "走較長的路，你走外側。",
            "睡前把她的枕頭疊到她覺得舒服。",
            "高層次當天請假，不要把她一個人留在檢查室門外。",
          ],
          length: "頭臀長約 16 公分",
          weight: "約 320 公克（一般參考值）",
          window: "高層次超音波常見約 20–24 週",
          quotes: [
            tS("warm", "一半不是終點，是我們還有一半可以一起走。"),
            tS("act", "高層次那天我全程在，報告我們一起聽。"),
            tS("thanks", "謝謝妳的身體走到這裡，數字不能說明妳有多辛苦。"),
            tS("fun", "我已經會在捷運上用身體幫妳擋人群了，專業成長。"),
            tS("warm", "燒心的夜晚我坐起來陪妳，不勸妳忍耐。"),
            tS("act", "我把晚餐時間提早一點，看妳會不會比較舒服。"),
            tS("thanks", "胎動若變清楚，謝謝妳第一個告訴我。"),
          ],
        },
        {
          week: 21,
          babyTitle: "會把手指靠近嘴巴，眉毛慢慢出現",
          baby: [
            "吸吮反射在練習，超音波有時會看到手靠近臉。",
            "眉毛和頭髮的毛囊開始明顯。",
            "對聲音的反應更常被提到。",
          ],
          mom: [
            "肚子癢、皮膚乾，很多人都有。",
            "腳可能在傍晚腫一點。",
            "她會更常感覺到你說話時寶寶在動，也可能沒有。",
          ],
          dad: [
            "每天對肚子說幾分鐘平常的話。",
            "她的保濕乳放在伸手就拿得到的地方。",
            "腫得不對稱、頭痛，請她告訴你，一起聯絡醫師。",
          ],
          length: "頭臀長約 18 公分",
          weight: "約 360 公克上下（一般參考）",
          quotes: [
            tS("warm", "我每天跟肚子說一點今天的事，讓聲音變成熟悉的。"),
            tS("act", "保濕乳我補貨，肚子癢的時候不用等。"),
            tS("thanks", "謝謝妳把肚子借給一個會踢人的小家伙。"),
            tS("fun", "若寶寶只在我說話時安靜，我會當成一種評價。"),
            tS("warm", "腳腫了我們休息，不拿來比較誰更腫。"),
            tS("act", "今晚我想早點回家，陪妳把腿抬高十分鐘。"),
            tS("thanks", "妳的皮膚在撐大，癢也是辛苦的一種。"),
          ],
        },
        {
          week: 22,
          babyTitle: "眉毛和頭髮冒出來囉",
          baby: [
            "聽覺逐漸發展，可能開始對聲音有反應。",
            "眉毛與眼瞼逐漸成形。",
            "胎動會越來越明顯（每位媽媽感受不同）。",
          ],
          mom: [
            "子宮變大，腰背容易痠。",
            "晚上小腿可能抽筋。",
            "皮膚較乾癢，食慾通常變好。",
          ],
          dad: [
            "對著肚子說 3 分鐘話，讓寶寶熟悉你的聲音。",
            "幫她按摩小腿與腰背 10 分鐘。",
            "陪她排好 24 週糖水檢查的時間。",
          ],
          length: "頭臀長約 19 公分",
          weight: "體重約 460 公克（一般參考值）",
          window:
            "檢查窗口：24–28 週\n妊娠糖尿病篩檢（糖水），依院所安排，有些含在產檢裡",
          quotes: [
            tS("warm", "這週我負責搬重的，妳負責決定要不要出門。"),
            tS("act", "今晚想吃什麼都跟我說，我來跑腿。"),
            tS("thanks", "謝謝你把我們的寶寶照顧得這麼好。"),
            tS(
              "warm",
              "這幾週你的肚子越來越明顯，我每天看著都覺得你好厲害。今天換我多做一點，你多休息一點。",
            ),
            tS("fun", "我對肚子播我的語音，若踢我，我就當收到已讀。"),
            tS("act", "糖水檢查的日子我先空下來，結束後有吃的。"),
            tS("thanks", "腰酸的每一天都算數，我會記得幫妳按。"),
          ],
        },
        {
          week: 23,
          babyTitle: "肺部還在長，皮膚仍偏紅皺",
          baby: [
            "肺部的血管在發展，離成熟還有一段路。",
            "皮膚皺、偏紅，脂肪才剛開始變多。",
            "胎動的節奏她會慢慢摸熟，你跟著她的描述走。",
          ],
          mom: [
            "肋骨下緣可能被頂到。",
            "久站後腰痛更明顯。",
            "有人開始在意生產方式，可以先聽課，不必現在做決定。",
          ],
          dad: [
            "她換姿勢時，你幫忙扶一下肚子的重量。",
            "生產課或醫院參觀，你一起報名。",
            "工作再忙，產檢日留白。",
          ],
          length: "頭臀長約 20 公分",
          weight: "約 500 公克上下（一般參考）",
          quotes: [
            tS("warm", "生產的事我們慢慢問，不在疲倦的晚上做決定。"),
            tS("act", "醫院若有參觀，我請假一起去。"),
            tS("thanks", "謝謝妳的肋骨還願意被頂著。"),
            tS("fun", "我已經會在妳換邊睡的時候自動讓出枕头。"),
            tS("warm", "胎動的節奏以妳的感覺為準，我不在旁邊打分。"),
            tS("act", "這週的重物，包含超市的水，都我提。"),
            tS("thanks", "妳還在工作或還在休息，我都覺得剛剛好。"),
          ],
        },
        {
          week: 24,
          babyTitle: "聽力更完整，脂肪仍然不多",
          baby: [
            "對聲音的反應更常被描述。",
            "頭臀長約 21 公分，體重約 630 公克，是平均參考。",
            "皮膚仍薄，超音波上的樣子跟出生時差很多。",
          ],
          mom: [
            "糖水檢查常落在這附近，過程比想像久。",
            "有人會暈、噁心，檢查完需要吃東西。",
            "肚子重量讓她不想走太遠。",
          ],
          dad: [
            "糖水當天你陪全程，帶外套，因為抽血的房間很冷。",
            "結束後的第一餐你處理。",
            "數值你們只負責記下來，解讀看醫師。",
          ],
          length: "頭臀長約 21 公分",
          weight: "約 630 公克（一般參考值）",
          window: "妊娠糖尿病篩檢常見 24–28 週",
          quotes: [
            tS("warm", "糖水好不好喝不重要，我在門外等妳。"),
            tS("act", "檢查完的三明治我先買好，口味照妳上次說的。"),
            tS("thanks", "謝謝妳為了一個檢查餓一個早上。"),
            tS("fun", "我會記住抽了幾管，回家不靠想像補充劇情。"),
            tS("warm", "報告上的數字我們抄下來，不自己判讀好壞。"),
            tS("act", "若醫師要調整飲食，我們一起改菜單，不讓妳獨吃。"),
            tS("thanks", "妳的肚子愈重，我愈該把路讓出來。"),
          ],
        },
        {
          week: 25,
          babyTitle: "鼻子開始通，脂肪慢慢增加",
          baby: [
            "鼻孔打開，練習呼吸樣的動作，吸的是羊水。",
            "體脂增加，皮膚會慢慢不那麼透明。",
            "作息開始有比較醒和比較靜的時段。",
          ],
          mom: [
            "燒心、便秘、痔瘡都可能來報到，跟她說不丟臉。",
            "睡得更碎。",
            "若糖水之後要調整飲食，她需要的是同伴不是監督。",
          ],
          dad: [
            "宵夜若她需要，選她說得過去的，不念健康經。",
            "廁所的步驟你保持乾淨，她會更常去。",
            "這週找一個不用早起的早晨讓她補眠。",
          ],
          length: "頭臀長約 22 公分",
          weight: "約 700 公克上下（一般參考）",
          quotes: [
            tS("warm", "飲食若要調整，我跟妳吃同一套，不當監察人。"),
            tS("act", "這週末早上我帶出門的責任取消，妳繼續睡。"),
            tS("thanks", "那些不好啟齒的不舒服，謝謝妳還是告訴我。"),
            tS("fun", "燒心的夜晚我們可以一起坐著罵它兩句。"),
            tS("warm", "寶寶靜靜的時段不代表消失，不安就問醫師。"),
            tS("act", "我把床頭墊高一點，看燒心會不會好過些。"),
            tS("thanks", "妳的睡眠被切得很碎，我看見妳仍在撑。"),
          ],
        },
        {
          week: 26,
          babyTitle: "眼睛慢慢準備睜開",
          baby: [
            "眼瞼約在接下來幾週會打開，各資料的週數略有差異。",
            "大腦對聲音、光線的反應在發展。",
            "吸手指的畫面如果被超音波拍到，只是練習。",
          ],
          mom: [
            "肚子變重，翻身需要一個儀式。",
            "背與骨盆的痠可能變成每天的背景。",
            "她也許會想開始看生產的資料，也許完全不想。",
          ],
          dad: [
            "翻身時你當人力扶手。",
            "她不想看生產影片就不要播。",
            "約一次只走路、不逛街的短散步，她說停就停。",
          ],
          length: "頭臀長約 23 公分",
          weight: "約 800 公克上下（一般參考）",
          quotes: [
            tS("warm", "想了解生產的時候我陪妳看，不想看我們就關起來。"),
            tS("act", "妳翻身若需要拉力，我的手在。"),
            tS("thanks", "謝謝妳的背每天都在上班。"),
            tS("fun", "我練習當穩固的扶手，評價標準是妳不笑場。"),
            tS("warm", "短短走一段就回家，也算我們一起出門。"),
            tS("act", "骨盆帶或托腹帶要不要試，我先查尺寸，妳決定。"),
            tS("thanks", "妳沒有義務對懷孕保持興奮。"),
          ],
        },
        {
          week: 27,
          babyTitle: "腦很快地在長，脂肪變多",
          baby: [
            "大腦表面慢慢出現更多皺褶。",
            "體重增加的速度變快。",
            "對熟悉聲音更敏感，仍是發展中的感官。",
          ],
          mom: [
            "第三孕期前一週，產檢即將變密，她可能覺得被盯著。",
            "腳腫、抽筋、失眠可能疊在一起。",
            "有人會開始焦慮「生產」，你不要用統計安她。",
          ],
          dad: [
            "把後面每週的產檢先標進行事曆。",
            "她焦慮時，你聽完再問要解決問題還是只想被聽。",
            "家裡走道清乾淨，燈開關她摸得到。",
          ],
          length: "頭臀長約 24 公分",
          weight: "約 900 公克上下（一般參考）",
          quotes: [
            tS("warm", "產檢變密是時程，不是因為妳做得不夠好。"),
            tS("act", "後面的門診我先標好，衝突的工作我去調。"),
            tS("thanks", "謝謝妳願意把焦慮說出來，而不是一個人搜尋。"),
            tS("fun", "我把夜燈換成不刺眼的，這是我這週的工程成就。"),
            tS("warm", "統計數字不能抱妳，我可以。"),
            tS("act", "失眠的晚上我陪妳換房間坐，不滑新聞。"),
            tS("thanks", "妳的腳在腫、背在痠，還是把一天過完了。"),
          ],
        },
        {
          week: 28,
          babyTitle: "眼睛多半睜得開，第三孕期開始",
          baby: [
            "眼瞼大約在這階段前後睜開，資料之間差一點週數。",
            "頭臀長約 25 公分，體重約 1,000 公克，是平均參考。",
            "對熟悉聲音的動作反應更常被提到。",
          ],
          mom: [
            "產檢間隔變短。",
            "胎動是她每天的感覺，變少就要聯絡醫師，不靠 App 的次數。",
            "呼吸可能因為肚子上頂而變淺。",
          ],
          dad: [
            "每天問她胎動「跟她自己的平常比」相不相像。",
            "突然喘、胸痛、單側腫，直接就醫，不要觀察到明天。",
            "這週起把醫院電話設成手機收藏。",
          ],
          length: "頭臀長約 25 公分",
          weight: "約 1,000 公克（一般參考值）",
          window: "第 6 次產檢常在 28 週；胎動若她覺得明顯變少，聯絡醫師",
          quotes: [
            tS("warm", "胎動怎麼算我們聽醫師的，不採用網路上的及格線。"),
            tS("act", "醫院電話我設成收藏，也寫在冰箱上。"),
            tS("thanks", "謝謝妳每天都在感覺一個我摸不到的節奏。"),
            tS("fun", "第三孕期報到，我的行李是耐心和一雙好走的鞋。"),
            tS("warm", "喘的時候我們停下來，不跟時間表較勁。"),
            tS("act", "產檢變勤了，我的請假也一起變勤。"),
            tS("thanks", "妳的肺被肚子擠著，說話慢我都等。"),
          ],
        },
        {
          week: 29,
          babyTitle: "骨頭更硬，踢變成比較有份量的推",
          baby: [
            "肌肉和肺繼續成熟。",
            "空間變小，胎動可能從「踢」變成「推、滾」。",
            "眼睛能感覺光線的變化。",
          ],
          mom: [
            "頻尿變成生活的一部分。",
            "骨盆鬆開的感覺會讓她走路變慢。",
            "她可能對你的腳步聲或說話有反應，也可能沒有。",
          ],
          dad: [
            "夜尿時燈你先學著少開。",
            "走路你遷就她的速度，不看手錶。",
            "開始把待產包清單看一遍，先買不會過期的。",
          ],
          length: "頭臀長約 26 公分",
          weight: "約 1,200 公克上下（一般參考）",
          quotes: [
            tS("warm", "走路慢是身體在工作，不是我們遲到。"),
            tS("act", "待產包裡不會過期的，我這週先買齊。"),
            tS("thanks", "謝謝妳一夜起來好幾次還願意白天陪我說話。"),
            tS("fun", "我已經會在黑暗裡把廁所燈開成最小格。"),
            tS("warm", "胎動變成翻滾也算數，不安就問，不問網路。"),
            tS("act", "妳的水杯我負責補滿，放在固定的那一側。"),
            tS("thanks", "骨盆在鬆的時候，妳還是把日子過得很整齊。"),
          ],
        },
        {
          week: 30,
          babyTitle: "腦子很快地長，頭髮更明顯",
          baby: [
            "大腦急速發展，體重增加。",
            "頭髮從細細的變得比較看得到。",
            "骨髓開始負責更多造血的工作。",
          ],
          mom: [
            "疲倦會回來，像第一孕期但身體更重。",
            "背、恥骨、髖都可能輪流抗議。",
            "心情可能因為睡不好而薄。",
          ],
          dad: [
            "她說累，你就讓計畫縮小，不說「可是我們已經約了」。",
            "恥骨痛時，她上下床你扶。",
            "月子的合約若還沒看，這週看完終止條件。",
          ],
          length: "頭臀長約 27 公分",
          weight: "約 1,300 公克上下（一般參考）",
          quotes: [
            tS("warm", "約可以改，妳的背不能改期。"),
            tS("act", "月子合約的取消條款我唸給妳聽，我們再簽名。"),
            tS("thanks", "睡不好還在應付一天，我知道那很耗。"),
            tS("fun", "我宣布這週的社交配額：一個，而且可以是零。"),
            tS("warm", "情緒薄的時候我不起哄，也不消失。"),
            tS("act", "上下床我扶妳，當固定服務。"),
            tS("thanks", "謝謝妳還願意把哪裡痛講清楚。"),
          ],
        },
        {
          week: 31,
          babyTitle: "五種感官都在線上練習",
          baby: [
            "感官都在發展，仍不是出生後的那種清楚。",
            "踢、伸、抓會同時發生。",
            "體重每週增加的速度讓她的肚子更沉。",
          ],
          mom: [
            "動作變慢是保護，不是拖累你。",
            "可能開始有假性宮縮，不規則、休息會緩。規則或愈來愈痛就要聯絡醫院。",
            "她會想把家裡整理一輪，你幫忙出力，不讓她搬。",
          ],
          dad: [
            "整理嬰兒用品時你搬箱子。",
            "假性宮縮和該就醫的差別，把醫師的原話記在記事本。",
            "這週給她一次不想討論寶寶的晚餐。",
          ],
          length: "頭臀長約 28 公分前後",
          weight: "約 1,500 公克上下（一般參考）",
          quotes: [
            tS("warm", "今晚吃飯我們可以只聊別的，寶寶先旁聽。"),
            tS("act", "箱子我搬，妳負責指哪一個要留下。"),
            tS("thanks", "謝謝妳的動作變慢，那是在保護你們兩個。"),
            tS("fun", "我的新技能是把醫師的話原句記下來，不加註解。"),
            tS("warm", "肚子規則地痛就出門，我們不在家裡比賽忍耐。"),
            tS("act", "嬰兒床或床邊床的位置我先量過再組。"),
            tS("thanks", "妳還願意把家裡變得適合一個新人，我很感動。"),
          ],
        },
        {
          week: 32,
          babyTitle: "圓嘟嘟的，胎毛開始準備脫落",
          baby: [
            "皮下脂肪變多，輪廓變圓。",
            "胎毛之後會慢慢掉。",
            "頭臀長約 28 公分、體重約 1,700 公克，是平均參考。",
          ],
          mom: [
            "很多醫院從這週把產檢排得更近。",
            "喘、燒心、睡不著可能同時在。",
            "她也許準備好打包，也許完全不想面對。",
          ],
          dad: [
            "待產包今天打開袋子，先裝證件影本和充電線。",
            "問她想用哪一支行李箱。",
            "確認醫院夜間怎麼進。",
          ],
          length: "頭臀長約 28 公分",
          weight: "約 1,700 公克（一般參考值）",
          window: "32 週起可以開始裝待產包，36 週前再檢查一次",
          quotes: [
            tS("warm", "不想打包也沒關係，我先裝我自己的那一袋。"),
            tS("act", "醫院夜裡從哪個門進，我這週走一次。"),
            tS("thanks", "肚子已經很重了，謝謝妳還讓我靠近。"),
            tS("fun", "充電線若失蹤，本次懷孕的反派就是它。"),
            tS("warm", "產檢愈來愈勤，我會愈來愈早請假。"),
            tS("act", "行李箱我清出來放在衣櫃旁，妳點頭再往裡裝。"),
            tS("thanks", "睡不著的夜晚都算妳在付出。"),
          ],
        },
        {
          week: 33,
          babyTitle: "頭可能還會轉，骨骼除了頭骨都比較硬",
          baby: [
            "頭骨仍留著縫，為了以後通過產道。",
            "免疫相關的物質從媽媽這邊過來，細節以醫師說明為準。",
            "胎位還可能再變。",
          ],
          mom: [
            "行動更慢，綁鞋帶變成一件工程。",
            "恥骨或坐骨神經痛會讓她不想走。",
            "情緒可能因為「快了」而緊。",
          ],
          dad: [
            "鞋子你幫她穿。",
            "汽座這週在車上裝好，不要等出院當天。",
            "她若說痛到走不了，就就醫，不說「再觀察」。",
          ],
          length: "身長參考約 43–45 公分（頭到腳，各表不同）",
          weight: "約 1,900 公克上下（一般參考）",
          quotes: [
            tS("warm", "鞋帶我來綁，這是這週最具體的愛。"),
            tS("act", "汽座我今天裝，裝不好就找人看，不硬撐。"),
            tS("thanks", "謝謝妳的骨盆還在撐這一切。"),
            tS("fun", "我彎腰的次數即將超過一輩子的總和，我接受。"),
            tS("warm", "胎位還沒轉正也很常見，我們聽下一次超音波。"),
            tS("act", "痛到影響走路，我們聯絡醫師，不靠熱敷解決。"),
            tS("thanks", "快了的壓力我分一半，雖然我分不走那個肚子。"),
          ],
        },
        {
          week: 34,
          babyTitle: "肺部繼續成熟，指甲更長",
          baby: [
            "肺部的表面活性物質在增加。",
            "指甲長到接近指尖。",
            "多數時間會待在一個比較固定的方向，但仍可能動。",
          ],
          mom: [
            "肚子發硬如果休息就緩、沒有規則，很多人也有；規則、變痛、出血就聯絡醫院。",
            "她可能對房間的佈置突然很有意見。",
            "疲倦和期待混在一起。",
          ],
          dad: [
            "房間她說要改，你就改，不討論美感太久。",
            "再確認一次車程，含塞車的版本。",
            "把待產包放到她走路就能拿到的櫃子。",
          ],
          length: "頭臀長約 30 公分、身長參考更長",
          weight: "約 2,100 公克（一般參考值）",
          quotes: [
            tS("warm", "房間想怎麼擺妳說了算，我是人力。"),
            tS("act", "塞車版的醫院路線我記在手機備忘錄第一行。"),
            tS("thanks", "謝謝妳在這麼重的時候還在設想一個家。"),
            tS("fun", "我對窗簾的意見是：妳喜歡的那種。"),
            tS("warm", "肚子一下一下地硬，我們照醫師教的方式看要不要出門。"),
            tS("act", "待產包移到門口櫃子，我貼一張清單在上面。"),
            tS("thanks", "妳的期待和害怕可以同時存在。"),
          ],
        },
        {
          week: 35,
          babyTitle: "腎臟成熟中，手的抓握更有力",
          baby: [
            "四肢更圓，皮膚不再那麼皺。",
            "抓握反射變得比較有力。",
            "體重繼續增加，空間更擠。",
          ],
          mom: [
            "呼吸、吃飯、彎腰都要重新學。",
            "GBS 採檢的窗口到了。",
            "她可能會想把工作收尾，你幫忙擋不合理的加班。",
          ],
          dad: [
            "GBS 那天你陪，結果記在產檢紀錄。",
            "她若還在上班，你跟她一起看最後幾週怎麼排。",
            "晚上按摩只在她開口時做，不做太大力。",
          ],
          length: "身長參考約 46 公分上下",
          weight: "約 2,400 公克上下（一般參考）",
          window: "GBS 篩檢常見 35–37 週",
          quotes: [
            tS("warm", "工作收尾由妳決定停在哪，我支持妳請假。"),
            tS("act", "GBS 的結果我寫進紀錄，生產時找得到。"),
            tS("thanks", "吃飯都要重新找角度，謝謝妳還願意吃。"),
            tS("fun", "我的按摩力道改成「貓咪踩奶」，太重妳就哼一聲。"),
            tS("warm", "空間變擠，胎動的形狀會變，不安我們就問。"),
            tS("act", "最後幾週的會議我幫妳想拒絕的說法。"),
            tS("thanks", "妳的身體已經很滿了，還在每天配合。"),
          ],
        },
        {
          week: 36,
          babyTitle: "很多寶寶這時把頭轉向下面",
          baby: [
            "不少寶寶在這附近變成頭朝下，也有人還沒有。",
            "胎毛變少，皮膚更光滑。",
            "身長和體重的參考值差很多，大約落在 2,500 公克上下，只是平均。",
          ],
          mom: [
            "肚子下墜時她會覺得喘稍好、頻尿更勤，不一定每個人都這樣。",
            "產檢幾乎每週。",
            "她可能開始害怕生產那天。",
          ],
          dad: [
            "待產包整袋倒出來再裝一次，兩個人一起對。",
            "把她害怕的點寫下來，下次產檢問醫師，不在夜裡自己嚇自己。",
            "你的假期從哪天能請，這週跟公司確認。",
          ],
          length: "身長參考約 47 公分",
          weight: "約 2,500–2,700 公克（一般參考，個別差異大）",
          window: "36 週前把待產包與證件再確認一次",
          quotes: [
            tS("warm", "害怕生產是正常的，我們把問題留給醫師，不留給半夜。"),
            tS("act", "待產包我們今晚倒出來重新對一次。"),
            tS("thanks", "每週產檢妳都還願意去，我都在。"),
            tS("fun", "我的行李比妳少，所以我會當那個記得充電器的人。"),
            tS("warm", "頭朝下或還沒有，都先聽這次超音波。"),
            tS("act", "公司的假我這週問到可以請的日期。"),
            tS("thanks", "妳把一個快要足月的肚子帶到這裡了。"),
          ],
        },
        {
          week: 37,
          babyTitle: "足月了，仍可能再等",
          baby: [
            "國健署的資料把 37 週起視為足月。",
            "脂肪繼續增加，抓握更穩。",
            "什麼時候出生沒有標準日期。",
          ],
          mom: [
            "她可能每一天都覺得「會不會是今天」。",
            "這種期待會累。",
            "假性宮縮可能變多。",
          ],
          dad: [
            "你不要每小時問「有沒有感覺」。",
            "證件袋做最後確認。",
            "把她想在發動時打給誰的順序寫紙上。",
          ],
          length: "身長參考約 48–49 公分",
          weight: "約 2,900 公克上下（一般參考）",
          window: "足月之後的出發時機，以醫師交代的為準",
          quotes: [
            tS("warm", "今天不是期限，是「從這週起我們更留心」的開始。"),
            tS("act", "要打給誰、順序如何，我寫在待產包夾層。"),
            tS("thanks", "謝謝妳承受「是不是今天」的每一個早晨。"),
            tS("fun", "我不再每小時詢問宮縮，改為提供點心與沉默。"),
            tS("warm", "假性宮縮讓妳煩的時候，我們照醫師教的休息方式做。"),
            tS("act", "手機滿電、車有油，我每天檢查這兩件。"),
            tS("thanks", "足月這兩個字是妳走過來的。"),
          ],
        },
        {
          week: 38,
          babyTitle: "繼續長脂肪，胎毛多半快退了",
          baby: [
            "胎毛和胎脂變少，皮膚更像新生兒。",
            "肺部與腦仍在最後階段的成熟。",
            "頭可能更下降，也可能還沒有。",
          ],
          mom: [
            "下墜感、骨盆壓迫、睡得很差，都常見。",
            "她也許不想再懷孕了，這種不耐煩很合理。",
            "還沒生不代表晚，預產期只是估計。",
          ],
          dad: [
            "少說「再撐一下」。改說「今天想怎麼過」。",
            "家裡的動線再走一次：燈、毛巾、袋子。",
            "你自己也睡，陣痛若在夜裡開始，你得開車。",
          ],
          length: "身長參考約 49 公分",
          weight: "約 3,100 公克上下（一般參考）",
          quotes: [
            tS("warm", "還沒有發動也很正常，預產期不是截止日期。"),
            tS("act", "今天想出門或想躺著，都由妳選，我配合。"),
            tS("thanks", "妳已經做得夠久了，不耐煩我接得住。"),
            tS("fun", "我不再說「再撐一下」，改說「今天吃什麼」。"),
            tS("warm", "骨盆沉沉的感覺若讓妳擔心，我們問醫師。"),
            tS("act", "我白天補眠，夜裡才有辦法當司機。"),
            tS("thanks", "謝謝妳的身體還在做最後的準備。"),
          ],
        },
        {
          week: 39,
          babyTitle: "隨時都可能，也隨時可以再等一天",
          baby: [
            "器官功能持續成熟。",
            "體重仍在增加，空間非常擠。",
            "出生的日子不是你能排程的會議。",
          ],
          mom: [
            "每一次宮縮都可能讓她緊張。",
            "她需要你穩定，不需要你更慌。",
            "休息、吃她吃得下的，比一直走樓梯重要，除非醫師這樣建議。",
          ],
          dad: [
            "陣痛計時器放在手機第一頁。",
            "你先練一次「開始、結束」怎麼按。",
            "家人的報備由你發，她不用回訊息。",
          ],
          length: "身長參考約 50 公分",
          weight: "約 3,300 公克上下（一般參考）",
          quotes: [
            tS("warm", "每一次緊一下，我們就看它走不走，不預支恐慌。"),
            tS("act", "家人那邊我回覆，妳的手機可以飛行。"),
            tS("thanks", "擠了這麼多週，謝謝妳還願意相信我。"),
            tS("fun", "計時器我練過了，不會在緊要關頭按到計算機。"),
            tS("warm", "走不走樓梯聽醫師的，不聽親戚的。"),
            tS("act", "袋子放在門邊，鑰匙掛在固定的鉤上。"),
            tS("thanks", "妳已經把一個小的人帶到足月之後了。"),
          ],
        },
        {
          week: 40,
          babyTitle: "預產期到了，日子仍是估計",
          baby: [
            "40 週的身長大約 50 公分、體重約 3,000 到 3,500 公克，個別差很多。",
            "繼續長脂肪，等待的時間也是發展。",
            "過了預產期怎麼辦，只有產檢醫師能依她的情況說。",
          ],
          mom: [
            "被問「還沒生喔」會很煩，你幫她擋。",
            "她可能又期待又害怕被催生或繼續等。",
            "睡眠可能更破碎。",
          ],
          dad: [
            "所有「怎麼還不生」的訊息你回。",
            "回診你陪，問題先寫：若超過預產期，醫院的安排是什麼。",
            "家裡保持能隨時出門的狀態。",
          ],
          length: "身長約 50 公分（一般參考）",
          weight: "約 3,000–3,500 公克（一般參考，差異很大）",
          window: "超過預產期後的回診與安排，以醫師當次說明為準",
          quotes: [
            tS("warm", "預產期是估計，不是妳跟寶寶的截止日期。"),
            tS("act", "「怎麼還不生」這種訊息我來回，妳不用看。"),
            tS("thanks", "走到這一天，謝謝妳沒有放棄休息。"),
            tS("fun", "我準備了一句標準回答：都好，醫師有安排。"),
            tS("warm", "等或下一步，我們只聽這次看妳的醫師。"),
            tS("act", "出門的鞋子和鑰匙今晚就放在一起。"),
            tS("thanks", "不管哪一天出生，都是妳走完的路。"),
          ],
        },
      ];
    function tT(e) {
      return e < 0 ? t_[0] : e > 40 ? t_[40] : (t_[e] ?? t_[40]);
    }
    let tW = { mood: 0, full: 0, calm: 0 };
    function tq({
      state: e,
      ga: t,
      today: a,
      score: l,
      streak: s,
      onQuote: n,
      onMom: r,
      onChecks: c,
      onToggleTask: m,
      onBoost: x,
      onTogether: together,
      onPostpartum: openPp,
      onQuick: quickPp,
    }) {
      let u,
        h = tT(t.week),
        p = M(t.week),
        b =
          (function (e = new Date()) {
            let t = e.getHours();
            return t >= 22 || t < 6;
          })() ||
          (0 === l.points && 0 === s && t.totalDays > 1),
        f = e.vitals[a] ?? tW,
        g = e.logs.find((e) => e.date === a)?.mood ?? 0,
        j = Math.min(100, 28 + 10 * !!l.quote + 6 * g + f.mood),
        y = Math.min(100, 18 + l.points + f.full),
        N = Math.min(
          100,
          22 + Math.min(30, 5 * s) + 8 * !!e.profile.hospitalPhone + f.calm,
        ),
        [v, F] = (0, i.useState)(
          `${"早安" === w() ? "爸爸早安" : "爸爸"}～今天${e.profile.partnerName}有沒有好好吃早餐呢？`,
        ),
        [E, A] = (0, i.useState)(!1),
        [flash, setFlash] = (0, i.useState)(""),
        C = h.dad.findIndex((a, l) => !e.dadDone[`${t.week}-${l}`]),
        $ = -1 === C ? 2 : C,
        D = !!e.dadDone[`${t.week}-${$}`],
        z = [l.quote, l.log, D].filter(Boolean).length,
        S =
          null == p.nextWeek ? null : 7 * p.nextWeek - Math.max(0, t.totalDays),
        _ = ((p.nextWeek ?? 41) - p.from) * 7,
        T = Math.max(0, t.totalDays - 7 * p.from),
        W = null == p.nextWeek ? 100 : Math.min(100, (T / _) * 100),
        q = P(e, a),
        ppHome = aPp(e.postpartum, e.birth),
        gameOn = !1 !== e.gameEnabled,
        dayStat = aStats(ppHome),
        B = t.overdue
          ? `超過預產期 ${Math.abs(t.daysUntil)} 天`
          : `距預產期 ${t.daysUntil} 天`;
      function I(e, t) {
        x(e), F(t), A(!0), window.setTimeout(() => A(!1), 550);
      }
      return (0, o.jsxs)("div", {
        className: "space-y-3",
        children: [
          (0, o.jsxs)("header", {
            className: "flex items-start justify-between gap-3 pt-2",
            children: [
              (0, o.jsxs)("div", {
                children: [
                  (0, o.jsxs)("h1", {
                    className: "text-[26px] font-black",
                    children: [w(), "，準爸爸"],
                  }),
                  (0, o.jsxs)("p", {
                    className: "text-sm text-[#7A736E]",
                    children: [
                      ((u = d(a)),
                      `${u.getFullYear()}/${k(u.getMonth() + 1)}/${k(u.getDate())} 週${["日", "一", "二", "三", "四", "五", "六"][u.getDay()]}`),
                      " · ",
                      B,
                    ],
                  }),
                ],
              }),
              (0, o.jsxs)("span", {
                className:
                  "rounded-full bg-[#FFE8E0] px-3 py-1 text-sm font-extrabold text-[#E8896C]",
                children:
                  ppHome.enabled && ppHome.birthDate
                    ? aAge(ppHome.birthDate)
                    : [t.week, " 週 ", t.day, " 天"],
              }),
            ],
          }),
          q
            ? (0, o.jsxs)("button", {
                type: "button",
                onClick: c,
                className:
                  "flex w-full items-center gap-3 rounded-[18px] bg-[#FFF6D9] px-3 py-3 text-left",
                children: [
                  (0, o.jsx)("span", {
                    className:
                      "grid h-10 w-10 place-items-center rounded-xl bg-white text-[#E8896C]",
                    children: (0, o.jsx)(tC, { size: 18 }),
                  }),
                  (0, o.jsxs)("span", {
                    children: [
                      (0, o.jsxs)("span", {
                        className: "block text-sm font-extrabold",
                        children: [
                          q.date === a
                            ? "今天"
                            : q.date.slice(5).replace("-", "/"),
                          q.time ? ` ${q.time}` : "",
                          " ",
                          q.title,
                        ],
                      }),
                      (0, o.jsx)("span", {
                        className: "block text-xs text-[#7A736E]",
                        children: q.bring ? `記得帶${q.bring}` : q.focus,
                      }),
                    ],
                  }),
                ],
              })
            : null,
          (0, o.jsxs)("section", {
            className:
              "rounded-[18px] bg-white px-4 py-3 shadow-[0_8px_24px_rgba(63,58,55,0.05)]",
            children: [
              (0, o.jsx)("p", {
                className: "text-sm font-extrabold",
                "data-testid": "home-privacy",
                children: "只存在這支手機",
              }),
              (0, o.jsx)("p", {
                className: "mt-1 text-xs leading-5 text-[#7A736E]",
                children:
                  "資料沒有上傳，我們看不到。清除瀏覽器資料或換手機前如果沒備份，紀錄會不見。請偶爾下載一份 JSON。",
              }),
              (0, o.jsx)("button", {
                type: "button",
                onClick: together,
                className: "mt-2 text-sm font-extrabold text-[#E8896C]",
                children: "和另一半一起照顧",
              }),
            ],
          }),
          ppHome.enabled
            ? (0, o.jsxs)("section", {
                className:
                  "rounded-[18px] bg-white px-4 py-3 shadow-[0_8px_24px_rgba(63,58,55,0.05)]",
                children: [
                  (0, o.jsxs)("div", {
                    className: "flex items-center justify-between",
                    children: [
                      (0, o.jsx)("h2", {
                        className: "font-black",
                        children: "今天的寶寶",
                      }),
                      (0, o.jsx)("button", {
                        type: "button",
                        onClick: openPp,
                        className: "text-xs font-extrabold text-[#E8896C]",
                        children: "全部紀錄",
                      }),
                    ],
                  }),
                  (0, o.jsx)("p", {
                    className: "mt-1 text-xs leading-5 text-[#7A736E]",
                    "data-testid": "home-post-stats",
                    children: `親餵左 ${dayStat.breastL} · 右 ${dayStat.breastR} · 瓶餵 ${dayStat.bottleMl} ml · 尿布濕 ${dayStat.wet} 便 ${dayStat.dirty}`,
                  }),
                  flash
                    ? (0, o.jsx)("p", {
                        className: "mt-1 text-sm font-extrabold text-[#E8896C]",
                        children: flash,
                      })
                    : null,
                  (0, o.jsxs)("div", {
                    className: "mt-2 grid grid-cols-3 gap-2",
                    children: [
                      (0, o.jsx)("button", {
                        type: "button",
                        onClick: () => {
                          quickPp("feed", { kind: "breast", side: "L" }),
                            setFlash("已記下左邊親餵");
                        },
                        className: "h-11 rounded-full bg-[#FFE8E0] text-sm font-extrabold",
                        children: "親餵左",
                      }),
                      (0, o.jsx)("button", {
                        type: "button",
                        onClick: () => {
                          quickPp("feed", { kind: "breast", side: "R" }),
                            setFlash("已記下右邊親餵");
                        },
                        className: "h-11 rounded-full bg-[#FFE8E0] text-sm font-extrabold",
                        children: "親餵右",
                      }),
                      (0, o.jsx)("button", {
                        type: "button",
                        onClick: () => {
                          quickPp("diaper", { kind: "wet" }),
                            setFlash("已記下濕尿布");
                        },
                        className: "h-11 rounded-full bg-[#E6F5EF] text-sm font-extrabold",
                        children: "濕尿布",
                      }),
                    ],
                  }),
                ],
              })
            : null,
          gameOn
            ? (0, o.jsxs)(tf, {
            children: [
              (0, o.jsxs)("div", {
                className: "relative z-10 flex items-center justify-between",
                children: [
                  (0, o.jsxs)("span", {
                    className:
                      "shrink-0 whitespace-nowrap rounded-full bg-[#EEF1FC] px-3 py-1 text-xs font-extrabold text-[#5C6AA8]",
                    children: [
                      "No.",
                      String(p.id).padStart(2, "0"),
                      " ",
                      p.name,
                    ],
                  }),
                  (0, o.jsxs)("span", {
                    className:
                      "rounded-full bg-[#FFF6D9] px-3 py-1 text-xs font-extrabold",
                    children: ["Lv.", t.week],
                  }),
                ],
              }),
              (0, o.jsx)(tw, {
                form: p,
                nap: b,
                boop: E,
                kick: p.id >= 7 && !b,
                heartbeat: p.id >= 3 && !b,
                className: "max-w-[176px]",
              }),
              (0, o.jsx)("div", {
                className:
                  "mx-auto mt-1 max-w-[320px] rounded-2xl bg-[#FFF6D9] px-3 py-2 text-center text-sm font-bold leading-6",
                children: b && !E ? "我先打個盹，等你回來，不急。" : v,
              }),
              (0, o.jsxs)("div", {
                className: "mt-1 space-y-2",
                children: [
                  (0, o.jsx)(tB, {
                    label: "心情",
                    value: j,
                    bar: "bg-[#F4A48A]",
                    track: "bg-[#FFE8E0]",
                  }),
                  (0, o.jsx)(tB, {
                    label: "飽足感",
                    value: y,
                    bar: "bg-[#F5D98B]",
                    track: "bg-[#FFF6D9]",
                  }),
                  (0, o.jsx)(tB, {
                    label: "安心度",
                    value: N,
                    bar: "bg-[#8FCBB5]",
                    track: "bg-[#E6F5EF]",
                  }),
                ],
              }),
              (0, o.jsxs)("div", {
                className: "mt-3 grid grid-cols-3 gap-2",
                children: [
                  (0, o.jsx)(tI, {
                    label: "摸摸頭",
                    onClick: () => I("mood", "摸摸頭好舒服，爸爸的手暖暖的。"),
                  }),
                  (0, o.jsx)(tI, {
                    label: "餵愛心",
                    onClick: () => I("full", "愛心吃下去了，今天暖暖的。"),
                  }),
                  (0, o.jsx)(tI, {
                    label: "說悄悄話",
                    onClick: () =>
                      I("calm", "悄悄話我記住了，你的聲音好好聽。"),
                  }),
                ],
              }),
              (0, o.jsxs)("div", {
                className: "mt-3",
                children: [
                  (0, o.jsxs)("div", {
                    className:
                      "mb-1 flex justify-between text-xs font-bold text-[#7A736E]",
                    children: [
                      (0, o.jsx)("span", {
                        children:
                          null == S
                            ? "足月之後，慢慢等你"
                            : `距離下次進化還有 ${Math.max(0, S)} 天`,
                      }),
                      (0, o.jsx)("span", {
                        children: p.nextWeek ? `第 ${p.nextWeek} 週` : p.name,
                      }),
                    ],
                  }),
                  (0, o.jsx)("div", {
                    className:
                      "h-2.5 overflow-hidden rounded-full bg-[#FFF6D9]",
                    children: (0, o.jsx)("div", {
                      className: "h-full rounded-full bg-[#F5D98B]",
                      style: { width: `${W}%` },
                    }),
                  }),
                ],
              }),
            ],
          })
            : (0, o.jsxs)(tf, {
              children: [
                (0, o.jsxs)("div", {
                  className: "flex items-center justify-between",
                  children: [
                    (0, o.jsxs)("h2", {
                      className: "font-black",
                      children: [e.profile.babyName, "這週"],
                    }),
                    (0, o.jsxs)("span", {
                      className:
                        "rounded-full bg-[#EEF1FC] px-3 py-1 text-xs font-extrabold text-[#5C6AA8]",
                      children: ["第 ", t.week, " 週"],
                    }),
                  ],
                }),
                (0, o.jsx)("p", {
                  className: "mt-2 text-sm leading-6 text-[#7A736E]",
                  children: p.blurb,
                }),
                (0, o.jsx)("p", {
                  className: "mt-1 text-xs leading-5 text-[#A8A29E]",
                  children:
                    "養成先關著。想摸摸頭或看進化，到備份與設定打開「寶寶養成」。圖鑑還在。",
                }),
              ],
            }),
          (0, o.jsxs)(tf, {
            children: [
              (0, o.jsxs)("div", {
                className: "mb-1 flex items-center justify-between",
                children: [
                  (0, o.jsx)("h2", {
                    className: "font-black",
                    children: "今日任務",
                  }),
                  (0, o.jsxs)("span", {
                    className: "text-xs font-bold text-[#A8A29E]",
                    children: ["已完成 ", z, " / 3"],
                  }),
                ],
              }),
              (0, o.jsx)(tL, {
                on: l.quote,
                label: "讀今日一句，對她說出口",
                onClick: n,
              }),
              (0, o.jsx)(tL, {
                on: l.log,
                label: `問${e.profile.partnerName}今天感覺如何，記一筆`,
                onClick: r,
              }),
              (0, o.jsx)(tL, { on: D, label: h.dad[$], onClick: () => m($) }),
            ],
          }),
        ],
      });
    }
    function tB({ label: e, value: t, bar: a, track: l }) {
      return (0, o.jsxs)("div", {
        children: [
          (0, o.jsxs)("div", {
            className: "mb-0.5 flex justify-between text-xs font-bold",
            children: [
              (0, o.jsx)("span", { children: e }),
              (0, o.jsx)("span", { children: t }),
            ],
          }),
          (0, o.jsx)("div", {
            className: `h-2.5 overflow-hidden rounded-full ${l}`,
            children: (0, o.jsx)("div", {
              className: `h-full rounded-full ${a}`,
              style: { width: `${t}%` },
            }),
          }),
        ],
      });
    }
    function tI({ label: e, onClick: t }) {
      return (0, o.jsx)("button", {
        type: "button",
        onClick: t,
        className:
          "h-14 rounded-2xl bg-[#FFE8E0] text-sm font-extrabold text-[#3F3A37] active:scale-95",
        children: e,
      });
    }
    function tL({ on: e, label: t, onClick: a }) {
      return (0, o.jsxs)("button", {
        type: "button",
        onClick: a,
        className:
          "flex w-full items-center gap-3 border-b border-[#F7F1EC] py-3 text-left last:border-0",
        children: [
          e
            ? (0, o.jsx)(tz, { className: "shrink-0 text-[#8FCBB5]" })
            : (0, o.jsx)(tD, { className: "shrink-0 text-[#E7D9D0]" }),
          (0, o.jsx)("span", {
            className: `flex-1 text-sm font-bold ${e ? "text-[#7A736E] line-through" : ""}`,
            children: t,
          }),
        ],
      });
    }
    let tO = {
      name: "heart",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",
            key: "mvr1a0",
          },
        ],
      ],
    };
    tO.node;
    let tR = X(tO),
      tP = [
        { id: "warm", label: "溫暖" },
        { id: "fun", label: "幽默" },
        { id: "thanks", label: "感謝" },
        { id: "act", label: "實際行動" },
      ];
    function tU({ state: e, ga: t, today: a, streak: l, onSay: s, onFav: n }) {
      let r = Math.min(40, Math.max(0, t.week)),
        m = tT(r),
        [u, h] = (0, i.useState)(null),
        p = m.quotes
          .map((e, t) => ({ ...e, id: `w${r}-${t}` }))
          .filter((e) => !u || e.tone === u),
        f = m.quotes[Math.min(6, t.day)] ? Math.min(6, t.day) : 0,
        [g, w] = (0, i.useState)(0),
        k = e.said[a],
        j = (0, i.useMemo)(
          () =>
            p.length
              ? u || 0 !== g
                ? p[g % p.length]
                : { ...m.quotes[f], id: `w${r}-${f}` }
              : { ...m.quotes[0], id: `w${r}-0` },
          [p, u, g, m.quotes, f, r],
        ),
        y = e.favorites.includes(j.id);
      async function N() {
        let t = `${j.text}
——想對${e.profile.partnerName}說的一句`;
        await navigator.clipboard?.writeText(t), alert("句子已複製。");
      }
      async function v() {
        let t = `${j.text}
——想對${e.profile.partnerName}說的一句`;
        if (navigator.share)
          try {
            await navigator.share({ text: t });
            return;
          } catch {}
        await navigator.clipboard?.writeText(t),
          window.open(
            `https://line.me/R/msg/text/?${encodeURIComponent(t)}`,
            "_blank",
            "noopener,noreferrer",
          );
      }
      let F = m.quotes.map((e, t) => ({ ...e, id: `w${r}-${t}` })),
        E = [6, 5, 4, 3, 2, 1, 0].map((t) => {
          let l = c(x(d(a), -t));
          return { date: l, on: L(e, l) };
        }),
        A = [1, 2].map((t) => {
          let l = c(x(d(a), -t)),
            s = b(e.profile.dueDate, d(l)),
            n = tT(s.week).quotes[Math.min(6, s.day)];
          return { label: 1 === t ? "昨天" : "前天", text: n?.text || "" };
        });
      return (0, o.jsxs)("div", {
        className: "space-y-3 pt-2",
        children: [
          (0, o.jsxs)("header", {
            className: "flex items-end justify-between",
            children: [
              (0, o.jsxs)("div", {
                children: [
                  (0, o.jsx)("h1", {
                    className: "text-[26px] font-black",
                    children: "今日一句",
                  }),
                  (0, o.jsxs)("p", {
                    className: "text-sm text-[#7A736E]",
                    children: ["第 ", t.week, " 週 · 第 ", t.day, " 天"],
                  }),
                ],
              }),
              (0, o.jsxs)("span", {
                className:
                  "rounded-full bg-white px-3 py-1 text-xs font-extrabold shadow",
                children: ["連勝 ", l, " 天"],
              }),
            ],
          }),
          (0, o.jsxs)("article", {
            className:
              "relative min-h-[210px] rounded-[24px] bg-gradient-to-b from-[#FFE8E0] to-[#FFF6F2] p-5",
            children: [
              (0, o.jsx)("div", {
                className: "text-5xl leading-none font-black text-[#F4A48A]/70",
                children: "“",
              }),
              (0, o.jsx)("p", {
                className: "mt-1 text-[20px] leading-9 font-extrabold",
                children: j.text,
              }),
              (0, o.jsxs)("p", {
                className: "mt-6 text-xs text-[#A8A29E]",
                children: ["給", e.profile.partnerName, "的一句話"],
              }),
              (0, o.jsx)("img", {
                src: ei(`baby/form${z(M(t.week).id)}.png`),
                alt: "",
                className: "absolute right-3 bottom-3 h-16 w-16 object-contain",
              }),
            ],
          }),
          (0, o.jsx)("div", {
            className: "flex flex-wrap gap-2",
            children: tP.map((e) =>
              (0, o.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    h(u === e.id ? null : e.id), w(0);
                  },
                  className: `rounded-full px-3 py-1.5 text-sm font-bold ${u === e.id ? "bg-[#FFE8E0] text-[#E8896C]" : "bg-white text-[#7A736E]"}`,
                  children: e.label,
                },
                e.id,
              ),
            ),
          }),
          (0, o.jsx)("div", {
            className: "flex justify-between px-1",
            children: E.map((e) =>
              (0, o.jsxs)(
                "div",
                {
                  className: "flex flex-col items-center gap-1",
                  children: [
                    (0, o.jsx)("span", {
                      className: `h-8 w-8 rounded-full ${e.on ? "bg-[#8FCBB5]" : "bg-[#F0E8E3]"}`,
                    }),
                    (0, o.jsx)("span", {
                      className: "text-[10px] text-[#A8A29E]",
                      children: e.date.slice(8),
                    }),
                  ],
                },
                e.date,
              ),
            ),
          }),
          (0, o.jsxs)("div", {
            className: "grid grid-cols-3 gap-2",
            children: [
              (0, o.jsx)("button", {
                type: "button",
                onClick: () => void N(),
                className:
                  "h-12 rounded-full bg-white text-sm font-extrabold shadow",
                children: "複製",
              }),
              (0, o.jsx)("button", {
                type: "button",
                onClick: () => w((e) => e + 1),
                className:
                  "h-12 rounded-full bg-white text-sm font-extrabold shadow",
                children: "換一句",
              }),
              (0, o.jsxs)("button", {
                type: "button",
                onClick: () => void v(),
                className:
                  "h-12 rounded-full bg-[#F4A48A] text-sm font-extrabold text-white",
                children: ["傳給", e.profile.partnerName],
              }),
            ],
          }),
          (0, o.jsxs)("button", {
            type: "button",
            onClick: () => n(j.id),
            className:
              "flex h-11 w-full items-center justify-center gap-1 rounded-full bg-white font-extrabold shadow",
            children: [
              (0, o.jsx)(tR, {
                size: 16,
                className: y ? "fill-[#E8896C] text-[#E8896C]" : "",
              }),
              " ",
              y ? "已收藏" : "收藏",
            ],
          }),
          (0, o.jsx)("button", {
            type: "button",
            disabled: !!k,
            onClick: () => s(j.id),
            className:
              "flex h-12 w-full items-center justify-center rounded-full bg-[#8FCBB5] text-[16px] font-extrabold text-white disabled:opacity-80",
            children: k ? "今天已經說了" : "我說了　+10 愛心",
          }),
          (0, o.jsxs)("section", {
            className:
              "rounded-[20px] bg-white p-4 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
            children: [
              (0, o.jsx)("h2", {
                className: "mb-2 font-black",
                children: "更多今日靈感",
              }),
              F.filter((e) => e.id !== j.id)
                .slice(0, 4)
                .map((e) =>
                  (0, o.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => {
                        h(null), w(F.findIndex((t) => t.id === e.id));
                      },
                      className:
                        "block w-full border-t border-[#F7F1EC] py-2 text-left text-sm",
                      children: e.text,
                    },
                    e.id,
                  ),
                ),
            ],
          }),
          (0, o.jsxs)("section", {
            className:
              "rounded-[20px] bg-white p-4 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
            children: [
              (0, o.jsxs)("div", {
                className: "mb-2 flex justify-between text-sm font-extrabold",
                children: [
                  (0, o.jsx)("span", { children: "最近的句子" }),
                  (0, o.jsxs)("span", {
                    className: "text-[#A8A29E]",
                    children: ["我的收藏 ", e.favorites.length],
                  }),
                ],
              }),
              A.map((e) =>
                (0, o.jsxs)(
                  "p",
                  {
                    className: "border-t border-[#F7F1EC] py-2 text-sm",
                    children: [
                      (0, o.jsx)("b", { className: "mr-2", children: e.label }),
                      e.text,
                    ],
                  },
                  e.label,
                ),
              ),
              e.favorites.length
                ? (0, o.jsxs)("p", {
                    className:
                      "border-t border-[#F7F1EC] pt-2 text-xs text-[#7A736E]",
                    children: [
                      "收藏了 ",
                      e.favorites.length,
                      " 句，換手機前記得匯出備份。",
                    ],
                  })
                : null,
            ],
          }),
        ],
      });
    }
    let tG = {
      name: "chevron-right",
      size: 24,
      node: [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]],
    };
    tG.node;
    let tV = X(tG),
      tH = {
        name: "flask-conical",
        size: 24,
        node: [
          [
            "path",
            {
              d: "M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",
              key: "18mbvz",
            },
          ],
          ["path", { d: "M6.453 15h11.094", key: "3shlmq" }],
          ["path", { d: "M8.5 2h7", key: "csnxdl" }],
        ],
      };
    tH.node;
    let tY = X(tH);
    function tJ({ state: e, ga: t, onToggle: a }) {
      let l,
        s,
        n,
        r,
        c,
        [m, u] = (0, i.useState)(0),
        h = (0, i.useRef)(null),
        p = Math.min(40, Math.max(0, t.week + m));
      (0, i.useEffect)(() => {
        h.current
          ?.querySelector(`[data-week="${p}"]`)
          ?.scrollIntoView({ inline: "center", block: "nearest" });
      }, [p]);
      let b = tT(p),
        g = M(p),
        w = b.dad.filter((t, a) => e.dadDone[`${p}-${a}`]).length;
      return (0, o.jsxs)("div", {
        className: "space-y-3 pt-2",
        children: [
          (0, o.jsxs)("div", {
            className: "flex items-center justify-between",
            children: [
              (0, o.jsx)("button", {
                type: "button",
                "aria-label": "上一週",
                onClick: () => u((e) => e - 1),
                disabled: p <= 0,
                className:
                  "grid h-10 w-10 place-items-center rounded-full bg-white disabled:opacity-30",
                children: (0, o.jsx)(tN, {}),
              }),
              (0, o.jsxs)("div", {
                className: "text-center",
                children: [
                  (0, o.jsxs)("h1", {
                    className: "text-[26px] font-black",
                    children: ["第 ", p, " 週"],
                  }),
                  (0, o.jsxs)("p", {
                    className: "text-xs text-[#7A736E]",
                    children: [
                      ((s = x((l = d(f(e.profile.dueDate, p, 0))), 6)),
                      (n = l.getMonth() === s.getMonth()),
                      (r = `${l.getFullYear()}/${k(l.getMonth() + 1)}/${k(l.getDate())}`),
                      (c = n
                        ? `${k(s.getMonth() + 1)}/${k(s.getDate())}`
                        : `${s.getFullYear()}/${k(s.getMonth() + 1)}/${k(s.getDate())}`),
                      `${r} – ${c}`),
                      " · ",
                      p < 13 ? "第一孕期" : p < 28 ? "第二孕期" : "第三孕期",
                    ],
                  }),
                ],
              }),
              (0, o.jsx)("button", {
                type: "button",
                "aria-label": "下一週",
                onClick: () => u((e) => e + 1),
                disabled: p >= 40,
                className:
                  "grid h-10 w-10 place-items-center rounded-full bg-white disabled:opacity-30",
                children: (0, o.jsx)(tV, {}),
              }),
            ],
          }),
          (0, o.jsx)("div", {
            ref: h,
            className: "flex gap-2 overflow-x-auto pb-1",
            children: Array.from({ length: 41 }, (e, a) =>
              (0, o.jsxs)(
                "button",
                {
                  type: "button",
                  "data-week": a,
                  onClick: () => u(a - t.week),
                  className: `shrink-0 rounded-full px-3 py-1.5 text-sm font-extrabold ${a === p ? "bg-[#F4A48A] text-white" : "bg-white text-[#7A736E]"}`,
                  children: [a, "週"],
                },
                a,
              ),
            ),
          }),
          (0, o.jsx)("div", {
            className: "flex justify-center gap-1",
            children: Array.from({ length: 12 }, (e, t) =>
              (0, o.jsx)(
                "span",
                {
                  className: `h-1.5 w-1.5 rounded-full ${t < g.id ? "bg-[#F4A48A]" : "bg-[#F0E8E3]"} ${t + 1 === g.id ? "w-4" : ""}`,
                },
                t,
              ),
            ),
          }),
          (0, o.jsxs)("section", {
            className: "rounded-[22px] bg-[#FFF6D9] p-4",
            children: [
              (0, o.jsxs)("div", {
                className: "flex gap-3",
                children: [
                  (0, o.jsx)("img", {
                    src: ei(`baby/form${z(g.id)}.png`),
                    alt: "",
                    className: "h-20 w-20 object-contain",
                  }),
                  (0, o.jsxs)("div", {
                    children: [
                      (0, o.jsx)("p", {
                        className: "text-xs font-extrabold text-[#E8896C]",
                        children: "寶寶這週",
                      }),
                      (0, o.jsx)("h2", {
                        className: "text-lg font-black leading-6",
                        children: b.babyTitle,
                      }),
                      (0, o.jsxs)("p", {
                        className: "mt-1 text-xs text-[#7A736E]",
                        children: [b.length, (0, o.jsx)("br", {}), b.weight],
                      }),
                    ],
                  }),
                ],
              }),
              (0, o.jsx)("ul", {
                className: "mt-3 space-y-1 text-sm",
                children: b.baby.map((e) =>
                  (0, o.jsxs)("li", { children: ["• ", e] }, e),
                ),
              }),
            ],
          }),
          (0, o.jsxs)("section", {
            className: "rounded-[22px] bg-[#EEF1FC] p-4",
            children: [
              (0, o.jsx)("p", {
                className: "text-xs font-extrabold text-[#5C6AA8]",
                children: "媽媽這週",
              }),
              (0, o.jsx)("ul", {
                className: "mt-2 space-y-1 text-sm",
                children: b.mom.map((e) =>
                  (0, o.jsxs)("li", { children: ["• ", e] }, e),
                ),
              }),
            ],
          }),
          (0, o.jsxs)("section", {
            className:
              "rounded-[22px] bg-white p-4 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
            children: [
              (0, o.jsxs)("div", {
                className: "mb-1 flex justify-between",
                children: [
                  (0, o.jsx)("h2", {
                    className: "font-black",
                    children: "爸爸這週做 3 件事",
                  }),
                  (0, o.jsxs)("span", {
                    className: "text-xs font-bold text-[#A8A29E]",
                    children: [w, "/3"],
                  }),
                ],
              }),
              b.dad.map((t, l) => {
                let s = !!e.dadDone[`${p}-${l}`];
                return (0, o.jsxs)(
                  "button",
                  {
                    type: "button",
                    onClick: () => a(p, l),
                    className:
                      "flex w-full items-start gap-3 border-t border-[#F7F1EC] py-3 text-left",
                    children: [
                      s
                        ? (0, o.jsx)(tz, {
                            className: "mt-0.5 shrink-0 text-[#8FCBB5]",
                          })
                        : (0, o.jsx)(tD, {
                            className: "mt-0.5 shrink-0 text-[#E7D9D0]",
                          }),
                      (0, o.jsx)("span", {
                        className: `text-sm font-bold ${s ? "text-[#7A736E] line-through" : ""}`,
                        children: t,
                      }),
                    ],
                  },
                  t,
                );
              }),
            ],
          }),
          b.window
            ? (0, o.jsxs)("section", {
                className: "flex gap-3 rounded-[22px] bg-[#FFF6D9] p-4 text-sm",
                children: [
                  (0, o.jsx)(tY, { className: "shrink-0 text-[#E8896C]" }),
                  (0, o.jsx)("p", {
                    className: "font-bold whitespace-pre-line",
                    children: b.window,
                  }),
                ],
              })
            : null,
          (0, o.jsx)("p", {
            className: "px-2 text-center text-xs leading-5 text-[#A8A29E]",
            children:
              "以上是一般資訊，每個人狀況不同，請以醫師說的為準。長度與體重是平均值，不是標準，也不判斷偏大或偏小。",
          }),
        ],
      });
    }
    let tZ = {
      name: "calendar-plus",
      size: 24,
      node: [
        ["path", { d: "M16 18h6", key: "987eiv" }],
        ["path", { d: "M16 2v3", key: "otl347" }],
        ["path", { d: "M19 15v6", key: "10aioa" }],
        [
          "path",
          {
            d: "M21 11.5V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h8.3",
            key: "jgwkxf",
          },
        ],
        ["path", { d: "M3 9h18", key: "1pudct" }],
        ["path", { d: "M8 2v3", key: "1ioesn" }],
      ],
    };
    tZ.node;
    let tK = X(tZ),
      tQ = {
        name: "plus",
        size: 24,
        node: [
          ["path", { d: "M5 12h14", key: "1ays0h" }],
          ["path", { d: "M12 5v14", key: "s699le" }],
        ],
      };
    tQ.node;
    let tX = X(tQ),
      t0 = {
        name: "trash",
        size: 24,
        node: [
          ["path", { d: "M10 11v6", key: "nco0om" }],
          ["path", { d: "M14 11v6", key: "outv1u" }],
          [
            "path",
            { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" },
          ],
          ["path", { d: "M3 6h18", key: "d0wm0j" }],
          [
            "path",
            { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" },
          ],
        ],
        aliases: ["trash-2"],
      };
    t0.node;
    let t1 = X(t0);
    function t2(e) {
      return e
        .replace(/\\/g, "\\\\")
        .replace(/\n/g, "\\n")
        .replace(/,/g, "\\,")
        .replace(/;/g, "\\;");
    }
    function t3(e, t) {
      let [a, l, s] = e.split("-");
      if (!t) return `${a}${l}${s}`;
      let [n, r] = t.split(":");
      return `${a}${l}${s}T${n}${r}00`;
    }
    function t8(e, t) {
      let a = new Blob(
          [
            (function (e, t = "準爸日誌") {
              let a = [
                "BEGIN:VCALENDAR",
                "VERSION:2.0",
                "PRODID:-//準爸日誌//ZH-TW",
                "CALSCALE:GREGORIAN",
                `X-WR-CALNAME:${t2(t)}`,
              ];
              for (let t of e) {
                let e = !!t.time;
                if (
                  (a.push("BEGIN:VEVENT"),
                  a.push(`UID:${t.id}@zhunba`),
                  a.push(`DTSTAMP:${t3(t.date, "00:00")}Z`),
                  e)
                ) {
                  a.push(`DTSTART:${t3(t.date, t.time)}`);
                  let [e, l] = (t.time || "09:00").split(":").map(Number),
                    s = 60 * e + l + 60,
                    n = String(Math.floor(s / 60)).padStart(2, "0"),
                    r = String(s % 60).padStart(2, "0");
                  a.push(`DTEND:${t3(t.date, `${n}:${r}`)}`);
                } else a.push(`DTSTART;VALUE=DATE:${t3(t.date)}`);
                a.push(`SUMMARY:${t2(t.title)}`),
                  t.description && a.push(`DESCRIPTION:${t2(t.description)}`),
                  a.push("END:VEVENT");
              }
              return a.push("END:VCALENDAR"), a.join("\r\n");
            })(t),
          ],
          { type: "text/calendar;charset=utf-8" },
        ),
        l = URL.createObjectURL(a),
        s = document.createElement("a");
      (s.href = l),
        (s.download = e),
        document.body.appendChild(s),
        s.click(),
        s.remove(),
        URL.revokeObjectURL(l);
    }
    function t6(e, t = 1280, a = 0.68) {
      return new Promise((l, s) => {
        let n = URL.createObjectURL(e),
          r = new Image();
        (r.onload = () => {
          let e = Math.min(1, t / Math.max(r.width, r.height)),
            o = Math.max(1, Math.round(r.width * e)),
            i = Math.max(1, Math.round(r.height * e)),
            d = document.createElement("canvas");
          (d.width = o), (d.height = i);
          let c = d.getContext("2d");
          if (!c) {
            URL.revokeObjectURL(n), s(Error("canvas"));
            return;
          }
          (c.fillStyle = "#fff"),
            c.fillRect(0, 0, o, i),
            c.drawImage(r, 0, 0, o, i);
          let m = d.toDataURL("image/jpeg", a);
          URL.revokeObjectURL(n), l(m);
        }),
          (r.onerror = () => {
            URL.revokeObjectURL(n), s(Error("read"));
          }),
          (r.src = n);
      });
    }
    function t5({ state: e, onRecords: t, onEdit: a, onChangePlan: l }) {
      var s, n;
      let r,
        [c, x] = (0, i.useState)("nhi"),
        u = m(),
        h = e.plans.filter((e) => e.group === c),
        p = e.plans.filter((t) => "nhi" === t.group && U(e, t.id)).length,
        b =
          h.find((t) => !U(e, t.id) && t.date >= u) ||
          h.find((t) => !U(e, t.id)),
        f = h.filter((t) => U(e, t.id)),
        g = h.filter((t) => !U(e, t.id));
      return (0, o.jsxs)("div", {
        className: "space-y-3 pt-2",
        children: [
          (0, o.jsxs)("header", {
            className: "flex items-start justify-between",
            children: [
              (0, o.jsxs)("div", {
                children: [
                  (0, o.jsx)("h1", {
                    className: "text-[26px] font-black",
                    children: "產檢時程",
                  }),
                  (0, o.jsxs)("p", {
                    className: "text-sm text-[#7A736E]",
                    children: ["公費 14 次 · 已完成 ", p, " 次"],
                  }),
                ],
              }),
              (0, o.jsxs)("button", {
                type: "button",
                onClick: t,
                className:
                  "rounded-full bg-[#E6F5EF] px-3 py-1 text-xs font-extrabold",
                children: ["超音波已記錄 ", e.records.length],
              }),
            ],
          }),
          (0, o.jsxs)("div", {
            className: "grid grid-cols-2 gap-2 rounded-full bg-[#F6EFEA] p-1",
            children: [
              (0, o.jsx)("button", {
                type: "button",
                onClick: () => x("nhi"),
                className: `h-10 rounded-full text-sm font-extrabold ${"nhi" === c ? "bg-white text-[#E8896C]" : "text-[#7A736E]"}`,
                children: "公費 14 次",
              }),
              (0, o.jsx)("button", {
                type: "button",
                onClick: () => x("opt"),
                className: `h-10 rounded-full text-sm font-extrabold ${"opt" === c ? "bg-white text-[#E8896C]" : "text-[#7A736E]"}`,
                children: "自費與選擇性",
              }),
            ],
          }),
          b
            ? (0, o.jsxs)("section", {
                className: "rounded-[22px] bg-[#FFF1EA] p-4",
                children: [
                  (0, o.jsxs)("div", {
                    className:
                      "flex justify-between text-xs font-extrabold text-[#E8896C]",
                    children: [
                      (0, o.jsx)("span", { children: "下一次" }),
                      (0, o.jsx)("span", {
                        children:
                          ((s = b.date),
                          (n = u),
                          (r = Math.round(
                            (d(s).getTime() - d(n).getTime()) / 864e5,
                          )) > 0
                            ? `還有 ${r} 天`
                            : 0 === r
                              ? "就是今天"
                              : `已過 ${Math.abs(r)} 天`),
                      }),
                    ],
                  }),
                  (0, o.jsxs)("h2", {
                    className: "mt-1 text-xl font-black",
                    children: [
                      b.title,
                      " · ",
                      b.week,
                      b.weekEnd ? `–${b.weekEnd}` : "",
                      " 週",
                    ],
                  }),
                  (0, o.jsxs)("p", {
                    className: "text-sm text-[#7A736E]",
                    children: [
                      b.date.replaceAll("-", "/"),
                      b.time ? ` ${b.time}` : "",
                    ],
                  }),
                  (0, o.jsx)("p", {
                    className: "mt-2 text-sm leading-6",
                    children: b.focus,
                  }),
                  b.bring
                    ? (0, o.jsxs)("p", {
                        className: "text-sm",
                        children: ["記得帶：", b.bring],
                      })
                    : null,
                  (0, o.jsxs)("div", {
                    className: "mt-3 grid grid-cols-2 gap-2",
                    children: [
                      (0, o.jsx)("input", {
                        type: "date",
                        value: b.date,
                        onChange: (e) =>
                          l(b.id, { date: e.target.value, dateEdited: !0 }),
                        className:
                          "rounded-xl border border-white bg-white px-2 py-2",
                      }),
                      (0, o.jsx)("input", {
                        type: "time",
                        value: b.time,
                        onChange: (e) =>
                          l(b.id, { time: e.target.value, dateEdited: !0 }),
                        className:
                          "rounded-xl border border-white bg-white px-2 py-2",
                      }),
                    ],
                  }),
                  (0, o.jsxs)("div", {
                    className: "mt-3 flex gap-2",
                    children: [
                      (0, o.jsx)("button", {
                        type: "button",
                        onClick: () => {
                          t8(`${b.title}.ics`, [
                            {
                              id: b.id,
                              title: b.title,
                              date: b.date,
                              time: b.time || void 0,
                              description: `${b.focus}
${b.note}`,
                            },
                          ]);
                        },
                        className:
                          "h-11 flex-1 rounded-full bg-white text-sm font-extrabold",
                        children: "加入行事曆",
                      }),
                      (0, o.jsx)("button", {
                        type: "button",
                        onClick: () => a(b.id),
                        className:
                          "h-11 flex-1 rounded-full bg-[#F4A48A] text-sm font-extrabold text-white",
                        children: "開始記錄",
                      }),
                    ],
                  }),
                ],
              })
            : null,
          f.length
            ? (0, o.jsxs)("section", {
                className:
                  "rounded-[22px] bg-white p-4 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
                children: [
                  (0, o.jsx)("h3", {
                    className: "mb-2 font-black",
                    children: "已完成",
                  }),
                  f.map((e) =>
                    (0, o.jsx)(
                      t4,
                      { plan: e, done: !0, onOpen: () => a(e.id) },
                      e.id,
                    ),
                  ),
                ],
              })
            : null,
          (0, o.jsxs)("section", {
            className:
              "rounded-[22px] bg-white p-4 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
            children: [
              (0, o.jsx)("h3", {
                className: "mb-2 font-black",
                children: "nhi" === c ? "接下來" : "自費與選擇性檢查",
              }),
              g.map((e) =>
                (0, o.jsx)(
                  t4,
                  { plan: e, highlight: e.id === b?.id, onOpen: () => a(e.id) },
                  e.id,
                ),
              ),
            ],
          }),
          (0, o.jsxs)("button", {
            type: "button",
            onClick: function () {
              t8(
                "準爸日誌-產檢.ics",
                e.plans.map((e) => ({
                  id: e.id,
                  title: `產檢 ${e.title}`,
                  date: e.date,
                  time: e.time || void 0,
                  description: `${e.focus}
${e.bring ? `記得帶：${e.bring}` : ""}
${e.note}`,
                })),
              );
            },
            className:
              "flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white font-extrabold shadow",
            children: [
              (0, o.jsx)(tK, { size: 18 }),
              " 全部匯出到 iPhone 行事曆",
            ],
          }),
          (0, o.jsx)("p", {
            className: "text-center text-xs leading-5 text-[#A8A29E]",
            "data-testid": "schedule-disclaimer",
            children:
              "週數與項目依據衛生福利部國民健康署《孕婦健康手冊》的 14 次產檢（第 8、12、16、20、24、28、30、32、34、36、37、38、39、40 週）。這是一般建議，實際日期以醫院安排為準，不能取代醫師的診斷。匯出的 .ics 用「檔案」或行事曆 App 打開，就會進 iPhone 行事曆。",
          }),
        ],
      });
    }
    function t4({ plan: e, done: t, highlight: a, onOpen: l }) {
      return (0, o.jsxs)("button", {
        type: "button",
        onClick: l,
        className: `flex w-full items-center gap-3 border-t border-[#F7F1EC] py-3 text-left ${a ? "rounded-xl bg-[#FFF1EA] px-2" : ""}`,
        children: [
          (0, o.jsx)("span", {
            className: `grid h-5 w-5 place-items-center rounded-full text-[10px] ${t ? "bg-[#8FCBB5] text-white" : "border border-[#E7D9D0]"}`,
            children: t ? "✓" : "",
          }),
          (0, o.jsxs)("span", {
            className: "flex-1 text-sm font-bold",
            children: [
              e.title,
              "　",
              e.week,
              e.weekEnd ? `–${e.weekEnd}` : "",
              " 週",
            ],
          }),
          (0, o.jsx)("span", {
            className: "text-xs text-[#A8A29E]",
            children: t ? "已記錄" : e.date.slice(5).replace("-", "/"),
          }),
        ],
      });
    }
    function t7({ state: e, onAdd: t, onOpen: a }) {
      let [l, s] = (0, i.useState)("efw"),
        n = (0, i.useMemo)(
          () =>
            [...e.records]
              .map((t) => {
                let a = b(e.profile.dueDate, d(t.date)),
                  s =
                    "efw" === l
                      ? t.efw
                      : (t.momWeight ??
                        e.logs.find((e) => e.date === t.date)?.weight);
                return s
                  ? { week: a.week + a.day / 7, value: s, label: t.date }
                  : null;
              })
              .filter((e) => !!e)
              .sort((e, t) => e.week - t.week),
          [e, l],
        ),
        r = (0, i.useMemo)(() => {
          if ("mom" !== l) return n;
          let t = e.logs
            .filter((e) => e.weight)
            .map((t) => {
              let a = b(e.profile.dueDate, d(t.date));
              return {
                week: a.week + a.day / 7,
                value: t.weight,
                label: t.date,
              };
            });
          return (t.length ? t : n).sort((e, t) => e.week - t.week);
        }, [l, n, e]),
        c = "mom" === l ? r : n,
        x = c.at(-1),
        u = P(e, m()),
        h = u
          ? Math.round((d(u.date).getTime() - d(m()).getTime()) / 864e5)
          : null;
      return (0, o.jsxs)("div", {
        className: "space-y-3 pt-2",
        children: [
          u && null != h
            ? (0, o.jsxs)("section", {
                className: "rounded-[22px] bg-[#FFF6D9] p-4",
                children: [
                  (0, o.jsx)("p", {
                    className: "text-xs font-extrabold text-[#E8896C]",
                    children: "下一次產檢",
                  }),
                  (0, o.jsx)("h2", {
                    className: "text-xl font-black",
                    children:
                      h > 0
                        ? `還有 ${h} 天`
                        : 0 === h
                          ? "就是今天"
                          : `已過 ${Math.abs(h)} 天`,
                  }),
                  (0, o.jsxs)("p", {
                    className: "text-sm",
                    children: [
                      u.title,
                      " · ",
                      u.date.replaceAll("-", "/"),
                      u.time ? ` ${u.time}` : "",
                    ],
                  }),
                  (0, o.jsx)("button", {
                    type: "button",
                    onClick: () =>
                      t8(`${u.title}.ics`, [
                        {
                          id: u.id,
                          title: u.title,
                          date: u.date,
                          time: u.time || void 0,
                          description: u.focus,
                        },
                      ]),
                    className:
                      "mt-3 h-11 w-full rounded-full bg-white text-sm font-extrabold",
                    children: "加入行事曆",
                  }),
                ],
              })
            : null,
          (0, o.jsxs)("header", {
            className: "flex items-start justify-between",
            children: [
              (0, o.jsxs)("div", {
                children: [
                  (0, o.jsx)("h1", {
                    className: "text-[26px] font-black",
                    children: "產檢紀錄",
                  }),
                  (0, o.jsxs)("p", {
                    className: "text-sm text-[#7A736E]",
                    children: [
                      "共 ",
                      e.records.length,
                      " 筆 · EFW 已記錄 ",
                      e.records.filter((e) => e.efw).length,
                      " 次",
                    ],
                  }),
                ],
              }),
              (0, o.jsx)("button", {
                type: "button",
                onClick: t,
                className:
                  "grid h-11 w-11 place-items-center rounded-full bg-[#F4A48A] text-white",
                "aria-label": "新增產檢紀錄",
                children: (0, o.jsx)(tX, {}),
              }),
            ],
          }),
          (0, o.jsxs)("div", {
            className: "grid grid-cols-2 gap-2 rounded-full bg-[#F6EFEA] p-1",
            children: [
              (0, o.jsx)("button", {
                type: "button",
                onClick: () => s("efw"),
                className: `h-10 rounded-full text-sm font-extrabold ${"efw" === l ? "bg-white text-[#E8896C]" : "text-[#7A736E]"}`,
                children: "寶寶預估體重",
              }),
              (0, o.jsx)("button", {
                type: "button",
                onClick: () => s("mom"),
                className: `h-10 rounded-full text-sm font-extrabold ${"mom" === l ? "bg-white text-[#E8896C]" : "text-[#7A736E]"}`,
                children: "媽媽體重",
              }),
            ],
          }),
          (0, o.jsxs)("section", {
            className:
              "rounded-[22px] bg-white p-4 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
            children: [
              (0, o.jsxs)("div", {
                className: "mb-2 flex justify-between text-sm font-extrabold",
                children: [
                  (0, o.jsx)("span", {
                    children:
                      "efw" === l ? "預估體重（公克）" : "媽媽體重（公斤）",
                  }),
                  (0, o.jsx)("span", {
                    className: "text-[#8FCBB5]",
                    children: x
                      ? `最新 ${x.value}${"efw" === l ? " g" : " kg"}`
                      : "還沒有數字",
                  }),
                ],
              }),
              (0, o.jsx)(ae, {
                points: c,
                mode: l,
                twins: e.records.some((e) => e.efwB) && "efw" === l,
                extra:
                  "efw" === l
                    ? e.records
                        .filter((e) => e.efwB)
                        .map((t) => ({
                          week: b(e.profile.dueDate, d(t.date)).week,
                          value: t.efwB,
                        }))
                    : [],
              }),
              (0, o.jsx)("p", {
                className: "mt-2 text-xs leading-5 text-[#7A736E]",
                children:
                  "只呈現你輸入的數字，不判斷正常與否，也不取代醫師的解讀。淡色帶只是示意形狀，不是生長標準。",
              }),
            ],
          }),
          [...e.records]
            .sort((e, t) => (t.date + t.time).localeCompare(e.date + e.time))
            .map((t) => {
              let l = b(e.profile.dueDate, d(t.date));
              return (0, o.jsxs)(
                "button",
                {
                  type: "button",
                  onClick: () => a(t.id),
                  className:
                    "w-full rounded-[22px] bg-white p-4 text-left shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
                  children: [
                    (0, o.jsxs)("div", {
                      className: "flex items-start justify-between gap-2",
                      children: [
                        (0, o.jsxs)("div", {
                          children: [
                            (0, o.jsxs)("p", {
                              className: "font-extrabold",
                              children: [
                                t.date.replaceAll("-", "/"),
                                " ",
                                t.time,
                              ],
                            }),
                            (0, o.jsxs)("p", {
                              className: "text-sm text-[#7A736E]",
                              children: [
                                t.title,
                                " · ",
                                l.week,
                                " 週 ",
                                l.day,
                                " 天",
                              ],
                            }),
                          ],
                        }),
                        t.efw
                          ? (0, o.jsxs)("span", {
                              className:
                                "rounded-full bg-[#E6F5EF] px-2 py-1 text-xs font-extrabold",
                              children: ["EFW ", t.efw, " g"],
                            })
                          : null,
                      ],
                    }),
                    t.photos.length
                      ? (0, o.jsx)("div", {
                          className: "mt-2 flex gap-2",
                          children: t.photos
                            .slice(0, 3)
                            .map((e, t) =>
                              (0, o.jsx)(
                                "img",
                                {
                                  src: e,
                                  alt: "超音波",
                                  className:
                                    "h-16 w-16 rounded-xl object-cover",
                                },
                                t,
                              ),
                            ),
                        })
                      : null,
                    t.advice
                      ? (0, o.jsxs)("p", {
                          className: "mt-2 line-clamp-2 text-sm text-[#7A736E]",
                          children: ["醫師建議：", t.advice],
                        })
                      : null,
                  ],
                },
                t.id,
              );
            }),
          e.records.length
            ? null
            : (0, o.jsx)("p", {
                className:
                  "rounded-[20px] bg-white p-6 text-center text-sm text-[#7A736E]",
                children:
                  "還沒有產檢紀錄。下一次看完診，把超音波和醫師說的話留在這裡。",
              }),
        ],
      });
    }
    function t9(e, t) {
      if ("mom" === t) return 52 + 0.35 * Math.max(0, e - 8);
      let a = [
          16, 110, 18, 200, 20, 320, 22, 460, 24, 630, 26, 820, 28, 1e3, 30,
          1300, 32, 1700, 34, 2100, 36, 2500, 38, 3e3, 40, 3400,
        ],
        l = Math.min(40, Math.max(16, e));
      for (let e = 0; e < a.length - 2; e += 2) {
        let t = a[e],
          s = a[e + 2];
        if (l >= t && l <= s) {
          let n = (l - t) / (s - t || 1);
          return a[e + 1] + (a[e + 3] - a[e + 1]) * n;
        }
      }
      return 110;
    }
    function ae({ points: e, mode: t, extra: a }) {
      let l = e.map((e) => e.week),
        s = Math.max(
          10,
          Math.min(
            ...(l.length ? l : ["efw" === t ? 16 : 8]),
            "efw" === t ? 16 : 8,
          ) - 1,
        ),
        n = Math.min(
          42,
          Math.max(
            ...(l.length ? l : ["efw" === t ? 28 : 20]),
            "efw" === t ? 28 : 20,
          ) + 1,
        ),
        r =
          1.15 *
          Math.max(
            10,
            ...e.map((e) => e.value),
            ...[s, (s + n) / 2, n].map((e) => t9(e, t)),
            ...a.map((e) => e.value),
          ),
        i = (e) => 28 + ((e - s) / (n - s || 1)) * 264,
        d = (e) => 152 - (e / r) * 124,
        c = Array.from({ length: 9 }, (e, t) => s + ((n - s) * t) / 8),
        m = c
          .map((e) => `${i(e)},${d(t9(e, t) * ("efw" === t ? 1.25 : 1.08))}`)
          .join(" "),
        x = [...c]
          .reverse()
          .map((e) => `${i(e)},${d(t9(e, t) * ("efw" === t ? 0.75 : 0.92))}`)
          .join(" "),
        u = e.map((e) => `${i(e.week)},${d(e.value)}`).join(" ");
      return (0, o.jsxs)("svg", {
        viewBox: "0 0 320 180",
        className: "w-full",
        children: [
          (0, o.jsx)("polygon", { points: `${m} ${x}`, fill: "#EEF1FC" }),
          (0, o.jsx)("polyline", {
            points: c.map((e) => `${i(e)},${d(t9(e, t))}`).join(" "),
            fill: "none",
            stroke: "#B7C4F0",
            strokeWidth: "2",
            strokeDasharray: "5 4",
          }),
          (0, o.jsx)("text", {
            x: 32,
            y: 16,
            fontSize: "10",
            fill: "#8AA0D8",
            children: "預測示意",
          }),
          e.length > 1
            ? (0, o.jsx)("polyline", {
                points: u,
                fill: "none",
                stroke: "#F4A48A",
                strokeWidth: "3",
                strokeLinejoin: "round",
                strokeLinecap: "round",
              })
            : null,
          e.map((e) =>
            (0, o.jsx)(
              "circle",
              { cx: i(e.week), cy: d(e.value), r: "4.5", fill: "#F4A48A" },
              `${e.week}-${e.value}`,
            ),
          ),
          a.map((e) =>
            (0, o.jsx)(
              "circle",
              { cx: i(e.week), cy: d(e.value), r: "4", fill: "#8FCBB5" },
              `b-${e.week}`,
            ),
          ),
          (0, o.jsxs)("text", {
            x: 28,
            y: 172,
            fontSize: "10",
            fill: "#A8A29E",
            children: [Math.round(s), "週"],
          }),
          (0, o.jsxs)("text", {
            x: 268,
            y: 172,
            fontSize: "10",
            fill: "#A8A29E",
            children: [Math.round(n), "週"],
          }),
        ],
      });
    }
    function at({
      state: e,
      recordId: t,
      planId: a,
      onClose: l,
      onSave: s,
      onDelete: n,
    }) {
      let r,
        c = e.records.find((e) => e.id === t),
        [x, u] = (0, i.useState)(
          c
            ? { ...c }
            : ((r = e.plans.find((e) => e.id === a)),
              {
                id: W(),
                planId: a,
                title: r?.title || "產檢",
                date: r?.date || m(),
                time: r?.time || "",
                place: e.records.at(-1)?.place || e.profile.hospitalName || "",
                bpd: "",
                hc: "",
                ac: "",
                fl: "",
                photos: [],
                advice: "",
                tags: [],
                bp: "",
                percentileNote: "",
                nextDate: "",
                nextTime: "",
              }),
        ),
        [h, p] = (0, i.useState)(""),
        f = x.date ? b(e.profile.dueDate, d(x.date)) : null,
        g = [...e.records]
          .filter((e) => e.id !== x.id && e.efw && e.date < x.date)
          .sort((e, t) => e.date.localeCompare(t.date))
          .at(-1),
        w = x.efw && g?.efw ? x.efw - g.efw : void 0;
      function k(e, t) {
        u((a) => ({ ...a, [e]: t }));
      }
      async function j(e) {
        if (e?.length)
          try {
            let t = [...x.photos];
            for (let a of Array.from(e)) t.push(await t6(a));
            k("photos", t), p("");
          } catch {
            p("這張照片讀不到。請改用 JPG 或截圖再試一次。");
          }
      }
      return (0, o.jsxs)("div", {
        className: "space-y-3 pt-2 pb-8",
        children: [
          (0, o.jsxs)("header", {
            className: "flex items-center justify-between",
            children: [
              (0, o.jsxs)("button", {
                type: "button",
                onClick: l,
                className: "text-sm font-bold text-[#7A736E]",
                children: [
                  (0, o.jsx)(tN, { className: "inline", size: 16 }),
                  "取消",
                ],
              }),
              (0, o.jsx)("h1", {
                className: "font-black",
                children: c ? "編輯產檢紀錄" : "新增產檢紀錄",
              }),
              (0, o.jsx)("button", {
                type: "button",
                className: "text-sm font-extrabold text-[#E8896C]",
                onClick: () => x.date && s(x),
                children: "儲存",
              }),
            ],
          }),
          (0, o.jsxs)("div", {
            className: "flex gap-2 text-xs font-extrabold",
            children: [
              (0, o.jsx)("span", {
                className: "rounded-full bg-[#FFF6D9] px-3 py-1",
                children: x.title,
              }),
              f
                ? (0, o.jsxs)("span", {
                    className:
                      "rounded-full bg-[#FFE8E0] px-3 py-1 text-[#E8896C]",
                    children: [f.week, " 週 ", f.day, " 天（自動算）"],
                  })
                : null,
            ],
          }),
          (0, o.jsx)(aa, {
            label: "日期",
            children: (0, o.jsx)("input", {
              type: "date",
              value: x.date,
              onChange: (e) => k("date", e.target.value),
              className: "w-full bg-transparent font-bold outline-none",
            }),
          }),
          (0, o.jsx)(aa, {
            label: "時間",
            children: (0, o.jsx)("input", {
              type: "time",
              value: x.time,
              onChange: (e) => k("time", e.target.value),
              className: "w-full bg-transparent font-bold outline-none",
            }),
          }),
          (0, o.jsx)(aa, {
            label: "院所／醫師",
            children: (0, o.jsx)("input", {
              value: x.place,
              onChange: (e) => k("place", e.target.value),
              placeholder: "例如 幸福婦產科 · 陳醫師",
              className: "w-full bg-transparent font-bold outline-none",
            }),
          }),
          (0, o.jsxs)("section", {
            className:
              "rounded-[22px] bg-white p-4 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
            children: [
              (0, o.jsxs)("div", {
                className: "flex items-center justify-between",
                children: [
                  (0, o.jsx)("h2", {
                    className: "font-black",
                    children: "寶寶預估體重（EFW）",
                  }),
                  null != w
                    ? (0, o.jsxs)("span", {
                        className: "text-xs font-bold text-[#8FCBB5]",
                        children: [w >= 0 ? "+" : "", w, " g 較上次"],
                      })
                    : null,
                ],
              }),
              (0, o.jsxs)("div", {
                className: "mt-2 flex items-end gap-2",
                children: [
                  (0, o.jsx)("input", {
                    inputMode: "decimal",
                    value: x.efw ?? "",
                    onChange: (e) =>
                      k(
                        "efw",
                        e.target.value ? Number(e.target.value) : void 0,
                      ),
                    placeholder: "450",
                    className:
                      "w-32 bg-transparent text-5xl font-black text-[#E8896C] outline-none",
                  }),
                  (0, o.jsx)("span", {
                    className: "pb-2 font-bold",
                    children: "公克",
                  }),
                ],
              }),
              e.profile.twins
                ? (0, o.jsxs)("label", {
                    className: "mt-2 block text-sm",
                    children: [
                      "雙胞胎 B（選填）",
                      (0, o.jsx)("input", {
                        inputMode: "decimal",
                        value: x.efwB ?? "",
                        onChange: (e) =>
                          k(
                            "efwB",
                            e.target.value ? Number(e.target.value) : void 0,
                          ),
                        className:
                          "mt-1 w-full rounded-xl bg-[#FFF8F5] px-3 py-2",
                      }),
                    ],
                  })
                : (0, o.jsx)("p", {
                    className: "text-xs text-[#A8A29E]",
                    children: "雙胞胎可在設定打開，會多一欄 B。",
                  }),
              (0, o.jsx)("div", {
                className: "mt-3 grid grid-cols-4 gap-2 text-center text-xs",
                children: ["bpd", "hc", "ac", "fl"].map((e) =>
                  (0, o.jsxs)(
                    "label",
                    {
                      className: "rounded-2xl bg-[#FFF8F5] py-2",
                      children: [
                        (0, o.jsx)("span", {
                          className: "block text-[#A8A29E]",
                          children:
                            "bpd" === e
                              ? "雙頂徑 BPD"
                              : "hc" === e
                                ? "頭圍 HC"
                                : "ac" === e
                                  ? "腹圍 AC"
                                  : "股骨長 FL",
                        }),
                        (0, o.jsx)("input", {
                          value: x[e],
                          onChange: (t) => k(e, t.target.value),
                          className:
                            "w-full bg-transparent text-center font-extrabold outline-none",
                        }),
                      ],
                    },
                    e,
                  ),
                ),
              }),
              (0, o.jsx)("p", {
                className: "mt-2 text-center text-[11px] text-[#A8A29E]",
                children: "單位：公分（選填）。這裡只幫忙記，不判讀。",
              }),
              (0, o.jsxs)("label", {
                className: "mt-2 block text-xs text-[#7A736E]",
                children: [
                  "醫師說的百分位（原樣記下）",
                  (0, o.jsx)("input", {
                    value: x.percentileNote,
                    onChange: (e) => k("percentileNote", e.target.value),
                    className: "mt-1 w-full rounded-xl bg-[#FFF8F5] px-3 py-2",
                  }),
                ],
              }),
            ],
          }),
          (0, o.jsxs)("section", {
            className:
              "rounded-[22px] bg-white p-4 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
            children: [
              (0, o.jsxs)("div", {
                className: "flex justify-between font-black",
                children: [
                  (0, o.jsx)("span", { children: "超音波圖" }),
                  (0, o.jsxs)("span", {
                    className: "text-sm text-[#A8A29E]",
                    children: [x.photos.length, " 張"],
                  }),
                ],
              }),
              (0, o.jsx)("div", {
                className: "mt-2 flex gap-2 overflow-x-auto",
                children: x.photos.map((e, t) =>
                  (0, o.jsxs)(
                    "div",
                    {
                      className: "relative",
                      children: [
                        (0, o.jsx)("img", {
                          src: e,
                          alt: `超音波 ${t + 1}`,
                          className: "h-24 w-24 rounded-2xl object-cover",
                        }),
                        (0, o.jsx)("button", {
                          type: "button",
                          "aria-label": "刪除這張",
                          onClick: () =>
                            k(
                              "photos",
                              x.photos.filter((e, a) => a !== t),
                            ),
                          className:
                            "absolute -top-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-white text-xs",
                          children: "×",
                        }),
                      ],
                    },
                    t,
                  ),
                ),
              }),
              (0, o.jsxs)("label", {
                className:
                  "mt-3 flex h-11 items-center justify-center gap-2 rounded-full bg-[#FFE8E0] text-sm font-extrabold text-[#E8896C]",
                children: [
                  (0, o.jsx)(tX, { size: 16 }),
                  " 拍照或從相簿",
                  (0, o.jsx)("input", {
                    type: "file",
                    accept: "image/*",
                    multiple: !0,
                    capture: "environment",
                    className: "hidden",
                    onChange: (e) => {
                      j(e.target.files), (e.target.value = "");
                    },
                  }),
                ],
              }),
              (0, o.jsx)("p", {
                className: "mt-2 text-center text-[11px] text-[#A8A29E]",
                children: "圖片存在這支手機，已自動壓縮",
              }),
              h
                ? (0, o.jsx)("p", {
                    className: "mt-1 text-center text-xs text-[#C45C5C]",
                    children: h,
                  })
                : null,
            ],
          }),
          (0, o.jsxs)("section", {
            className:
              "rounded-[22px] bg-white p-4 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
            children: [
              (0, o.jsx)("h2", {
                className: "font-black",
                children: "醫生的建議",
              }),
              (0, o.jsx)("textarea", {
                value: x.advice,
                onChange: (e) => k("advice", e.target.value),
                rows: 4,
                placeholder: "把醫師說的話照你記得的寫下來",
                className:
                  "mt-2 w-full resize-none bg-transparent text-sm outline-none",
              }),
              (0, o.jsx)("div", {
                className: "flex flex-wrap gap-2",
                children: A.map((e) => {
                  let t = x.tags.includes(e);
                  return (0, o.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () =>
                        k(
                          "tags",
                          t ? x.tags.filter((t) => t !== e) : [...x.tags, e],
                        ),
                      className: `rounded-full px-3 py-1 text-xs font-bold ${t ? "bg-[#FFE8E0] text-[#E8896C]" : "bg-[#FFF8F5] text-[#7A736E]"}`,
                      children: e,
                    },
                    e,
                  );
                }),
              }),
            ],
          }),
          (0, o.jsx)(aa, {
            label: "媽媽體重 kg",
            children: (0, o.jsx)("input", {
              inputMode: "decimal",
              value: x.momWeight ?? "",
              onChange: (e) =>
                k(
                  "momWeight",
                  e.target.value ? Number(e.target.value) : void 0,
                ),
              className: "w-full bg-transparent font-bold outline-none",
            }),
          }),
          (0, o.jsx)(aa, {
            label: "血壓",
            children: (0, o.jsx)("input", {
              value: x.bp,
              onChange: (e) => k("bp", e.target.value),
              placeholder: "108/68",
              className: "w-full bg-transparent font-bold outline-none",
            }),
          }),
          (0, o.jsx)(aa, {
            label: "下次回診",
            children: (0, o.jsx)("input", {
              type: "date",
              value: x.nextDate,
              onChange: (e) => k("nextDate", e.target.value),
              className: "w-full bg-transparent font-bold outline-none",
            }),
          }),
          (0, o.jsx)(tg, {
            onClick: () => s(x),
            children: "儲存這次產檢　+30 愛心",
          }),
          c
            ? (0, o.jsxs)("button", {
                type: "button",
                onClick: () => n(x.id),
                className:
                  "flex w-full items-center justify-center gap-1 text-sm font-bold text-[#C45C5C]",
                children: [(0, o.jsx)(t1, { size: 14 }), " 刪除這筆紀錄"],
              })
            : null,
          (0, o.jsx)("p", {
            className: "text-center text-xs text-[#A8A29E]",
            children: "本紀錄供自己整理，診斷與醫療決定以醫師為準",
          }),
        ],
      });
    }
    function aa({ label: e, children: t }) {
      return (0, o.jsxs)("label", {
        className:
          "block rounded-[18px] bg-white px-4 py-3 shadow-[0_8px_24px_rgba(63,58,55,0.05)]",
        children: [
          (0, o.jsx)("span", {
            className: "text-xs font-bold text-[#A8A29E]",
            children: e,
          }),
          t,
        ],
      });
    }
    let al = {
      name: "minus",
      size: 24,
      node: [["path", { d: "M5 12h14", key: "1ays0h" }]],
    };
    al.node;
    let as = X(al),
      an = ["孕吐", "腰痠", "水腫", "燒心", "失眠", "頭痛", "沒胃口", "宮縮"],
      ar = [
        { v: 1, face: "😟", label: "不太好" },
        { v: 2, face: "😕", label: "" },
        { v: 3, face: "😐", label: "還不錯" },
        { v: 4, face: "🙂", label: "" },
        { v: 5, face: "😄", label: "很開心" },
      ];
    function ao({ state: e, ga: t, today: a, onSave: l, onWarn: s }) {
      let n = e.logs.find((e) => e.date === a),
        [r, m] = (0, i.useState)(n || { date: a, note: "", sleep: 7 }),
        u = [...e.logs]
          .filter((e) => e.date < a && e.weight)
          .sort((e, t) => e.date.localeCompare(t.date))
          .at(-1),
        h = Array.from({ length: 7 }, (e, t) => c(x(d(a), t - 6))),
        p = h.map((t) => e.logs.find((e) => e.date === t)?.mood || 0),
        b = p.filter(Boolean),
        f = b.length
          ? (b.reduce((e, t) => e + t, 0) / b.length).toFixed(1)
          : "—";
      return (0, o.jsxs)("div", {
        className: "space-y-3 pt-2",
        children: [
          (0, o.jsxs)("header", {
            children: [
              (0, o.jsx)("h1", {
                className: "text-[26px] font-black",
                children: "今天她還好嗎？",
              }),
              (0, o.jsxs)("p", {
                className: "text-sm text-[#7A736E]",
                children: [
                  a.replaceAll("-", "/"),
                  " · ",
                  t.week,
                  " 週 ",
                  t.day,
                  " 天",
                ],
              }),
            ],
          }),
          (0, o.jsxs)("section", {
            className: "rounded-[18px] bg-[#FDECEC] px-4 py-3 text-sm",
            children: [
              (0, o.jsxs)("button", {
                type: "button",
                onClick: s,
                className: "w-full text-left",
                children: [
                  (0, o.jsx)("b", {
                    className: "text-[#C45C5C]",
                    children: "出血、破水、胎動明顯減少、劇烈頭痛",
                  }),
                  (0, o.jsx)("span", {
                    className: "mt-1 block text-[#7A736E]",
                    children: "請立即聯絡醫院　看完整警訊清單",
                  }),
                ],
              }),
              (0, o.jsxs)("div", {
                className: "mt-3 grid grid-cols-2 gap-2",
                children: [
                  e.profile.hospitalPhone
                    ? (0, o.jsx)("a", {
                        href: `tel:${e.profile.hospitalPhone}`,
                        className:
                          "flex h-11 items-center justify-center rounded-full bg-white text-xs font-extrabold text-[#C45C5C]",
                        children: "撥打婦產科",
                      })
                    : (0, o.jsx)("span", {
                        className:
                          "flex h-11 items-center justify-center rounded-full bg-white text-xs font-bold text-[#A8A29E]",
                        children: "尚未存電話",
                      }),
                  (0, o.jsx)("a", {
                    href: "tel:119",
                    className:
                      "flex h-11 items-center justify-center rounded-full bg-[#E07A7A] text-xs font-extrabold text-white",
                    children: "撥 119",
                  }),
                ],
              }),
            ],
          }),
          (0, o.jsxs)("section", {
            className:
              "rounded-[20px] bg-white p-4 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
            children: [
              (0, o.jsx)("h2", {
                className: "mb-2 font-black",
                children: "今天有這些感覺嗎",
              }),
              (0, o.jsx)("div", {
                className: "flex flex-wrap gap-2",
                children: an.map((e) => {
                  let t = r.symptoms?.includes(e);
                  return (0, o.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () =>
                        m({
                          ...r,
                          symptoms: t
                            ? (r.symptoms || []).filter((t) => t !== e)
                            : [...(r.symptoms || []), e],
                        }),
                      className: `rounded-full px-3 py-1.5 text-sm font-bold ${t ? "bg-[#FFE8E0] text-[#E8896C]" : "bg-[#FFF8F5] text-[#7A736E]"}`,
                      children: e,
                    },
                    e,
                  );
                }),
              }),
            ],
          }),
          (0, o.jsxs)("section", {
            className:
              "rounded-[20px] bg-white p-4 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
            children: [
              (0, o.jsx)("h2", {
                className: "mb-3 font-black",
                children: "心情",
              }),
              (0, o.jsx)("div", {
                className: "grid grid-cols-5 gap-1 text-center",
                children: ar.map((e) =>
                  (0, o.jsxs)(
                    "button",
                    {
                      type: "button",
                      onClick: () => m({ ...r, mood: e.v }),
                      className: "text-xs font-bold",
                      children: [
                        (0, o.jsx)("span", {
                          className: `mx-auto grid h-12 w-12 place-items-center rounded-full text-2xl ${r.mood === e.v ? "bg-[#FFE8E0] ring-2 ring-[#F4A48A]" : "bg-[#FFF8F5]"}`,
                          children: e.face,
                        }),
                        (0, o.jsx)("span", {
                          className: "mt-1 block text-[#A8A29E]",
                          children: e.label,
                        }),
                      ],
                    },
                    e.v,
                  ),
                ),
              }),
            ],
          }),
          (0, o.jsxs)("section", {
            className:
              "space-y-3 rounded-[20px] bg-white p-4 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
            children: [
              (0, o.jsx)(ai, {
                label: "孕吐",
                children: (0, o.jsx)("div", {
                  className: "flex gap-1",
                  children: [0, 1, 2, 3].map((e) =>
                    (0, o.jsx)(
                      ad,
                      {
                        on: r.nausea === e,
                        onClick: () => m({ ...r, nausea: e }),
                        children: 0 === e ? "無" : e,
                      },
                      e,
                    ),
                  ),
                }),
              }),
              (0, o.jsx)(ai, {
                label: "水腫",
                children: (0, o.jsx)("div", {
                  className: "flex gap-1",
                  children: ["無", "輕微", "明顯"].map((e, t) =>
                    (0, o.jsx)(
                      ad,
                      {
                        on: r.swelling === t,
                        onClick: () => m({ ...r, swelling: t }),
                        children: e,
                      },
                      e,
                    ),
                  ),
                }),
              }),
              (0, o.jsx)(ai, {
                label: "睡眠",
                children: (0, o.jsxs)("div", {
                  className: "flex items-center gap-3 font-extrabold",
                  children: [
                    (0, o.jsx)("button", {
                      type: "button",
                      "aria-label": "少半小時",
                      onClick: () =>
                        m({ ...r, sleep: Math.max(0, (r.sleep || 0) - 0.5) }),
                      className:
                        "grid h-8 w-8 place-items-center rounded-full bg-[#FFF8F5]",
                      children: (0, o.jsx)(as, { size: 14 }),
                    }),
                    (r.sleep ?? 0).toFixed(1),
                    " 小時",
                    (0, o.jsx)("button", {
                      type: "button",
                      "aria-label": "多半小時",
                      onClick: () =>
                        m({ ...r, sleep: Math.min(16, (r.sleep || 0) + 0.5) }),
                      className:
                        "grid h-8 w-8 place-items-center rounded-full bg-[#FFF8F5]",
                      children: (0, o.jsx)(tX, { size: 14 }),
                    }),
                  ],
                }),
              }),
              (0, o.jsx)(ai, {
                label: "體重",
                children: (0, o.jsxs)("div", {
                  className: "text-right",
                  children: [
                    (0, o.jsx)("input", {
                      inputMode: "decimal",
                      value: r.weight ?? "",
                      onChange: (e) =>
                        m({
                          ...r,
                          weight: e.target.value
                            ? Number(e.target.value)
                            : void 0,
                        }),
                      placeholder: "kg",
                      className:
                        "w-24 bg-transparent text-right text-lg font-black outline-none",
                    }),
                    r.weight && u?.weight
                      ? (0, o.jsxs)("p", {
                          className: "text-xs text-[#8FCBB5]",
                          children: [
                            r.weight - u.weight >= 0 ? "+" : "",
                            (r.weight - u.weight).toFixed(1),
                            " 較上次",
                          ],
                        })
                      : null,
                  ],
                }),
              }),
              (0, o.jsx)(ai, {
                label: "胎動",
                children:
                  t.week >= 28
                    ? (0, o.jsxs)("div", {
                        className: "flex items-center gap-2 font-extrabold",
                        children: [
                          (0, o.jsx)("button", {
                            type: "button",
                            onClick: () =>
                              m({
                                ...r,
                                moves: Math.max(0, (r.moves || 0) - 1),
                              }),
                            className:
                              "grid h-8 w-8 place-items-center rounded-full bg-[#FFF8F5]",
                            children: "−",
                          }),
                          r.moves || 0,
                          (0, o.jsx)("button", {
                            type: "button",
                            onClick: () =>
                              m({ ...r, moves: (r.moves || 0) + 1 }),
                            className:
                              "grid h-8 w-8 place-items-center rounded-full bg-[#FFE8E0] text-[#E8896C]",
                            children: "+",
                          }),
                        ],
                      })
                    : (0, o.jsx)("span", {
                        className: "text-xs text-[#A8A29E]",
                        children: "28 週起比較常被建議留意。現在也可以記。",
                      }),
              }),
            ],
          }),
          (0, o.jsxs)("label", {
            className:
              "block rounded-[20px] bg-white p-4 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
            children: [
              (0, o.jsx)("span", {
                className: "text-sm font-black",
                children: "備註",
              }),
              (0, o.jsx)("textarea", {
                value: r.note,
                onChange: (e) => m({ ...r, note: e.target.value }),
                rows: 3,
                placeholder: "想記的話…",
                className:
                  "mt-2 w-full resize-none bg-transparent text-sm outline-none",
              }),
            ],
          }),
          (0, o.jsxs)("section", {
            className:
              "rounded-[20px] bg-white p-4 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
            children: [
              (0, o.jsxs)("div", {
                className: "mb-3 flex justify-between text-sm font-extrabold",
                children: [
                  (0, o.jsx)("span", { children: "心情 · 近 7 天" }),
                  (0, o.jsxs)("span", {
                    className: "text-[#A8A29E]",
                    children: ["平均 ", f],
                  }),
                ],
              }),
              (0, o.jsx)("svg", {
                viewBox: "0 0 140 36",
                className: "mb-2 h-9 w-full",
                children: (0, o.jsx)("polyline", {
                  fill: "none",
                  stroke: "#F4A48A",
                  strokeWidth: "2",
                  points: p
                    .map((e, t) => `${22 * t + 6},${32 - 5 * (e || 0)}`)
                    .join(" "),
                }),
              }),
              (0, o.jsx)("div", {
                className: "flex h-24 items-end gap-2",
                children: p.map((e, t) =>
                  (0, o.jsxs)(
                    "div",
                    {
                      className: "flex flex-1 flex-col items-center gap-1",
                      children: [
                        (0, o.jsx)("div", {
                          className: "w-full rounded-full bg-[#FFE8E0]",
                          style: {
                            height: `${e ? 16 * e : 6}px`,
                            opacity: e ? 1 : 0.4,
                          },
                        }),
                        (0, o.jsx)("span", {
                          className: "text-[10px] text-[#A8A29E]",
                          children:
                            6 === t ? "今天" : h[t].slice(5).replace("-", "/"),
                        }),
                      ],
                    },
                    h[t],
                  ),
                ),
              }),
            ],
          }),
          (0, o.jsx)(tg, {
            onClick: () => I(r) && l({ ...r, updatedAt: Date.now() }),
            children: "存檔　+10 愛心",
          }),
          (0, o.jsx)("p", {
            className: "text-center text-xs text-[#A8A29E]",
            children: "這些數字是你們自己的紀錄，不是評估她好不好。",
          }),
        ],
      });
    }
    function ai({ label: e, children: t }) {
      return (0, o.jsxs)("div", {
        className:
          "flex items-center justify-between gap-3 border-b border-[#F7F1EC] py-2 last:border-0",
        children: [
          (0, o.jsx)("span", { className: "font-bold", children: e }),
          t,
        ],
      });
    }
    function ad({ on: e, children: t, onClick: a }) {
      return (0, o.jsx)("button", {
        type: "button",
        onClick: a,
        className: `rounded-full px-3 py-1 text-sm font-extrabold ${e ? "bg-[#F4A48A] text-white" : "bg-[#FFF8F5] text-[#7A736E]"}`,
        children: t,
      });
    }
    function ac({ phone: e, onBack: t }) {
      return (0, o.jsxs)("div", {
        className: "space-y-3 pt-2",
        children: [
          (0, o.jsx)("button", {
            type: "button",
            onClick: t,
            className: "text-sm font-bold text-[#7A736E]",
            children: "返回",
          }),
          (0, o.jsx)("h1", {
            className: "text-[26px] font-black",
            children: "這些情況不要等",
          }),
          (0, o.jsx)("p", {
            className: "text-sm leading-6 text-[#7A736E]",
            children:
              "這個 App 不能判斷緊不緊急。出現下面任何一項，請聯絡醫師或直接去醫院。",
          }),
          E.map((e) =>
            (0, o.jsxs)(
              "section",
              {
                className: "rounded-[18px] bg-[#FDECEC] p-4",
                children: [
                  (0, o.jsx)("h2", {
                    className: "font-black text-[#C45C5C]",
                    children: e.title,
                  }),
                  (0, o.jsx)("p", {
                    className: "mt-1 text-sm",
                    children: e.detail,
                  }),
                ],
              },
              e.title,
            ),
          ),
          e
            ? (0, o.jsxs)("a", {
                href: `tel:${e}`,
                className:
                  "flex h-12 items-center justify-center rounded-full bg-[#E07A7A] font-extrabold text-white",
                children: ["撥打 ", e],
              })
            : (0, o.jsx)("p", {
                className: "text-center text-sm text-[#7A736E]",
                children: "到「更多 → 設定」存待產醫院電話，這裡就能一鍵撥。",
              }),
        ],
      });
    }
    let am = {
      name: "phone",
      size: 24,
      node: [
        [
          "path",
          {
            d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
            key: "9njp5v",
          },
        ],
      ],
    };
    am.node;
    let ax = X(am);
    function au({ onOpen: e }) {
      return (0, o.jsxs)("div", {
        className: "pt-2",
        children: [
          (0, o.jsx)("h1", {
            className: "text-[26px] font-black",
            children: "任務",
          }),
          (0, o.jsx)("div", {
            className: "mt-3 grid grid-cols-2 gap-3",
            children: [
              ["together", "一起照顧", "分享給另一半，不用註冊"],
              ["postpartum", "產後紀錄", "餵奶、尿布、睡眠，點一下就記"],
              ["quote", "每日一句", "今天想對她說的話"],
              ["week", "本週重點", "寶寶、媽媽、爸爸三件事"],
              ["bag", "待產包", "媽媽、寶寶、爸爸、證件"],
              ["todos", "待辦清單", "月子、汽座、假單、登記"],
              ["timer", "陣痛計時器", "幫你看 5-1-1"],
              ["schedule", "產檢時程", "14 次與行事曆"],
              ["journal", "紀念日記", "心跳、胎動、照片"],
              ["remind", "提醒", "產檢與今天還沒做的事"],
              ["settings", "備份與設定", "匯出、改預產期"],
            ].map(([t, a, l]) =>
              (0, o.jsxs)(
                "button",
                {
                  type: "button",
                  onClick: () => e(t),
                  className:
                    "rounded-[20px] bg-white p-4 text-left shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
                  children: [
                    (0, o.jsx)("p", { className: "font-black", children: a }),
                    (0, o.jsx)("p", {
                      className: "mt-1 text-xs leading-5 text-[#7A736E]",
                      children: l,
                    }),
                  ],
                },
                t,
              ),
            ),
          }),
        ],
      });
    }
    function ah({ state: e, ga: t, onToggle: a, onAdd: l, onDelivery: s }) {
      let [n, r] = (0, i.useState)("mom"),
        [d, c] = (0, i.useState)(""),
        m = "cesarean" === e.delivery ? "cesarean" : "vaginal",
        x = e.bag.filter(
          (e) => !e.scope || "shared" === e.scope || e.scope === m,
        ),
        u = x.filter((e) => "pretty" !== e.group),
        h = x.filter((e) => "pretty" === e.group),
        p = u.filter((e) => "docs" === e.group),
        b = u.filter((e) => e.scope === m),
        f = u.filter((e) => e.group === n && e.scope !== m),
        g = u.filter((e) => e.checked).length,
        w = u.length ? Math.round((g / u.length) * 100) : 0,
        k = 252 - Math.max(0, t.totalDays),
        j = M(t.week);
      return (0, o.jsxs)("div", {
        className: "space-y-3 pt-2",
        children: [
          (0, o.jsxs)("header", {
            className: "flex items-start justify-between",
            children: [
              (0, o.jsxs)("div", {
                children: [
                  (0, o.jsx)("h1", {
                    className: "text-[26px] font-black",
                    children: "待產包",
                  }),
                  (0, o.jsxs)("p", {
                    className: "text-sm text-[#7A736E]",
                    children: [t.week, " 週 ", t.day, " 天"],
                  }),
                ],
              }),
              t.week >= 32
                ? (0, o.jsxs)("span", {
                    className:
                      "rounded-full bg-[#FFF6D9] px-3 py-1 text-xs font-extrabold",
                    children: [
                      "36 週前備齊 · ",
                      k > 0 ? `還有 ${k} 天` : "該再檢查一次",
                    ],
                  })
                : null,
            ],
          }),
          (0, o.jsxs)("div", {
            className: "grid grid-cols-2 gap-1 rounded-full bg-[#F6EFEA] p-1",
            children: [
              (0, o.jsx)("button", {
                type: "button",
                onClick: () => s("vaginal"),
                className: `h-10 rounded-full text-sm font-extrabold ${"vaginal" === m ? "bg-white text-[#E8896C]" : "text-[#7A736E]"}`,
                children: "自然產",
              }),
              (0, o.jsx)("button", {
                type: "button",
                onClick: () => s("cesarean"),
                className: `h-10 rounded-full text-sm font-extrabold ${"cesarean" === m ? "bg-white text-[#E8896C]" : "text-[#7A736E]"}`,
                children: "剖腹產",
              }),
            ],
          }),
          (0, o.jsxs)("section", {
            className:
              "flex items-center gap-3 rounded-[20px] bg-[#FFF6D9] p-4",
            children: [
              (0, o.jsx)("img", {
                src: ei(`baby/form${z(j.id)}.png`),
                alt: "",
                className: "h-14 w-14 object-contain",
              }),
              (0, o.jsxs)("div", {
                className: "flex-1",
                children: [
                  (0, o.jsx)("p", {
                    className: "text-sm font-extrabold",
                    children: "爸爸打包好，我就準備好囉！",
                  }),
                  (0, o.jsxs)("p", {
                    className: "text-xs text-[#7A736E]",
                    children: [
                      "打包進度　",
                      g,
                      " / ",
                      u.length,
                      " 項（",
                      w,
                      "%）",
                    ],
                  }),
                  (0, o.jsx)("div", {
                    className: "mt-1 h-2 rounded-full bg-white",
                    children: (0, o.jsx)("div", {
                      className: "h-full rounded-full bg-[#8FCBB5]",
                      style: { width: `${w}%` },
                    }),
                  }),
                ],
              }),
            ],
          }),
          (0, o.jsxs)("section", {
            className: "rounded-[20px] bg-[#FFF6D9] p-4",
            children: [
              (0, o.jsx)("h2", {
                className: "mb-1 text-sm font-black",
                children: "vaginal" === m ? "自然產才需要" : "剖腹產才需要",
              }),
              (0, o.jsx)("p", {
                className: "mb-2 text-xs leading-5 text-[#7A736E]",
                children:
                  "兩邊都要的東西在下面。這裡是這個方式才會多準備的，隨時可以切換。",
              }),
              b.map((e) =>
                (0, o.jsx)(
                  ap,
                  {
                    on: e.checked,
                    label: e.label,
                    note: e.note,
                    qty: e.qty,
                    must: e.must,
                    onClick: () => a(e.id),
                  },
                  e.id,
                ),
              ),
            ],
          }),
          (0, o.jsxs)("section", {
            className:
              "rounded-[20px] bg-white p-4 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
            children: [
              (0, o.jsxs)("div", {
                className: "mb-1 flex items-center justify-between",
                children: [
                  (0, o.jsx)("h2", {
                    className: "text-sm font-black",
                    children: "愛漂亮媽媽",
                  }),
                  (0, o.jsx)("span", {
                    className:
                      "rounded-full bg-[#FFF6D9] px-2 py-0.5 text-[10px] font-extrabold text-[#A07A2A]",
                    children: "可有可無",
                  }),
                ],
              }),
              h.map((e) =>
                (0, o.jsx)(
                  ap,
                  {
                    on: e.checked,
                    label: e.label,
                    note: e.note,
                    qty: e.qty,
                    onClick: () => a(e.id),
                  },
                  e.id,
                ),
              ),
            ],
          }),
          (0, o.jsxs)("section", {
            className: "rounded-[20px] bg-[#FDECEC] p-4",
            children: [
              (0, o.jsxs)("div", {
                className:
                  "mb-1 flex justify-between text-sm font-black text-[#C45C5C]",
                children: [
                  (0, o.jsx)("span", { children: "證件文件（寫明是誰的）" }),
                  (0, o.jsxs)("span", {
                    children: [
                      p.filter((e) => e.checked).length,
                      "/",
                      p.length,
                    ],
                  }),
                ],
              }),
              p.map((e) =>
                (0, o.jsx)(
                  ap,
                  {
                    on: e.checked,
                    label: e.label,
                    note: e.note,
                    qty: e.qty,
                    must: e.must,
                    onClick: () => a(e.id),
                  },
                  e.id,
                ),
              ),
            ],
          }),
          (0, o.jsx)("div", {
            className: "flex gap-2 overflow-x-auto",
            children: N.filter((e) => "pretty" !== e.id).map((e) => {
              let t = u.filter((t) => t.group === e.id && t.scope !== m),
                a = t.filter((e) => e.checked).length;
              return (0, o.jsxs)(
                "button",
                {
                  type: "button",
                  onClick: () => r(e.id),
                  className: `shrink-0 rounded-full px-3 py-1.5 text-sm font-extrabold ${n === e.id ? "bg-[#3F3A37] text-white" : "bg-white"}`,
                  children: [e.label, " ", a, "/", t.length],
                },
                e.id,
              );
            }),
          }),
          (0, o.jsx)("section", {
            className:
              "rounded-[20px] bg-white p-2 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
            children: f.map((e) =>
              (0, o.jsx)(
                ap,
                {
                  on: e.checked,
                  label: e.label,
                  note: e.note,
                  qty: e.qty,
                  must: e.must,
                  onClick: () => a(e.id),
                },
                e.id,
              ),
            ),
          }),
          (0, o.jsxs)("p", {
            className: "text-center text-sm font-extrabold text-[#7A736E]",
            children: [g, "/", u.length, " 項"],
          }),
          (0, o.jsx)("button", {
            type: "button",
            onClick: () => c("" === d ? " " : ""),
            className:
              "fixed bottom-[88px] right-[max(16px,calc(50vw-198px))] z-20 grid h-14 w-14 place-items-center rounded-full bg-[#F4A48A] text-2xl font-black text-white shadow-lg",
            "aria-label": "自己加一項",
            children: "+",
          }),
          "" !== d
            ? (0, o.jsxs)("form", {
                className: "flex gap-2",
                onSubmit: (e) => {
                  e.preventDefault(), d.trim() && (l(d.trim(), n), c(""));
                },
                children: [
                  (0, o.jsx)("input", {
                    value: "" === d.trim() ? "" : d,
                    onChange: (e) => c(e.target.value || " "),
                    placeholder: "自己加一項",
                    className:
                      "h-12 flex-1 rounded-full bg-white px-4 outline-none",
                    autoFocus: !0,
                  }),
                  (0, o.jsx)("button", {
                    className:
                      "h-12 rounded-full bg-[#FFE8E0] px-4 font-extrabold text-[#E8896C]",
                    type: "submit",
                    children: "加",
                  }),
                ],
              })
            : null,
          (0, o.jsx)("p", {
            className: "text-center text-xs text-[#A8A29E]",
            children: "清單為一般建議，請依醫院的待產包說明增減。",
          }),
        ],
      });
    }
    function ap({ on: e, label: t, note: a, qty: l, must: s, onClick: n }) {
      return (0, o.jsxs)("button", {
        type: "button",
        onClick: n,
        className: "flex w-full items-start gap-3 px-2 py-2.5 text-left",
        children: [
          (0, o.jsx)("span", {
            className: `mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] text-white ${e ? "bg-[#8FCBB5]" : "border border-[#E7D9D0]"}`,
            children: e ? "✓" : "",
          }),
          (0, o.jsxs)("span", {
            className: "min-w-0",
            children: [
              (0, o.jsxs)("span", {
                className: `block text-sm font-bold ${e ? "text-[#7A736E] line-through" : ""}`,
                children: [
                  t,
                  s
                    ? (0, o.jsx)("span", {
                        className:
                          "ml-1 rounded-full bg-[#F4A48A] px-1.5 py-0.5 text-[10px] font-extrabold text-white",
                        children: "必買",
                      })
                    : null,
                  l
                    ? (0, o.jsx)("span", {
                        className:
                          "ml-1 rounded-full bg-[#FFE8E0] px-1.5 py-0.5 text-[10px] font-extrabold text-[#C45B3E]",
                        children: l,
                      })
                    : null,
                ],
              }),
              a
                ? (0, o.jsx)("span", {
                    className: "mt-0.5 block text-xs leading-5 text-[#7A736E]",
                    children: a,
                  })
                : null,
            ],
          }),
        ],
      });
    }
    function ab({ state: e, ga: t, onToggle: a, onAdd: l }) {
      let [s, n] = (0, i.useState)(""),
        r = e.todos.filter((e) => !e.checked),
        d = e.todos.filter((e) => e.checked);
      return (0, o.jsxs)("div", {
        className: "space-y-3 pt-2",
        children: [
          (0, o.jsx)("h1", {
            className: "text-[26px] font-black",
            children: "待辦清單",
          }),
          (0, o.jsxs)("p", {
            className: "text-sm text-[#7A736E]",
            children: [
              "現在是第 ",
              t.week,
              " 週。到期週只是提醒，不是最後期限。",
            ],
          }),
          (0, o.jsxs)(tf, {
            children: [
              r.map((e) =>
                (0, o.jsx)(
                  af,
                  { item: e, week: t.week, onToggle: () => a(e.id) },
                  e.id,
                ),
              ),
              r.length
                ? null
                : (0, o.jsx)("p", {
                    className: "p-3 text-sm text-[#7A736E]",
                    children: "目前沒有未完成的待辦。",
                  }),
            ],
          }),
          d.length
            ? (0, o.jsxs)(tf, {
                children: [
                  (0, o.jsx)("p", {
                    className: "px-2 pt-2 text-sm font-black",
                    children: "已完成",
                  }),
                  d.map((e) =>
                    (0, o.jsx)(
                      af,
                      { item: e, week: t.week, onToggle: () => a(e.id) },
                      e.id,
                    ),
                  ),
                ],
              })
            : null,
          (0, o.jsxs)("form", {
            className: "flex gap-2",
            onSubmit: (e) => {
              e.preventDefault(), s.trim() && (l(s.trim()), n(""));
            },
            children: [
              (0, o.jsx)("input", {
                value: s,
                onChange: (e) => n(e.target.value),
                placeholder: "加一件自己的待辦",
                className:
                  "h-12 flex-1 rounded-full bg-white px-4 outline-none",
              }),
              (0, o.jsx)("button", {
                className:
                  "rounded-full bg-[#F4A48A] px-4 font-extrabold text-white",
                type: "submit",
                children: "加",
              }),
            ],
          }),
        ],
      });
    }
    function af({ item: e, week: t, onToggle: a }) {
      let l = !e.checked && t > e.dueWeek;
      return (0, o.jsxs)("button", {
        type: "button",
        onClick: a,
        className:
          "flex w-full items-start gap-3 border-t border-[#F7F1EC] px-2 py-3 text-left first:border-0",
        children: [
          (0, o.jsx)("span", {
            className: `mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] text-white ${e.checked ? "bg-[#8FCBB5]" : "border border-[#E7D9D0]"}`,
            children: e.checked ? "✓" : "",
          }),
          (0, o.jsxs)("span", {
            children: [
              (0, o.jsx)("span", {
                className: `block text-sm font-extrabold ${e.checked ? "text-[#7A736E] line-through" : ""}`,
                children: e.title,
              }),
              (0, o.jsx)("span", {
                className: "block text-xs leading-5 text-[#7A736E]",
                children: e.detail,
              }),
              (0, o.jsxs)("span", {
                className: `text-[11px] font-bold ${l ? "text-[#C45C5C]" : "text-[#A8A29E]"}`,
                children: [
                  "建議第 ",
                  e.dueWeek,
                  " 週前",
                  l ? " · 已經過了這週" : "",
                ],
              }),
            ],
          }),
        ],
      });
    }
    function ag(e) {
      let t = Math.max(0, Math.floor(e)),
        a = Math.floor(t / 60);
      return `${String(a).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
    }
    function aw({
      state: e,
      ga: t,
      onStart: a,
      onEnd: l,
      onDelete: s,
      onWarn: n,
    }) {
      let [r, d] = (0, i.useState)(() => Date.now()),
        [c, m] = (0, i.useState)(!1),
        [x, u] = (0, i.useState)(2),
        [h, p] = (0, i.useState)(!1),
        b = e.contractions.find((e) => null == e.end);
      (0, i.useEffect)(() => {
        let e = window.setInterval(() => d(Date.now()), 250);
        return () => window.clearInterval(e);
      }, []),
        (0, i.useEffect)(() => {
          let e = null;
          if (b && "wakeLock" in navigator)
            return (
              navigator.wakeLock
                .request("screen")
                .then((t) => {
                  e = t;
                })
                .catch(() => {}),
              () => {
                e?.release();
              }
            );
        }, [b]);
      let f = (0, i.useMemo)(
          () =>
            (function (e) {
              let t = e.filter((e) => e.end).sort((e, t) => e.start - t.start),
                a = t.map((e, a) => ({
                  ...e,
                  interval: 0 === a ? null : (e.start - t[a - 1].start) / 1e3,
                })),
                l = Math.max(0, a.length - 1);
              for (let e = a.length - 1; e > 0; e -= 1) {
                if ((a[e].interval ?? 9999) > 360) {
                  l = e;
                  break;
                }
                l = e - 1;
              }
              let s = a.slice(l),
                n = s.map((e) => ((e.end || e.start) - e.start) / 1e3),
                r = s.map((e) => e.interval).filter((e) => null != e),
                o = (e) =>
                  e.length ? e.reduce((e, t) => e + t, 0) / e.length : 0,
                i =
                  s.length > 1 ? (s[s.length - 1].start - s[0].start) / 1e3 : 0,
                d = o(r),
                c = o(n),
                m = r.length >= 6 && d > 0 && d <= 305 && c >= 55 && i >= 3600;
              return {
                avgInt: d,
                avgDur: c,
                span: i,
                reached: m,
                recent: [...e]
                  .sort((e, t) => t.start - e.start)
                  .slice(0, 6)
                  .map((e) => {
                    let a = t.findIndex((t) => t.id === e.id);
                    return {
                      ...e,
                      interval: a > 0 ? (e.start - t[a - 1].start) / 1e3 : null,
                    };
                  }),
              };
            })(e.contractions),
          [e.contractions],
        ),
        g = M(Math.min(40, t.week)),
        w = e.profile.hospitalPhone,
        k = Math.min(100, (f.span / 3600) * 100);
      return (0, o.jsxs)("div", {
        className: c
          ? "fixed inset-0 z-40 space-y-3 overflow-y-auto bg-[#241C1A] px-4 pt-6 pb-10 text-[#FFF6F2]"
          : "space-y-3 pt-2",
        children: [
          (0, o.jsxs)("header", {
            className: "flex items-start justify-between",
            children: [
              (0, o.jsxs)("div", {
                children: [
                  (0, o.jsx)("h1", {
                    className: "text-[26px] font-black",
                    children: "陣痛計時器",
                  }),
                  (0, o.jsxs)("p", {
                    className: `text-sm ${c ? "text-[#E7D9D0]" : "text-[#7A736E]"}`,
                    children: [t.week, " 週 ", t.day, " 天"],
                  }),
                ],
              }),
              (0, o.jsx)("button", {
                type: "button",
                onClick: () => m((e) => !e),
                className: `rounded-full px-3 py-1 text-xs font-extrabold ${c ? "bg-[#F5D98B] text-[#3F3A37]" : "bg-[#EEF1FC] text-[#5C6AA8]"}`,
                children: c ? "夜間模式" : "日間",
              }),
            ],
          }),
          (0, o.jsxs)("button", {
            type: "button",
            onClick: () => (b ? l(b.id, x) : a()),
            className: `relative mx-auto grid h-64 w-64 place-items-center rounded-full shadow-[0_8px_24px_rgba(63,58,55,0.06)] ${c ? "bg-[#3A302C]" : "bg-white"}`,
            children: [
              (0, o.jsx)("span", {
                className:
                  "absolute inset-3 rounded-full border-[10px] border-[#FFE8E0]",
                style: {
                  borderTopColor: b ? "#F4A48A" : "#FFE8E0",
                  transform: `rotate(${((r / 1e3) % 60) * 6}deg)`,
                },
              }),
              (0, o.jsxs)("span", {
                className: "text-center",
                children: [
                  (0, o.jsx)("span", {
                    className: "block text-xs font-bold text-[#E8896C]",
                    children: b ? "宮縮中" : "休息中",
                  }),
                  (0, o.jsx)("span", {
                    className: "block text-5xl font-black",
                    children: b ? ag((r - b.start) / 1e3) : "00:00",
                  }),
                  (0, o.jsx)("span", {
                    className: "text-xs text-[#A8A29E]",
                    children: b ? "按一下結束這次" : "按一下開始",
                  }),
                ],
              }),
              (0, o.jsx)("img", {
                src: ei(`baby/form${z(g.id)}.png`),
                alt: "",
                className:
                  "absolute right-2 bottom-6 h-12 w-12 rounded-full object-cover",
              }),
            ],
          }),
          (0, o.jsxs)("div", {
            className:
              "flex items-center justify-center gap-3 text-sm font-bold",
            children: [
              (0, o.jsx)("span", { children: "強度" }),
              [1, 2, 3].map((e) =>
                (0, o.jsx)(
                  "button",
                  {
                    type: "button",
                    "aria-label": `強度 ${e}`,
                    onClick: () => u(e),
                    className: `h-4 w-4 rounded-full ${x >= e ? "bg-[#F4A48A]" : "bg-[#E7D9D0]"}`,
                  },
                  e,
                ),
              ),
            ],
          }),
          (0, o.jsxs)("div", {
            className: "grid grid-cols-3 gap-2 text-center",
            children: [
              (0, o.jsx)(ak, {
                label: "平均間隔",
                value: f.avgInt ? ag(f.avgInt) : "—",
              }),
              (0, o.jsx)(ak, {
                label: "平均持續",
                value: f.avgDur ? ag(f.avgDur) : "—",
              }),
              (0, o.jsx)(ak, {
                label: "規律已持續",
                value: f.span ? ag(f.span) : "—",
              }),
            ],
          }),
          (0, o.jsxs)("section", {
            className: `rounded-[20px] p-4 ${f.reached ? "bg-[#E6F5EF]" : "bg-white shadow-[0_8px_24px_rgba(63,58,55,0.06)]"}`,
            children: [
              (0, o.jsxs)("div", {
                className: "flex items-center justify-between",
                children: [
                  (0, o.jsx)("h2", {
                    className: "font-black",
                    children: "5-1-1 判斷",
                  }),
                  (0, o.jsx)("span", {
                    className: `rounded-full px-2 py-1 text-xs font-extrabold ${f.reached ? "bg-white text-[#3F3A37]" : "bg-[#FFF6D9]"}`,
                    children: f.reached ? "已達標" : "觀察中",
                  }),
                ],
              }),
              (0, o.jsx)(aj, {
                ok: f.avgInt > 0 && f.avgInt <= 305,
                label: "間隔約 5 分鐘以內",
                value: f.avgInt ? ag(f.avgInt) : "—",
              }),
              (0, o.jsx)(aj, {
                ok: f.avgDur >= 55,
                label: "每次約 1 分鐘",
                value: f.avgDur ? ag(f.avgDur) : "—",
              }),
              (0, o.jsx)(aj, {
                ok: f.span >= 3600,
                label: "規律持續約 1 小時",
                value: f.span ? ag(f.span) : "—",
              }),
              (0, o.jsxs)("div", {
                className: "mt-3",
                children: [
                  (0, o.jsxs)("div", {
                    className: "mb-1 flex justify-between text-xs font-bold",
                    children: [
                      (0, o.jsx)("span", { children: "觀察滿 60 分鐘" }),
                      (0, o.jsxs)("span", { children: [Math.round(k), "%"] }),
                    ],
                  }),
                  (0, o.jsx)("div", {
                    className:
                      "h-2.5 overflow-hidden rounded-full bg-[#FFF6D9]",
                    children: (0, o.jsx)("div", {
                      className: "h-full rounded-full bg-[#F4A48A]",
                      style: { width: `${k}%` },
                    }),
                  }),
                ],
              }),
              f.reached
                ? (0, o.jsx)("p", {
                    className: "mt-2 text-sm font-bold",
                    children: "建議現在聯絡待產醫院，再依指示出發。",
                  })
                : null,
            ],
          }),
          (0, o.jsxs)("div", {
            className: "flex flex-col gap-2",
            children: [
              (0, o.jsx)("button", {
                type: "button",
                onClick: () => p((e) => !e),
                className:
                  "h-12 rounded-full bg-[#FFF6D9] text-sm font-extrabold text-[#3F3A37]",
                children: "準備出發去醫院",
              }),
              h
                ? (0, o.jsx)("p", {
                    className:
                      "rounded-2xl bg-white px-3 py-2 text-sm leading-6 text-[#3F3A37]",
                    children:
                      "證件、待產包、充電器、醫院路線。走之前再看一次她現在的感覺。",
                  })
                : null,
              (0, o.jsxs)("div", {
                className: "flex gap-2",
                children: [
                  w
                    ? (0, o.jsxs)("a", {
                        href: `tel:${w}`,
                        className:
                          "flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#F4A48A] font-extrabold text-white",
                        children: [(0, o.jsx)(ax, { size: 16 }), " 撥打婦產科"],
                      })
                    : (0, o.jsx)("p", {
                        className:
                          "flex h-12 flex-1 items-center justify-center rounded-full bg-white text-sm font-bold text-[#3F3A37]",
                        children: "到設定存醫院電話",
                      }),
                  (0, o.jsx)("button", {
                    type: "button",
                    onClick: n,
                    className:
                      "flex h-12 flex-1 items-center justify-center rounded-full bg-[#FDECEC] text-sm font-extrabold text-[#C45C5C]",
                    children: "破水／出血",
                  }),
                ],
              }),
            ],
          }),
          (0, o.jsxs)("section", {
            className:
              "rounded-[20px] bg-white p-4 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
            children: [
              (0, o.jsx)("h2", {
                className: "mb-2 font-black",
                children: "最近 6 次",
              }),
              f.recent.length
                ? f.recent.map((e) =>
                    (0, o.jsxs)(
                      "div",
                      {
                        className:
                          "flex items-center justify-between border-t border-[#F7F1EC] py-2 text-sm",
                        children: [
                          (0, o.jsx)("span", {
                            children: new Date(e.start).toLocaleTimeString(
                              "zh-TW",
                              {
                                hour: "2-digit",
                                minute: "2-digit",
                                hour12: !1,
                              },
                            ),
                          }),
                          (0, o.jsx)("span", {
                            children: e.end
                              ? ag((e.end - e.start) / 1e3)
                              : "進行中",
                          }),
                          (0, o.jsx)("span", {
                            className: "text-[#7A736E]",
                            children: e.interval
                              ? `間隔 ${ag(e.interval)}`
                              : "間隔 —",
                          }),
                          (0, o.jsx)("button", {
                            type: "button",
                            onClick: () => s(e.id),
                            className: "text-xs text-[#A8A29E]",
                            children: "刪",
                          }),
                        ],
                      },
                      e.id,
                    ),
                  )
                : (0, o.jsx)("p", {
                    className: "text-sm text-[#7A736E]",
                    children: "按下圓環就會開始記這一次。",
                  }),
            ],
          }),
          (0, o.jsx)("p", {
            className: "text-center text-xs leading-5 text-[#A8A29E]",
            children:
              "門檻可依醫院指示自己看。如破水、出血、胎動減少，請直接聯絡醫院，不要等 5-1-1。",
          }),
        ],
      });
    }
    function ak({ label: e, value: t }) {
      return (0, o.jsxs)("div", {
        className:
          "rounded-2xl bg-white py-3 shadow-[0_8px_24px_rgba(63,58,55,0.05)]",
        children: [
          (0, o.jsx)("p", {
            className: "text-[11px] text-[#A8A29E]",
            children: e,
          }),
          (0, o.jsx)("p", { className: "font-black", children: t }),
        ],
      });
    }
    function aj({ ok: e, label: t, value: a }) {
      return (0, o.jsxs)("div", {
        className: "mt-2 flex items-center justify-between text-sm",
        children: [
          (0, o.jsxs)("span", { children: [e ? "✓" : "○", " ", t] }),
          (0, o.jsx)("b", { children: a }),
        ],
      });
    }
    function ay({ state: e, ga: t, onAdd: a }) {
      let [l, s] = (0, i.useState)(""),
        [n, r] = (0, i.useState)("other"),
        [d, c] = (0, i.useState)(""),
        [m, x] = (0, i.useState)(() => new Date().toISOString().slice(0, 10)),
        [u, h] = (0, i.useState)(),
        p = [...e.milestones].sort((e, t) => t.date.localeCompare(e.date));
      return (0, o.jsxs)("div", {
        className: "space-y-3 pt-2",
        children: [
          (0, o.jsx)("h1", {
            className: "text-[26px] font-black",
            children: "紀念日記",
          }),
          (0, o.jsxs)(tf, {
            children: [
              (0, o.jsx)("input", {
                value: l,
                onChange: (e) => s(e.target.value),
                placeholder: "這一件事叫什麼",
                className: "w-full font-extrabold outline-none",
              }),
              (0, o.jsx)("input", {
                type: "date",
                value: m,
                onChange: (e) => x(e.target.value),
                className: "mt-2 w-full outline-none",
              }),
              (0, o.jsx)("div", {
                className: "mt-2 flex flex-wrap gap-2",
                children: C.map((e) =>
                  (0, o.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => r(e.id),
                      className: `rounded-full px-3 py-1 text-xs font-bold ${n === e.id ? "bg-[#FFE8E0] text-[#E8896C]" : "bg-[#FFF8F5]"}`,
                      children: e.label,
                    },
                    e.id,
                  ),
                ),
              }),
              (0, o.jsx)("textarea", {
                value: d,
                onChange: (e) => c(e.target.value),
                rows: 3,
                placeholder: "想留給以後的話",
                className: "mt-2 w-full resize-none text-sm outline-none",
              }),
              (0, o.jsxs)("label", {
                className: "mt-2 block text-sm font-bold text-[#E8896C]",
                children: [
                  "加一張照片",
                  (0, o.jsx)("input", {
                    type: "file",
                    accept: "image/*",
                    className: "hidden",
                    onChange: async (e) => {
                      let t = e.target.files?.[0];
                      if (t)
                        try {
                          h(await t6(t, 960, 0.66));
                        } catch {
                          alert("這張照片讀不到。");
                        }
                    },
                  }),
                ],
              }),
              u
                ? (0, o.jsx)("img", {
                    src: u,
                    alt: "日記照片",
                    className: "mt-2 h-24 rounded-xl object-cover",
                  })
                : null,
              (0, o.jsx)("div", {
                className: "mt-3",
                children: (0, o.jsx)(tg, {
                  onClick: () => {
                    (l.trim() || d.trim()) &&
                      (a({
                        id: W(),
                        date: m,
                        title: l.trim() || "一件小事",
                        tag: n,
                        note: d,
                        photo: u,
                        week: t.week,
                      }),
                      s(""),
                      c(""),
                      h(void 0));
                  },
                  children: "記下來",
                }),
              }),
            ],
          }),
          e.birth
            ? (0, o.jsxs)(tf, {
                children: [
                  (0, o.jsx)("p", {
                    className: "font-black",
                    children: "歡迎來到世界",
                  }),
                  (0, o.jsxs)("p", {
                    className: "text-sm text-[#7A736E]",
                    children: [
                      e.birth.date,
                      " ",
                      e.birth.time,
                      " ",
                      e.birth.weight ? `\xb7 ${e.birth.weight} g` : "",
                    ],
                  }),
                  (0, o.jsx)("p", {
                    className: "text-sm",
                    children: e.birth.note,
                  }),
                ],
              })
            : null,
          (0, o.jsxs)("div", {
            className: "space-y-3 border-l-2 border-[#FFE8E0] pl-4",
            children: [
              p.map((e) =>
                (0, o.jsxs)(
                  "article",
                  {
                    className:
                      "rounded-[18px] bg-white p-3 shadow-[0_8px_24px_rgba(63,58,55,0.05)]",
                    children: [
                      (0, o.jsxs)("p", {
                        className: "text-xs font-bold text-[#E8896C]",
                        children: [
                          e.date,
                          " · 第 ",
                          e.week,
                          " 週 · ",
                          C.find((t) => t.id === e.tag)?.label,
                        ],
                      }),
                      (0, o.jsx)("h2", {
                        className: "font-black",
                        children: e.title,
                      }),
                      e.note
                        ? (0, o.jsx)("p", {
                            className: "text-sm text-[#7A736E]",
                            children: e.note,
                          })
                        : null,
                      e.photo
                        ? (0, o.jsx)("img", {
                            src: e.photo,
                            alt: "",
                            className: "mt-2 max-h-48 rounded-xl object-cover",
                          })
                        : null,
                    ],
                  },
                  e.id,
                ),
              ),
              p.length
                ? null
                : (0, o.jsx)("p", {
                    className: "text-sm text-[#7A736E]",
                    children: "第一次心跳、第一次胎動，都可以從這裡開始。",
                  }),
            ],
          }),
        ],
      });
    }
    function aN({ items: e }) {
      return (0, o.jsxs)("div", {
        className: "space-y-3 pt-2",
        children: [
          (0, o.jsx)("h1", {
            className: "text-[26px] font-black",
            children: "提醒",
          }),
          (0, o.jsx)("p", {
            className: "text-sm leading-6 text-[#7A736E]",
            children:
              "iPhone 上最穩的提醒，是把產檢匯出到行事曆。這裡是你打開 App 時看得到的清單，不會在背景自己跳出來。",
          }),
          e.map((e) =>
            (0, o.jsxs)(
              tf,
              {
                children: [
                  (0, o.jsx)("h2", {
                    className: "font-black",
                    children: e.title,
                  }),
                  (0, o.jsx)("p", {
                    className: "mt-1 text-sm text-[#7A736E]",
                    children: e.detail,
                  }),
                ],
              },
              e.id,
            ),
          ),
          e.length
            ? null
            : (0, o.jsx)(tf, {
                children: (0, o.jsx)("p", {
                  className: "text-sm",
                  children:
                    "今天沒有擠在一起的事。一句話如果還沒說，首頁會留著。",
                }),
              }),
        ],
      });
    }
    function av({
      state: e,
      onSaveProfile: t,
      onExport: a,
      onImport: l,
      onReset: s,
      onToggleGame: gg,
      onPostpartum: setPp,
      onOpenPost: openPost,
      onApply: applyBackup,
    }) {
      let n = e.profile,
        pp = aPp(e.postpartum, e.birth),
        [bw, setBw] = (0, i.useState)(""),
        [bc, setBc] = (0, i.useState)(""),
        [bm, setBm] = (0, i.useState)("");
      async function makeCode() {
        let t = window.ZhunbaExtra;
        if (!t) return setBm("備份工具沒載入，請重新整理。");
        try {
          let a = t.buildBackup(e),
            l = await t.pack(a.payload, bw.trim());
          setBc(l),
            setBm(
              a.photosRemoved
                ? `備份碼好了，但有 ${a.photosRemoved} 張照片放不進去。換手機請改下載 JSON。`
                : "備份碼好了。可以複製到另一支手機再合併。",
            );
        } catch {
          setBm("沒能做成備份碼。");
        }
      }
      async function takeCode() {
        let t = window.ZhunbaExtra;
        if (!t) return setBm("備份工具沒載入，請重新整理。");
        try {
          let a = await t.unpack(bc, bw.trim());
          applyBackup(t.merge(e, a, "merge")),
            setBm(
              "已合併這組備份。同一筆以較新的時間為準。照片請用 JSON 檔才會一起過去。",
            );
        } catch (e) {
          setBm(e && "password" === e.message ? "密碼不對。" : "這組備份碼讀不起來。");
        }
      }
      return (0, o.jsxs)("div", {
        className: "space-y-3 pt-2 pb-6",
        children: [
          (0, o.jsx)("h1", {
            className: "text-[26px] font-black",
            children: "備份與設定",
          }),
          (0, o.jsxs)(tf, {
            children: [
              (0, o.jsxs)("label", {
                className: "block text-sm",
                children: [
                  "寶寶暱稱",
                  (0, o.jsx)("input", {
                    value: n.babyName,
                    onChange: (e) => t({ babyName: e.target.value }),
                    className:
                      "mt-1 w-full rounded-xl bg-[#FFF8F5] px-3 py-2 font-bold",
                  }),
                ],
              }),
              (0, o.jsxs)("label", {
                className: "mt-3 block text-sm",
                children: [
                  "怎麼叫她",
                  (0, o.jsx)("input", {
                    value: n.partnerName,
                    onChange: (e) => t({ partnerName: e.target.value }),
                    className:
                      "mt-1 w-full rounded-xl bg-[#FFF8F5] px-3 py-2 font-bold",
                  }),
                ],
              }),
              (0, o.jsxs)("label", {
                className: "mt-3 block text-sm",
                children: [
                  "預產期（醫師的為準）",
                  (0, o.jsx)("input", {
                    type: "date",
                    value: n.dueDate,
                    onChange: (e) =>
                      t({ dueDate: e.target.value, method: "edd" }),
                    className:
                      "mt-1 w-full rounded-xl bg-[#FFF8F5] px-3 py-2 font-bold",
                  }),
                ],
              }),
              (0, o.jsxs)("label", {
                className:
                  "mt-3 flex items-center justify-between text-sm font-bold",
                children: [
                  "雙胞胎",
                  (0, o.jsx)("input", {
                    type: "checkbox",
                    checked: n.twins,
                    onChange: (e) => t({ twins: e.target.checked }),
                  }),
                ],
              }),
            ],
          }),
          (0, o.jsxs)(tf, {
            children: [
              (0, o.jsxs)("label", {
                className: "block text-sm",
                children: [
                  "待產醫院",
                  (0, o.jsx)("input", {
                    value: n.hospitalName,
                    onChange: (e) => t({ hospitalName: e.target.value }),
                    className: "mt-1 w-full rounded-xl bg-[#FFF8F5] px-3 py-2",
                  }),
                ],
              }),
              (0, o.jsxs)("label", {
                className: "mt-3 block text-sm",
                children: [
                  "醫院電話",
                  (0, o.jsx)("input", {
                    value: n.hospitalPhone,
                    onChange: (e) => t({ hospitalPhone: e.target.value }),
                    placeholder: "09 或 02 開頭",
                    className: "mt-1 w-full rounded-xl bg-[#FFF8F5] px-3 py-2",
                  }),
                ],
              }),
            ],
          }),
          (0, o.jsxs)(tf, {
            children: [
              (0, o.jsx)("p", {
                className: "text-sm leading-6",
                children:
                  "用 Safari 的分享按鈕，選「加入主畫面」。換手機請先下載 JSON，照片才會一起過去。",
              }),
              (0, o.jsxs)("div", {
                className: "mt-3 flex gap-2",
                children: [
                  (0, o.jsx)("button", {
                    type: "button",
                    onClick: a,
                    className:
                      "h-11 flex-1 rounded-full bg-[#F4A48A] font-extrabold text-white",
                    children: "下載 JSON",
                    "data-testid": "export-json",
                  }),
                  (0, o.jsxs)("label", {
                    className:
                      "flex h-11 flex-1 items-center justify-center rounded-full bg-[#FFF6D9] text-sm font-extrabold",
                    children: [
                      "匯入 JSON",
                      (0, o.jsx)("input", {
                        type: "file",
                        accept: "application/json",
                        className: "hidden",
                        onChange: (e) => {
                          let t = e.target.files?.[0];
                          t && l(t);
                        },
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, o.jsxs)(tf, {
            children: [
              (0, o.jsx)("h2", {
                className: "font-black",
                "data-testid": "settings-privacy",
                children: "隱私",
              }),
              (0, o.jsx)("p", {
                className: "mt-2 text-sm leading-6",
                children:
                  "你的資料只在這支手機裡。沒有帳號，沒有伺服器，我們看不到你寫了什麼，也不會上傳。清除瀏覽器資料、刪掉 App，或換手機前沒有備份，紀錄就會不見。請定期下載 JSON。",
              }),
              (0, o.jsx)("p", {
                className: "mt-2 text-xs leading-5 text-[#7A736E]",
                children:
                  "和另一半一起看，是你選擇要分享的進度。心情、體重、孕吐預設留在自己手機。",
              }),
            ],
          }),
          (0, o.jsxs)(tf, {
            children: [
              (0, o.jsx)("h2", { className: "font-black", children: "產後模式" }),
              (0, o.jsxs)("label", {
                className: "mt-2 block text-sm",
                children: [
                  "寶寶出生日",
                  (0, o.jsx)("input", {
                    type: "date",
                    value: pp.birthDate,
                    onChange: (e) => setPp({ ...pp, birthDate: e.target.value }),
                    className: "mt-1 w-full rounded-xl bg-[#FFF8F5] px-3 py-2 font-bold",
                  }),
                ],
              }),
              (0, o.jsx)("div", {
                className: "mt-2",
                children: (0, o.jsx)(aSw, {
                  on: pp.enabled,
                  label: "使用產後模式",
                  hint: "打開後可以一鍵記餵奶、尿布和睡眠。",
                  onText: "已打開：",
                  offText: "已關掉：",
                  onClick: () => setPp({ ...pp, enabled: !pp.enabled }),
                }),
              }),
              (0, o.jsx)("button", {
                type: "button",
                onClick: openPost,
                className: "mt-2 text-sm font-extrabold text-[#E8896C]",
                children: "去記餵奶、尿布、睡眠",
              }),
            ],
          }),
          (0, o.jsx)(tf, {
            children: (0, o.jsx)(aSw, {
              on: !1 !== e.gameEnabled,
              label: "寶寶養成",
              hint: "打開時，首頁有摸摸頭和進化。關掉就只留孕週和任務，圖鑑還可以看。",
              onText: "已打開：",
              offText: "已關掉：",
              onClick: gg,
            }),
          }),
          (0, o.jsxs)(tf, {
            children: [
              (0, o.jsx)("h2", { className: "font-black", children: "備份碼" }),
              (0, o.jsx)("p", {
                className: "mt-1 text-xs leading-5 text-[#7A736E]",
                children:
                  "這是整份資料的文字備份，含心情和體重，仍只在你們手上傳遞。照片太大，不會放進備份碼。",
              }),
              (0, o.jsx)("input", {
                type: "password",
                value: bw,
                onChange: (e) => setBw(e.target.value),
                placeholder: "密碼（選填）",
                className: "mt-2 w-full rounded-xl bg-[#FFF8F5] px-3 py-2",
              }),
              (0, o.jsxs)("div", {
                className: "mt-2 flex gap-2",
                children: [
                  (0, o.jsx)("button", {
                    type: "button",
                    onClick: makeCode,
                    className: "h-11 flex-1 rounded-full bg-[#F4A48A] text-sm font-extrabold text-white",
                    children: "產生備份碼",
                  }),
                  (0, o.jsx)("button", {
                    type: "button",
                    onClick: takeCode,
                    className: "h-11 flex-1 rounded-full bg-[#FFF6D9] text-sm font-extrabold",
                    children: "合併備份碼",
                  }),
                ],
              }),
              (0, o.jsx)("textarea", {
                value: bc,
                onChange: (e) => setBc(e.target.value),
                placeholder: "備份碼會出現在這裡，也可以貼上別人給的",
                className: "mt-2 w-full resize-none rounded-xl bg-[#FFF8F5] px-3 py-2 text-xs",
                style: { minHeight: 72, wordBreak: "break-all" },
                "data-testid": "backup-code",
              }),
              bm
                ? (0, o.jsx)("p", {
                    className: "mt-2 text-xs leading-5 text-[#7A736E]",
                    children: bm,
                  })
                : null,
            ],
          }),
          (0, o.jsx)("button", {
            type: "button",
            onClick: s,
            className: "w-full text-sm font-bold text-[#C45C5C]",
            children: "清除這支手機上的資料",
          }),
          (0, o.jsx)("p", {
            className: "text-xs leading-5 text-[#A8A29E]",
            children:
              "內容是生活陪伴，不是醫療建議。產檢時程依據國民健康署孕婦健康手冊，不能取代醫師的診斷。用藥、什麼時候出發，都聽照顧你們的醫師。",
          }),
        ],
      });
    }
    function aF({ ga: e, due: t, badges: a, love: l, streak: s }) {
      let n = M(e.week),
        [r, d] = (0, i.useState)(n.id),
        [c, m] = (0, i.useState)("dex"),
        x = D.find((e) => e.id === r) || n,
        u = D.filter((t) => e.week >= t.from).length,
        h = $.filter((e) => a[e.id]).length,
        p =
          null == x.nextWeek ? null : 7 * x.nextWeek - Math.max(0, e.totalDays),
        b = e.week >= x.from,
        w = 7 * x.from - Math.max(0, e.totalDays);
      return (0, o.jsxs)("div", {
        className: "space-y-3 pt-2",
        children: [
          (0, o.jsx)("header", {
            className: "flex items-start justify-between gap-2",
            children: (0, o.jsxs)("div", {
              children: [
                (0, o.jsx)("h1", {
                  className: "text-[26px] font-black",
                  children: "寶寶圖鑑",
                }),
                (0, o.jsxs)("p", {
                  className: "text-sm text-[#7A736E]",
                  children: ["已達成 ", u, " / 12"],
                }),
              ],
            }),
          }),
          (0, o.jsxs)("div", {
            className: "grid grid-cols-2 gap-2 rounded-full bg-[#F6EFEA] p-1",
            children: [
              (0, o.jsx)("button", {
                type: "button",
                onClick: () => m("badge"),
                className: `h-10 rounded-full text-sm font-extrabold ${"badge" === c ? "bg-white text-[#E8896C]" : "text-[#7A736E]"}`,
                children: "徽章",
              }),
              (0, o.jsx)("button", {
                type: "button",
                onClick: () => m("dex"),
                className: `h-10 rounded-full text-sm font-extrabold ${"dex" === c ? "bg-white text-[#E8896C]" : "text-[#7A736E]"}`,
                children: "圖鑑",
              }),
            ],
          }),
          "dex" === c
            ? (0, o.jsxs)("div", {
                className: "space-y-2",
                children: [
                  (0, o.jsx)(aE, {
                    item: n,
                    ga: e,
                    due: t,
                    hero: !0,
                    selected: r === n.id,
                    onPick: () => d(n.id),
                  }),
                  (0, o.jsx)("div", {
                    className: "grid grid-cols-3 gap-2",
                    children: D.filter((e) => e.id !== n.id).map((a) =>
                      (0, o.jsx)(
                        aE,
                        {
                          item: a,
                          ga: e,
                          due: t,
                          selected: r === a.id,
                          onPick: () => d(a.id),
                        },
                        a.id,
                      ),
                    ),
                  }),
                ],
              })
            : null,
          "dex" === c
            ? (0, o.jsxs)("section", {
                className:
                  "rounded-[22px] bg-gradient-to-b from-[#FFF6D9] to-white p-4 shadow-[0_8px_24px_rgba(63,58,55,0.05)]",
                children: [
                  (0, o.jsxs)("div", {
                    className:
                      "flex items-center justify-between text-xs font-extrabold",
                    children: [
                      (0, o.jsxs)("span", {
                        className: "rounded-full bg-[#EEF1FC] px-2 py-1",
                        children: ["No.", z(x.id)],
                      }),
                      (0, o.jsxs)("span", {
                        className: "rounded-full bg-white px-2 py-1",
                        children: ["Lv.", e.week],
                      }),
                    ],
                  }),
                  (0, o.jsx)("img", {
                    src: ei(`baby/form${z(x.id)}.png`),
                    alt: x.name,
                    className: tp(
                      "mx-auto h-36 w-36 object-contain",
                      !b && "opacity-80",
                    ),
                  }),
                  (0, o.jsx)("div", {
                    className: "mb-1 flex justify-center",
                    children: aA(b, x.id === n.id, w),
                  }),
                  (0, o.jsx)("h2", {
                    className: "text-center text-2xl font-black",
                    children: x.name,
                  }),
                  (0, o.jsxs)("p", {
                    className: "text-center text-sm text-[#7A736E]",
                    children: [x.from, "–", x.to, " 週 · ", x.blurb],
                  }),
                  b
                    ? (0, o.jsxs)("p", {
                        className:
                          "text-center text-xs font-bold text-[#2F6B56]",
                        children: [g(f(t, x.from)), " 達成"],
                      })
                    : (0, o.jsxs)("p", {
                        className:
                          "text-center text-xs font-bold text-[#8A8494]",
                        children: [Math.max(1, Math.ceil(w / 7)), " 週後"],
                      }),
                  r === n.id
                    ? (0, o.jsxs)(o.Fragment, {
                        children: [
                          (0, o.jsxs)("div", {
                            className: "mt-3 flex justify-between text-sm",
                            children: [
                              (0, o.jsx)("span", { children: "愛心值" }),
                              (0, o.jsxs)("b", { children: [l, " / 30"] }),
                            ],
                          }),
                          (0, o.jsx)("div", {
                            className: "mt-1 h-2.5 rounded-full bg-[#FFE8E0]",
                            children: (0, o.jsx)("div", {
                              className: "h-full rounded-full bg-[#F4A48A]",
                              style: {
                                width: `${Math.min(100, (l / 30) * 100)}%`,
                              },
                            }),
                          }),
                          (0, o.jsx)("div", {
                            className: "mt-3 grid grid-cols-2 gap-2",
                            children: x.skills.map((e) =>
                              (0, o.jsxs)(
                                "div",
                                {
                                  className:
                                    "rounded-2xl bg-white p-3 text-sm font-extrabold",
                                  children: ["技能", (0, o.jsx)("br", {}), e],
                                },
                                e,
                              ),
                            ),
                          }),
                          (0, o.jsx)("p", {
                            className:
                              "mt-2 text-center text-xs text-[#7A736E]",
                            children:
                              null == p
                                ? "足月之後的每一天都算數"
                                : `下次進化：第 ${x.nextWeek} 週（還有 ${Math.max(0, p)} 天）`,
                          }),
                          (0, o.jsxs)("p", {
                            className: "text-center text-xs text-[#A8A29E]",
                            children: ["連勝 ", s, " 天 · 暖心屬性"],
                          }),
                        ],
                      })
                    : null,
                ],
              })
            : null,
          "badge" === c
            ? (0, o.jsxs)("section", {
                className:
                  "rounded-[22px] bg-white p-4 shadow-[0_8px_24px_rgba(63,58,55,0.06)]",
                children: [
                  (0, o.jsxs)("h2", {
                    className: "font-black",
                    children: ["徽章　", h, " / 12"],
                  }),
                  (0, o.jsx)("div", {
                    className: "mt-3 grid grid-cols-3 gap-3 text-center",
                    children: $.map((e) => {
                      let t = a[e.id],
                        l =
                          "mint" === e.tone
                            ? "#8FCBB5"
                            : "cream" === e.tone
                              ? "#F5D98B"
                              : "lilac" === e.tone
                                ? "#B7C4F0"
                                : "#F4A48A";
                      return (0, o.jsxs)(
                        "div",
                        {
                          className: t ? "" : "opacity-40",
                          children: [
                            (0, o.jsxs)("div", {
                              className: "relative mx-auto h-16 w-14",
                              children: [
                                (0, o.jsx)("div", {
                                  className:
                                    "absolute top-2 left-1/2 h-10 w-10 -translate-x-1/2 rounded-full border-4 border-white shadow",
                                  style: { background: t ? l : "#E7E0DA" },
                                }),
                                (0, o.jsx)("div", {
                                  className:
                                    "absolute bottom-0 left-1/2 h-4 w-3 -translate-x-[9px] rounded-b-sm",
                                  style: { background: t ? l : "#E7E0DA" },
                                }),
                                (0, o.jsx)("div", {
                                  className:
                                    "absolute bottom-0 left-1/2 h-4 w-3 translate-x-[1px] rounded-b-sm",
                                  style: { background: t ? l : "#E7E0DA" },
                                }),
                              ],
                            }),
                            (0, o.jsx)("p", {
                              className: "mt-1 text-xs font-extrabold",
                              children: e.name,
                            }),
                            (0, o.jsx)("p", {
                              className: "text-[10px] leading-4 text-[#A8A29E]",
                              children: e.hint,
                            }),
                          ],
                        },
                        e.id,
                      );
                    }),
                  }),
                ],
              })
            : null,
        ],
      });
    }
    function aE({ item: e, ga: t, due: a, hero: l, selected: s, onPick: n }) {
      let r = t.week >= e.from,
        i = e.id === M(t.week).id,
        d = 7 * e.from - Math.max(0, t.totalDays);
      return (0, o.jsxs)("button", {
        type: "button",
        onClick: n,
        className: tp(
          "flex flex-col items-center text-center",
          l
            ? "rounded-[22px] bg-white px-4 pt-3 pb-4 ring-2 ring-[#F4A48A]"
            : "rounded-[16px] px-1.5 pt-2 pb-2",
          !l &&
            (s
              ? "bg-white ring-2 ring-[#F4A48A]"
              : r
                ? "bg-white"
                : "bg-[#F4F1F8]"),
        ),
        children: [
          aA(r, i, d),
          (0, o.jsx)("img", {
            src: ei(`baby/form${z(e.id)}.png`),
            alt: e.name,
            className: tp(
              l ? "h-52 w-52" : "h-16 w-16",
              "object-contain",
              !r && "opacity-80",
            ),
          }),
          (0, o.jsxs)("p", {
            className: "text-[10px] text-[#A8A29E]",
            children: ["No.", z(e.id)],
          }),
          (0, o.jsx)("p", {
            className: l ? "text-2xl font-black" : "text-xs font-black",
            children: e.name,
          }),
          (0, o.jsxs)("p", {
            className: "text-[11px] text-[#7A736E]",
            children: [e.from, "–", e.to, " 週"],
          }),
          l
            ? (0, o.jsx)("p", {
                className: "mt-1 text-sm leading-6 text-[#5C564F]",
                children: e.blurb,
              })
            : null,
          r
            ? (0, o.jsxs)("p", {
                className: "mt-1 text-[10px] font-extrabold text-[#2F6B56]",
                children: [g(f(a, e.from)), " 達成"],
              })
            : (0, o.jsxs)("p", {
                className: "mt-1 text-[10px] font-extrabold text-[#8A8494]",
                children: [Math.max(1, Math.ceil(d / 7)), " 週後"],
              }),
        ],
      });
    }
    function aA(e, t, a) {
      return t
        ? (0, o.jsx)("span", {
            className:
              "mb-1 rounded-full bg-[#FFE8E0] px-2 py-0.5 text-[10px] font-extrabold text-[#C45B3E]",
            children: "目前形態",
          })
        : e
          ? (0, o.jsxs)("span", {
              className:
                "mb-1 inline-flex items-center gap-1 rounded-full bg-[#E6F5EF] px-2 py-0.5 text-[10px] font-extrabold text-[#2F6B56]",
              children: [
                (0, o.jsx)("span", {
                  className:
                    "grid h-3.5 w-3.5 place-items-center rounded-full bg-[#8FCBB5] text-[9px] leading-none text-white",
                  children: "✓",
                }),
                "已達成",
              ],
            })
          : (0, o.jsxs)("span", {
              className:
                "mb-1 rounded-full bg-[#EEF1FC] px-2 py-0.5 text-[10px] font-extrabold text-[#7A736E]",
              children: ["即將進化 · ", Math.max(1, Math.ceil(a / 7)), " 週後"],
            });
    }
    function aC({
      babyName: e,
      fromId: t,
      toId: a,
      badgeName: l,
      onDex: s,
      onClose: n,
    }) {
      let r = D.find((e) => e.id === t) || D[0],
        i = D.find((e) => e.id === a) || D[0];
      return (0, o.jsx)("div", {
        className: "fixed inset-0 z-40 overflow-y-auto bg-[#FFF8F5]",
        children: (0, o.jsxs)("div", {
          className:
            "mx-auto flex min-h-dvh w-full max-w-[430px] flex-col px-5 py-8",
          children: [
            (0, o.jsxs)("p", {
              className:
                "mx-auto rounded-full bg-[#FFF6D9] px-3 py-1 text-xs font-extrabold",
              children: ["第 ", i.from, " 週 · 進化"],
            }),
            (0, o.jsxs)("h1", {
              className: "mt-4 text-center text-3xl font-black",
              children: [e, "進化了！"],
            }),
            (0, o.jsxs)("div", {
              className: "mt-6 flex items-center justify-center gap-3",
              children: [
                (0, o.jsx)("img", {
                  src: ei(`baby/form${z(r.id)}.png`),
                  alt: r.name,
                  className: "h-28 w-28 object-contain opacity-80",
                }),
                (0, o.jsx)("span", {
                  className: "text-2xl text-[#F4A48A]",
                  children: "›",
                }),
                (0, o.jsx)("img", {
                  src: ei(`baby/form${z(i.id)}.png`),
                  alt: i.name,
                  className: "evo-pop h-36 w-36 object-contain",
                }),
              ],
            }),
            (0, o.jsxs)("p", {
              className: "mt-3 text-center text-sm font-bold text-[#7A736E]",
              children: [r.name, " → ", i.name],
            }),
            (0, o.jsxs)("section", {
              className: "mt-4 rounded-[20px] bg-white p-4 shadow",
              children: [
                (0, o.jsxs)("div", {
                  className: "flex items-center justify-between",
                  children: [
                    (0, o.jsxs)("h2", {
                      className: "font-black",
                      children: ["圖鑑 No.", z(i.id), "　", i.name],
                    }),
                    (0, o.jsx)("span", {
                      className:
                        "rounded-full bg-[#FFE8E0] px-2 py-1 text-xs font-extrabold text-[#E8896C]",
                      children: "新解鎖",
                    }),
                  ],
                }),
                (0, o.jsx)("p", {
                  className: "mt-2 text-sm text-[#7A736E]",
                  children: i.blurb,
                }),
                (0, o.jsxs)("p", {
                  className: "mt-2 text-sm",
                  children: [
                    (0, o.jsx)("span", {
                      className:
                        "rounded-full bg-[#EEF1FC] px-2 py-0.5 text-xs font-bold",
                      children: "新技能",
                    }),
                    "　",
                    i.skills[0],
                  ],
                }),
              ],
            }),
            l
              ? (0, o.jsxs)("section", {
                  className: "mt-3 rounded-[20px] bg-[#FFF6D9] p-4",
                  children: [
                    (0, o.jsxs)("p", {
                      className: "font-black",
                      children: ["獲得徽章：", l],
                    }),
                    (0, o.jsx)("p", {
                      className: "text-sm text-[#7A736E]",
                      children: "已經陪寶寶走過這一段。",
                    }),
                  ],
                })
              : null,
            (0, o.jsxs)("div", {
              className: "mt-auto flex gap-2 pt-6",
              children: [
                (0, o.jsx)("button", {
                  type: "button",
                  onClick: s,
                  className: "h-12 flex-1 rounded-full bg-white font-extrabold",
                  children: "看圖鑑",
                }),
                (0, o.jsx)("button", {
                  type: "button",
                  onClick: n,
                  className:
                    "h-12 flex-1 rounded-full bg-[#F4A48A] font-extrabold text-white",
                  children: "繼續",
                }),
              ],
            }),
          ],
        }),
      });
    }
    let aOldPlan = {
      "nhi-1": {
        focus: "問診、抽血驗尿、超音波、建立病歷",
        note: "建議懷孕 12 週以前完成。實際項目依院所當天安排。",
      },
      "nhi-2": {
        focus: "例行評估、可能超音波、看報告",
        note: "有問題先寫下來，產檢時一起問。",
      },
      "nhi-3": {
        focus: "量體重血壓、聽胎心、問不適",
        note: "日期可依醫院門診調整。",
      },
      "nhi-4": {
        focus: "例行產檢。許多人會另外約高層次超音波",
        note: "高層次多半是自費，建議提早預約。",
      },
      "nhi-5": {
        focus: "妊娠糖尿病篩檢（糖水）、貧血檢驗",
        note: "糖水前常需禁食，時數以醫院通知為準。結束後幫她準備點心。",
      },
      "nhi-6": {
        focus: "第三孕期開始後的例行檢查",
        note: "可問問胎位、貧血與下一階段產檢間隔。",
      },
      "nhi-7": {
        focus: "例行評估、胎心、媽媽血壓體重",
        note: "產檢變密是時程如此，不代表有問題。",
      },
      "nhi-8": {
        focus: "例行檢查，可順便問待產準備",
        note: "問清楚醫院要你們什麼情況再出發。",
      },
      "nhi-9": {
        note: "胎位仍可能再變，聽醫師說明即可。",
      },
      "nhi-10": {
        focus: "近足月前的例行檢查",
        note: "確認待產包、路線與醫院電話。",
      },
      "nhi-11": {
        note: "把醫師交代的出發時機記在陣痛計時器旁邊。",
      },
      "nhi-12": {
        note: "還沒生很常見。不要用預產期催她。",
      },
      "nhi-13": {
        note: "手機、充電器、證件放在固定位置。",
      },
      "nhi-14": {
        note: "超過預產期之後怎麼安排，完全照醫師的說法。",
      },
      "opt-gbs": {
        note: "結果記下來，生產時給醫護看。是否另計費依院所與當年度規定。",
      },
    };
    function aFixPlans(e, t) {
      let a = _(t);
      if (!e || !e.length) return a;
      let l = new Map(e.map((e) => [e.id, e])),
        s = new Set(a.map((e) => e.id));
      return a
        .map((t) => {
          let e = l.get(t.id);
          if (!e) return t;
          let a = aOldPlan[t.id],
            n = { ...t, ...e, id: t.id };
          return (
            a && a.focus && e.focus === a.focus && (n.focus = t.focus),
            a && a.note && e.note === a.note && (n.note = t.note),
            e.focus || (n.focus = t.focus),
            e.note || (n.note = t.note),
            e.bring || (n.bring = t.bring),
            e.title || (n.title = t.title),
            e.group || (n.group = t.group),
            null == e.week && (n.week = t.week),
            n
          );
        })
        .concat(e.filter((e) => e && e.id && !s.has(e.id)));
    }
    function aPrefs(e) {
      return {
        checks: !0,
        bag: !0,
        tasks: !0,
        contractions: !0,
        postpartum: !0,
        mood: !1,
        weight: !1,
        nausea: !1,
        swelling: !1,
        sleep: !1,
        moves: !1,
        note: !1,
        journal: !1,
        vitals: !1,
        ...(e || {}),
      };
    }
    function aPp(e, t) {
      let a = e && "object" == typeof e ? e : {};
      return {
        enabled: !!a.enabled,
        birthDate: a.birthDate || (t && t.date) || "",
        feeds: Array.isArray(a.feeds) ? a.feeds : [],
        diapers: Array.isArray(a.diapers) ? a.diapers : [],
        sleeps: Array.isArray(a.sleeps) ? a.sleeps : [],
      };
    }
    function aTouchPp(e, t) {
      let a = e.birth || null;
      return (
        t.birthDate &&
          (a = { time: "", weight: "", note: "", ...(a || {}), date: t.birthDate }),
        { ...e, postpartum: t, birth: a }
      );
    }
    function aAdd(e, t, a) {
      let l = aPp(e),
        s = Date.now(),
        n = W();
      a = a || {};
      if ("feed" === t)
        l.feeds = [
          {
            id: n,
            at: s,
            updatedAt: s,
            kind: a.kind,
            side: a.side || "",
            ml: a.ml,
          },
          ...l.feeds,
        ];
      else if ("diaper" === t)
        l.diapers = [{ id: n, at: s, updatedAt: s, kind: a.kind }, ...l.diapers];
      else if ("sleep-start" === t)
        (l.sleeps = l.sleeps.map((e) =>
          null == e.end ? { ...e, end: s, updatedAt: s } : e,
        )),
          (l.sleeps = [{ id: n, start: s, end: null, updatedAt: s }, ...l.sleeps]);
      else if ("sleep-end" === t) {
        let e = !1;
        l.sleeps = l.sleeps.map((t) =>
          !e && null == t.end
            ? ((e = !0), { ...t, end: s, updatedAt: s })
            : t,
        );
      } else
        "del-feed" === t
          ? (l.feeds = l.feeds.filter((e) => e.id !== a.id))
          : "del-diaper" === t
            ? (l.diapers = l.diapers.filter((e) => e.id !== a.id))
            : "del-sleep" === t &&
              (l.sleeps = l.sleeps.filter((e) => e.id !== a.id));
      return l;
    }
    function aStats(e, t) {
      t = t || new Date();
      let a = c(t),
        l = new Date(t.getFullYear(), t.getMonth(), t.getDate()).getTime(),
        s = l + 864e5,
        n = (e.feeds || []).filter((e) => c(new Date(e.at)) === a),
        r = (e.diapers || []).filter((e) => c(new Date(e.at)) === a),
        o = n.filter((e) => "bottle" === e.kind);
      return {
        breastL: n.filter((e) => "breast" === e.kind && "L" === e.side).length,
        breastR: n.filter((e) => "breast" === e.kind && "R" === e.side).length,
        bottleN: o.length,
        bottleMl: o.reduce((e, t) => e + (Number(t.ml) || 0), 0),
        wet: r.filter((e) => "wet" === e.kind || "both" === e.kind).length,
        dirty: r.filter((e) => "dirty" === e.kind || "both" === e.kind).length,
        sleepMin: Math.round(
          (e.sleeps || []).reduce((e, t) => {
            let a = Math.max(t.start, l),
              n = Math.min(t.end || Date.now(), s);
            return e + Math.max(0, n - a);
          }, 0) / 6e4,
        ),
        feeds: n,
        diapers: r,
        openSleep: (e.sleeps || []).find((e) => null == e.end) || null,
      };
    }
    function aAge(e) {
      if (!e) return "";
      let t = u(new Date(), d(e));
      return t < 0 ? "還沒到出生日" : 0 === t ? "今天出生" : `出生第 ${t + 1} 天`;
    }
    function aHm(e) {
      let t = new Date(e);
      return `${k(t.getHours())}:${k(t.getMinutes())}`;
    }
    function aSw({ on: e, label: t, hint: a, onClick: l, onText: s, offText: n }) {
      return (0, o.jsxs)("button", {
        type: "button",
        onClick: l,
        "aria-label": `${e ? s || "要分享：" : n || "留在自己手機："}${t}`,
        className:
          "flex w-full items-start gap-3 border-b border-[#F7F1EC] py-3 text-left last:border-0",
        children: [
          (0, o.jsx)("span", {
            className: `mt-0.5 h-6 w-11 shrink-0 rounded-full ${e ? "bg-[#8FCBB5]" : "bg-[#E7D9D0]"}`,
            style: { padding: 2 },
            children: (0, o.jsx)("span", {
              className: "block h-5 w-5 rounded-full bg-white",
              style: { marginLeft: e ? 20 : 0 },
            }),
          }),
          (0, o.jsxs)("span", {
            children: [
              (0, o.jsx)("span", {
                className: "block text-sm font-extrabold",
                children: t,
              }),
              a
                ? (0, o.jsx)("span", {
                    className: "block text-xs leading-5 text-[#7A736E]",
                    children: a,
                  })
                : null,
            ],
          }),
        ],
      });
    }
    function aTogether({ state: e, onPrefs: t, onApply: a }) {
      let l = aPrefs(e.sharePrefs),
        [s, n] = (0, i.useState)(""),
        [r, d] = (0, i.useState)(""),
        [c, m] = (0, i.useState)(""),
        [x, u] = (0, i.useState)(""),
        [b, f] = (0, i.useState)(""),
        g = [
          {
            title: "一起看的進度",
            hint: "這些預設會分享，讓另一半跟得上你們的準備。不是把生活交出去被看。",
            items: [
              ["checks", "產檢時程和產檢紀錄", "超音波照片放不進分享碼，請用 JSON 備份"],
              ["bag", "待產包", "勾了什麼、還缺什麼"],
              ["tasks", "任務和每日一句", "包含按過「我說了」的日子"],
              ["contractions", "陣痛計時", ""],
              ["postpartum", "產後的餵奶、尿布、睡眠", "寶寶的日常，兩個人一起記"],
            ],
          },
          {
            title: "留在自己手機",
            hint: "心情、體重、孕吐預設不分享。想讓對方知道，再自己打開。",
            items: [
              ["mood", "心情", ""],
              ["weight", "體重", "日記裡的體重，以及產檢上的媽媽體重"],
              ["nausea", "孕吐和身體感覺", "孕吐程度、今天點選的不適"],
              ["swelling", "水腫", ""],
              ["sleep", "睡眠時數", ""],
              ["moves", "胎動", ""],
              ["note", "備註", "寫給自己的那幾句"],
              ["journal", "紀念日記", "照片仍不會放進分享碼"],
              ["vitals", "養成數值", "摸摸頭、餵愛心那些"],
            ],
          },
        ];
      async function j() {
        let t = window.ZhunbaExtra;
        if (!t) return f("分享工具沒載入，請重新整理一次。");
        try {
          let a = await t.pack(t.buildShare(e, l), s.trim()),
            n = t.qrDataUrl(a);
          m(a), u(n), f(n ? "分享碼好了。可以給對方掃，或複製貼上。" : "這串有點長，QR 放不下。請按複製，讓對方貼上。照片請用 JSON。");
        } catch {
          f("這次沒能做成分享碼。");
        }
      }
      async function y() {
        let t = window.ZhunbaExtra;
        if (!t) return f("分享工具沒載入，請重新整理一次。");
        try {
          let l = await t.unpack(r, s.trim());
          if (!l.state?.profile?.dueDate && "backup" !== l.kind)
            return f("這份裡沒有預產期，合併不了。");
          let n = t.merge(e, l, "merge");
          a(n),
            f("合併好了。同一筆以較新的時間為準，不會變兩筆。對方沒分享的心情、體重、孕吐，不會出現在這裡。");
        } catch (e) {
          f(
            e && "password" === e.message
              ? "密碼不對，這串解不開。"
              : "這串讀不起來。請確認是完整的準爸日誌分享碼。",
          );
        }
      }
      return (0, o.jsxs)("div", {
          className: "space-y-3 pt-2 pb-6",
          children: [
            (0, o.jsx)("h1", {
              className: "text-[26px] font-black",
              children: "一起照顧",
            }),
            (0, o.jsx)("p", {
              className: "text-sm leading-6 text-[#7A736E]",
              children:
                "不用註冊，也不經過伺服器。你產生一段分享碼或 QR，另一半掃碼或貼上後，跟他手機裡的紀錄合併。這是兩個人一起參與，不是監督。",
            }),
            g.map((e) =>
              (0, o.jsxs)(
                tf,
                {
                  children: [
                    (0, o.jsx)("h2", { className: "font-black", children: e.title }),
                    (0, o.jsx)("p", {
                      className: "mt-1 text-xs leading-5 text-[#7A736E]",
                      children: e.hint,
                    }),
                    (0, o.jsx)("div", {
                      className: "mt-1",
                      children: e.items.map(([e, a, s]) =>
                        (0, o.jsx)(
                          aSw,
                          {
                            on: !!l[e],
                            label: a,
                            hint: s,
                            onClick: () => t({ ...l, [e]: !l[e] }),
                          },
                          e,
                        ),
                      ),
                    }),
                  ],
                },
                e.title,
              ),
            ),
            (0, o.jsxs)(tf, {
              children: [
                (0, o.jsx)("h2", { className: "font-black", children: "給另一半" }),
                (0, o.jsx)("p", {
                  className: "mt-1 text-xs leading-5 text-[#7A736E]",
                  children:
                    "可以加一組只有你們知道的密碼。沒填也可以。密碼不會被另外保存，忘記就解不開這串。",
                }),
                (0, o.jsx)("input", {
                  type: "password",
                  value: s,
                  onChange: (e) => n(e.target.value),
                  placeholder: "密碼（選填）",
                  className: "mt-3 w-full rounded-xl bg-[#FFF8F5] px-3 py-2",
                  "data-testid": "share-password",
                }),
                (0, o.jsx)("div", {
                  className: "mt-3",
                  children: (0, o.jsx)(tg, {
                    onClick: j,
                    children: "產生分享碼",
                  }),
                }),
                c
                  ? (0, o.jsxs)("div", {
                      className: "mt-3",
                      children: [
                        x
                          ? (0, o.jsx)("img", {
                              src: x,
                              alt: "給另一半掃的 QR code",
                              className: "mx-auto w-full max-w-[320px]",
                              "data-testid": "share-qr",
                            })
                          : null,
                        (0, o.jsx)("textarea", {
                          readOnly: !0,
                          value: c,
                          className:
                            "mt-2 w-full resize-none rounded-xl bg-[#FFF8F5] px-3 py-2 text-xs",
                          style: { minHeight: 72, wordBreak: "break-all" },
                          "data-testid": "share-code",
                        }),
                        (0, o.jsx)("button", {
                          type: "button",
                          className: "mt-2 text-sm font-extrabold text-[#E8896C]",
                          onClick: async () => {
                            try {
                              await navigator.clipboard.writeText(c), f("已複製。貼給對方即可。");
                            } catch {
                              f("複製沒成功，請手動選取分享碼。");
                            }
                          },
                          children: "複製分享碼",
                        }),
                      ],
                    })
                  : null,
              ],
            }),
            (0, o.jsxs)(tf, {
              children: [
                (0, o.jsx)("h2", {
                  className: "font-black",
                  children: "收到對方的分享",
                }),
                (0, o.jsx)("p", {
                  className: "mt-1 text-xs leading-5 text-[#7A736E]",
                  children: "對方若有設密碼，用上面那一欄。合併不會刪掉你已經記下的東西。",
                }),
                (0, o.jsx)("textarea", {
                  value: r,
                  onChange: (e) => d(e.target.value),
                  placeholder: "貼上分享碼",
                  className:
                    "mt-2 w-full resize-none rounded-xl bg-[#FFF8F5] px-3 py-2 text-xs",
                  style: { minHeight: 72, wordBreak: "break-all" },
                  "data-testid": "share-paste",
                }),
                (0, o.jsx)("div", {
                  className: "mt-3",
                  children: (0, o.jsx)(tg, {
                    onClick: y,
                    children: "合併進來",
                  }),
                }),
              ],
            }),
            b
              ? (0, o.jsx)("p", {
                  className: "text-sm leading-6 text-[#7A736E]",
                  "data-testid": "share-msg",
                  children: b,
                })
              : null,
            (0, o.jsx)("p", {
              className: "text-xs leading-5 text-[#A8A29E]",
              children:
                "分享碼只是一段文字，用 LINE、隔空投送或面對面掃碼交給對方。我們看不到內容。同一筆紀錄用時間戳記去重，較新的留著。",
            }),
          ],
        });
    }
    function aPost({ state: e, onPatch: t, onEvent: a }) {
      let l = aPp(e.postpartum, e.birth),
        s = aStats(l),
        [n, r] = (0, i.useState)("60"),
        [d, m] = (0, i.useState)("");
      function x(e, t, l) {
        a(e, t), m(l), window.setTimeout(() => m(""), 1400);
      }
      let u = [
        ...s.feeds.map((e) => ({
          id: e.id,
          at: e.at,
          kind: "del-feed",
          label:
            "breast" === e.kind
              ? `${aHm(e.at)} 親餵${"L" === e.side ? "左邊" : "右邊"}`
              : `${aHm(e.at)} 瓶餵 ${e.ml || 0} ml`,
        })),
        ...s.diapers.map((e) => ({
          id: e.id,
          at: e.at,
          kind: "del-diaper",
          label: `${aHm(e.at)} ${"wet" === e.kind ? "濕尿布" : "dirty" === e.kind ? "有便" : "又濕又便"}`,
        })),
        ...(l.sleeps || [])
          .filter((e) => c(new Date(e.start)) === c(new Date()) || (e.end && c(new Date(e.end)) === c(new Date())) || null == e.end)
          .map((e) => ({
            id: e.id,
            at: e.start,
            kind: "del-sleep",
            label: e.end
              ? `${aHm(e.start)}–${aHm(e.end)} 睡眠`
              : `${aHm(e.start)} 睡覺中`,
          })),
      ].sort((e, t) => t.at - e.at);
      return (0, o.jsxs)("div", {
        className: "space-y-3 pt-2 pb-6",
        children: [
          (0, o.jsx)("h1", { className: "text-[26px] font-black", children: "產後紀錄" }),
          (0, o.jsx)("p", {
            className: "text-sm text-[#7A736E]",
            children: l.birthDate
              ? `${aAge(l.birthDate)} · 點一下就記下，存在這支手機`
              : "先寫出生日，再打開產後模式",
          }),
          (0, o.jsxs)(tf, {
            children: [
              (0, o.jsxs)("label", {
                className: "block text-sm",
                children: [
                  "寶寶出生日",
                  (0, o.jsx)("input", {
                    type: "date",
                    value: l.birthDate,
                    onChange: (e) => t({ ...l, birthDate: e.target.value }),
                    className: "mt-1 w-full rounded-xl bg-[#FFF8F5] px-3 py-2 font-bold",
                    "data-testid": "birth-date",
                  }),
                ],
              }),
              (0, o.jsx)("div", {
                className: "mt-3",
                children: (0, o.jsx)(aSw, {
                  on: l.enabled,
                  label: "使用產後模式",
                  hint: "打開後，首頁會出現今天的餵奶和尿布。孕期的產檢、待產包都還在。",
                  onText: "已打開：",
                  offText: "已關掉：",
                  onClick: () => t({ ...l, enabled: !l.enabled }),
                }),
              }),
            ],
          }),
          l.enabled
            ? (0, o.jsxs)(o.Fragment, {
                children: [
                  (0, o.jsxs)("div", {
                    className: "grid grid-cols-2 gap-2",
                    "data-testid": "postpartum-stats",
                    children: [
                      ["親餵左", `${s.breastL} 次`],
                      ["親餵右", `${s.breastR} 次`],
                      ["瓶餵", `${s.bottleMl} ml`],
                      ["尿布", `濕 ${s.wet} · 便 ${s.dirty}`],
                      [
                        "睡眠",
                        s.openSleep && s.sleepMin < 1
                          ? "睡覺中"
                          : s.sleepMin
                            ? `${Math.floor(s.sleepMin / 60)} 時 ${s.sleepMin % 60} 分`
                            : "今天還沒記",
                      ],
                      ["瓶餵次數", `${s.bottleN} 次`],
                    ].map(([e, t]) =>
                      (0, o.jsxs)(
                        "div",
                        {
                          className: "rounded-2xl bg-white px-3 py-3 shadow-[0_8px_24px_rgba(63,58,55,0.05)]",
                          children: [
                            (0, o.jsx)("p", { className: "text-[11px] text-[#A8A29E]", children: e }),
                            (0, o.jsx)("p", { className: "font-black", children: t }),
                          ],
                        },
                        e,
                      ),
                    ),
                  }),
                  d
                    ? (0, o.jsx)("p", {
                        className: "text-center text-sm font-extrabold text-[#E8896C]",
                        "data-testid": "postpartum-flash",
                        children: d,
                      })
                    : null,
                  (0, o.jsxs)("div", {
                    className: "grid grid-cols-2 gap-2",
                    children: [
                      (0, o.jsx)(tg, {
                        onClick: () => x("feed", { kind: "breast", side: "L" }, "已記下左邊親餵"),
                        children: "親餵左邊",
                      }),
                      (0, o.jsx)(tg, {
                        onClick: () => x("feed", { kind: "breast", side: "R" }, "已記下右邊親餵"),
                        children: "親餵右邊",
                      }),
                    ],
                  }),
                  (0, o.jsxs)(tf, {
                    children: [
                      (0, o.jsx)("h2", { className: "font-black", children: "瓶餵" }),
                      (0, o.jsx)("div", {
                        className: "mt-2 grid grid-cols-4 gap-2",
                        children: [30, 60, 90, 120].map((e) =>
                          (0, o.jsx)(
                            "button",
                            {
                              type: "button",
                              onClick: () => x("feed", { kind: "bottle", ml: e }, `已記下瓶餵 ${e} ml`),
                              className: "h-11 rounded-full bg-[#FFF6D9] text-sm font-extrabold",
                              children: `${e}`,
                            },
                            e,
                          ),
                        ),
                      }),
                      (0, o.jsxs)("div", {
                        className: "mt-2 flex gap-2",
                        children: [
                          (0, o.jsx)("input", {
                            inputMode: "numeric",
                            value: n,
                            onChange: (e) => r(e.target.value),
                            className: "h-11 flex-1 rounded-full bg-[#FFF8F5] px-4 font-bold",
                            "aria-label": "瓶餵毫升",
                          }),
                          (0, o.jsx)("button", {
                            type: "button",
                            onClick: () => {
                              let e = Number(n);
                              e > 0 && x("feed", { kind: "bottle", ml: e }, `已記下瓶餵 ${e} ml`);
                            },
                            className: "h-11 rounded-full bg-[#F4A48A] px-4 text-sm font-extrabold text-white",
                            children: "記下",
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, o.jsxs)("div", {
                    className: "grid grid-cols-3 gap-2",
                    children: [
                      ["wet", "濕尿布"],
                      ["dirty", "有便"],
                      ["both", "又濕又便"],
                    ].map(([e, t]) =>
                      (0, o.jsx)(
                        "button",
                        {
                          type: "button",
                          onClick: () => x("diaper", { kind: e }, `已記下${t}`),
                          className: "h-12 rounded-full bg-white text-sm font-extrabold shadow",
                          "data-testid": `diaper-${e}`,
                          children: t,
                        },
                        e,
                      ),
                    ),
                  }),
                  (0, o.jsxs)("div", {
                    className: "grid grid-cols-2 gap-2",
                    children: [
                      (0, o.jsx)("button", {
                        type: "button",
                        onClick: () => x("sleep-start", {}, "開始記這段睡眠"),
                        className: "h-12 rounded-full bg-[#EEF1FC] text-sm font-extrabold",
                        children: "開始睡",
                      }),
                      (0, o.jsx)("button", {
                        type: "button",
                        onClick: () => s.openSleep && x("sleep-end", {}, "已記下醒來"),
                        disabled: !s.openSleep,
                        className: "h-12 rounded-full bg-[#E6F5EF] text-sm font-extrabold disabled:opacity-40",
                        children: s.openSleep ? "醒來了" : "還沒在睡",
                      }),
                    ],
                  }),
                  (0, o.jsxs)(tf, {
                    children: [
                      (0, o.jsx)("h2", { className: "font-black", children: "今天" }),
                      u.length
                        ? u.map((e) =>
                            (0, o.jsxs)(
                              "div",
                              {
                                className: "mt-2 flex items-center justify-between gap-2 text-sm",
                                children: [
                                  (0, o.jsx)("span", { className: "font-bold", children: e.label }),
                                  (0, o.jsx)("button", {
                                    type: "button",
                                    className: "text-xs font-bold text-[#A8A29E]",
                                    onClick: () => a(e.kind, { id: e.id }),
                                    children: "刪除",
                                  }),
                                ],
                              },
                              e.id,
                            ),
                          )
                        : (0, o.jsx)("p", {
                            className: "mt-2 text-sm text-[#7A736E]",
                            children: "今天還沒有紀錄。上面點一下就寫進去。",
                          }),
                    ],
                  }),
                ],
              })
            : (0, o.jsx)(tf, {
                children: (0, o.jsx)("p", {
                  className: "text-sm leading-6 text-[#7A736E]",
                  children: "產後模式關掉的時候，這裡先不記。孕期的功能都還在原來的地方。",
                }),
              }),
          (0, o.jsx)("p", {
            className: "text-xs leading-5 text-[#A8A29E]",
            children:
              "餵奶、尿布、睡眠是你們自己的流水帳，不是醫療評估。國民健康署另有 2 次產後健康照護：產後 1 個月內（建議 1–2 週）和產後 3 個月內（建議 6–8 週），時間請照醫師安排。不能取代醫師的診斷。",
          }),
        ],
      });
    }
    function a$() {

      return (0, o.jsx)(H, { children: (0, o.jsx)(aD, {}) });
    }
    function aD() {
      let {
          ready: e,
          state: t,
          persistError: a,
          update: l,
          replace: s,
          completeSetup: n,
          reset: r,
        } = Y(),
        h = (function () {
          let { state: e } = Y();
          return (0, i.useMemo)(() => {
            if (!e) return null;
            let t = R(e),
              a = m(),
              l = B(e, a),
              s = M(t.week),
              n = (function (e, t = new Date()) {
                let a = R(e, t),
                  l = Math.max(
                    O(e, m(t)),
                    (function (e, t = m()) {
                      let a = new Set([
                        ...Object.keys(e.said),
                        ...e.logs.map((e) => e.date),
                        ...Object.values(e.dadDone),
                      ]);
                      if (!a.size) return O(e, t);
                      let l = d([...a].sort()[0]),
                        s = d(t),
                        n = 0,
                        r = 0,
                        o = 0,
                        i = new Set();
                      for (; l.getTime() <= s.getTime(); ) {
                        let t = c(l);
                        if (L(e, t)) (r += 1), (o = 0), (n = Math.max(n, r));
                        else if (r > 0)
                          if ((o += 1) >= 2) (r = 0), (o = 0);
                          else {
                            let e = j(t);
                            i.has(e) ? ((r = 0), (o = 0)) : i.add(e);
                          }
                        l = x(l, 1);
                      }
                      return Math.max(n, O(e, t));
                    })(e, m(t)),
                  ),
                  s = e.records.some(
                    (e) =>
                      "nhi-5" === e.planId ||
                      e.tags.includes("糖水") ||
                      e.title.includes("糖水"),
                  );
                return {
                  photo: e.records.some((e) => e.photos.length > 0),
                  heartbeat: e.milestones.some((e) => "heartbeat" === e.tag),
                  movement: e.milestones.some((e) => "movement" === e.tag),
                  half: a.week >= 20,
                  ogtt: s,
                  five: e.records.length >= 5,
                  streak7: l >= 7,
                  streak30: l >= 30,
                  bag:
                    T(e).some((e) => "pretty" !== e.group) &&
                    T(e)
                      .filter((e) => "pretty" !== e.group)
                      .every((e) => e.checked),
                  term: a.week >= 37,
                  hundred: Object.keys(e.said).length >= 100,
                  birth:
                    !!e.birth || e.milestones.some((e) => "birth" === e.tag),
                };
              })(e),
              r = O(e, a);
            return { ga: t, today: a, score: l, form: s, badges: n, streak: r };
          }, [e]);
        })(),
        [p, b] = (0, i.useState)({ name: "home" }),
        [g, w] = (0, i.useState)(!1);
      if (
        ((0, i.useEffect)(() => {
          "serviceWorker" in navigator &&
            navigator.serviceWorker.register("./sw.js").catch(() => {});
        }, []),
        !e || (t && !h))
      )
        return (0, o.jsx)("main", {
          className:
            "grid min-h-dvh place-items-center bg-[#FFF8F5] text-sm font-bold text-[#A8A29E]",
          children: "暖暖光在亮起來…",
        });
      if (!t || !h)
        return (0, o.jsx)(tE, {
          onDone: n,
          onJoin: (e) => s(e),
        });
      let { ga: k, today: y, score: N, form: v, badges: F, streak: E } = h,
        A = !g && v.id > t.seenForm && !1 !== t.gameEnabled,
        C =
          t.seenForm <= 7 && v.id >= 8 && F.half
            ? "半程英雄"
            : t.seenForm < 12 && 12 === v.id && F.term
              ? "足月"
              : void 0,
        $ = (function (e, t = m()) {
          let a = R(e),
            l = [];
          for (let a of (e.said[t] ||
            l.push({
              id: `quote-${t}`,
              title: "今日一句還沒說",
              detail: "打開每日一句，對她說完再按「我說了」。",
              tone: "peach",
            }),
          e.plans)) {
            if (U(e, a.id)) continue;
            let s = u(d(a.date), d(t));
            s >= 0 &&
              s <= 7 &&
              l.push({
                id: `plan-${a.id}-${a.date}`,
                title: `${0 === s ? "今天" : `${s} 天後`}・${a.title}`,
                detail: `${a.date}${a.time ? ` ${a.time}` : ""}・${a.focus}`,
                tone: "cream",
              });
          }
          a.week >= 32 &&
            T(e).some((e) => "pretty" !== e.group && !e.checked) &&
            l.push({
              id: `bag-${a.week}`,
              title: "待產包還沒齊",
              detail: "目標在 36 週前再檢查一次證件和充電線。",
              tone: "mint",
            });
          let s = e.todos.find(
            (e) =>
              !e.checked && e.dueWeek <= a.week + 1 && e.dueWeek >= a.week - 1,
          );
          return (
            s &&
              l.push({
                id: `todo-${s.id}`,
                title: s.title,
                detail: s.detail,
                tone: "peach",
              }),
            l
          );
        })(t, y),
        D = null;
      D =
        "home" === p.name
          ? (0, o.jsx)(tq, {
              state: t,
              ga: k,
              today: y,
              score: N,
              streak: E,
              onQuote: () => b({ name: "quote" }),
              onMom: () => b({ name: "mom" }),
              onChecks: () => b({ name: "schedule" }),
              onToggleTask: (e) => l((t) => aM(t, k.week, e, y)),
              onBoost: (e) =>
                l((t) => {
                  let a = t.vitals[y] ?? { mood: 0, full: 0, calm: 0 };
                  return {
                    ...t,
                    vitals: {
                      ...t.vitals,
                      [y]: { ...a, [e]: Math.min(60, a[e] + 12) },
                    },
                  };
                }),
              onTogether: () => b({ name: "together" }),
              onPostpartum: () => b({ name: "postpartum" }),
              onQuick: (e, a) =>
                l((t) =>
                  aTouchPp(t, aAdd(aPp(t.postpartum, t.birth), e, a)),
                ),
            })
          : "quote" === p.name
            ? (0, o.jsx)(tU, {
                state: t,
                ga: k,
                today: y,
                streak: E,
                onSay: (e) =>
                  l((t) => ({
                    ...t,
                    said: { ...t.said, [y]: e },
                    saidAt: { ...(t.saidAt || {}), [y]: Date.now() },
                  })),
                onFav: (e) =>
                  l((t) => ({
                    ...t,
                    favorites: t.favorites.includes(e)
                      ? t.favorites.filter((t) => t !== e)
                      : [...t.favorites, e],
                  })),
              })
            : "week" === p.name
              ? (0, o.jsx)(tJ, {
                  state: t,
                  ga: k,
                  onToggle: (e, t) => l((a) => aM(a, e, t, y)),
                })
              : "schedule" === p.name
                ? (0, o.jsx)(t5, {
                    state: t,
                    onRecords: () => b({ name: "records" }),
                    onEdit: (e) => {
                      let a = t.records.find((t) => t.planId === e);
                      b(
                        a
                          ? { name: "editor", id: a.id }
                          : { name: "editor", planId: e },
                      );
                    },
                    onChangePlan: (e, t) =>
                      l((a) => ({
                        ...a,
                        plans: a.plans.map((a) =>
                          a.id === e
                            ? { ...a, ...t, updatedAt: Date.now() }
                            : a,
                        ),
                      })),
                  })
                : "records" === p.name
                  ? (0, o.jsx)(t7, {
                      state: t,
                      onAdd: () => b({ name: "editor" }),
                      onOpen: (e) => b({ name: "editor", id: e }),
                    })
                  : "editor" === p.name
                    ? (0, o.jsx)(at, {
                        state: t,
                        recordId: p.id,
                        planId: p.planId,
                        onClose: () =>
                          b(
                            p.id || p.planId
                              ? { name: "schedule" }
                              : { name: "records" },
                          ),
                        onSave: function (e) {
                          e = { ...e, updatedAt: Date.now() };
                          let a = !t.records.some((t) => t.id === e.id);
                          l((t) => ({
                            ...t,
                            records: a
                              ? [e, ...t.records]
                              : t.records.map((t) => (t.id === e.id ? e : t)),
                            bonus: a
                              ? { ...t.bonus, [y]: (t.bonus[y] || 0) + 30 }
                              : t.bonus,
                            profile: {
                              ...t.profile,
                              hospitalName: e.place || t.profile.hospitalName,
                            },
                          })),
                            e.nextDate &&
                              t8("下次回診.ics", [
                                {
                                  id: `${e.id}-next`,
                                  title: "下一次產檢",
                                  date: e.nextDate,
                                  time: e.nextTime || void 0,
                                  description: e.advice || "準爸日誌提醒",
                                },
                              ]),
                            b({ name: "records" });
                        },
                        onDelete: (e) => {
                          l((t) => ({
                            ...t,
                            records: t.records.filter((t) => t.id !== e),
                          })),
                            b({ name: "records" });
                        },
                      })
                    : "mom" === p.name
                      ? (0, o.jsx)(ao, {
                          state: t,
                          ga: k,
                          today: y,
                          onWarn: () => b({ name: "warn" }),
                          onSave: (e) =>
                            l((t) => {
                              var a, l;
                              let s;
                              return (
                                (a = t),
                                (l = e),
                                (s = a.logs.some((e) => e.date === l.date)
                                  ? a.logs.map((e) =>
                                      e.date === l.date ? l : e,
                                    )
                                  : [...a.logs, l]),
                                { ...a, logs: s }
                              );
                            }),
                        })
                      : "warn" === p.name
                        ? (0, o.jsx)(ac, {
                            phone: t.profile.hospitalPhone,
                            onBack: () => b({ name: "mom" }),
                          })
                        : "bag" === p.name
                          ? (0, o.jsx)(ah, {
                              state: t,
                              ga: k,
                              onToggle: (e) =>
                                l((t) => ({
                                  ...t,
                                  bag: t.bag.map((t) =>
                                    t.id === e
                                      ? {
                                          ...t,
                                          checked: !t.checked,
                                          updatedAt: Date.now(),
                                        }
                                      : t,
                                  ),
                                })),
                              onAdd: (e, t) =>
                                l((a) => ({
                                  ...a,
                                  bag: [
                                    ...a.bag,
                                    {
                                      id: W(),
                                      group: t,
                                      label: e,
                                      checked: !1,
                                      custom: !0,
                                    },
                                  ],
                                })),
                              onDelivery: (e) =>
                                l((t) => ({ ...t, delivery: e })),
                            })
                          : "todos" === p.name
                            ? (0, o.jsx)(ab, {
                                state: t,
                                ga: k,
                                onToggle: (e) =>
                                  l((t) => ({
                                    ...t,
                                    todos: t.todos.map((t) =>
                                      t.id === e
                                        ? {
                                            ...t,
                                            checked: !t.checked,
                                            updatedAt: Date.now(),
                                          }
                                        : t,
                                    ),
                                  })),
                                onAdd: (e) =>
                                  l((t) => ({
                                    ...t,
                                    todos: [
                                      ...t.todos,
                                      {
                                        id: W(),
                                        title: e,
                                        detail: "自己加的",
                                        dueWeek: k.week,
                                        checked: !1,
                                        custom: !0,
                                      },
                                    ],
                                  })),
                              })
                            : "timer" === p.name
                              ? (0, o.jsx)(aw, {
                                  state: t,
                                  ga: k,
                                  onWarn: () => b({ name: "warn" }),
                                  onStart: () =>
                                    l((e) => ({
                                      ...e,
                                      contractions: [
                                        ...e.contractions,
                                        {
                                          id: W(),
                                          start: Date.now(),
                                          end: null,
                                          updatedAt: Date.now(),
                                        },
                                      ],
                                    })),
                                  onEnd: (e, t) =>
                                    l((a) => ({
                                      ...a,
                                      contractions: a.contractions.map((a) =>
                                        a.id === e
                                          ? {
                                              ...a,
                                              end: Date.now(),
                                              intensity: t,
                                              updatedAt: Date.now(),
                                            }
                                          : a,
                                      ),
                                    })),
                                  onDelete: (e) =>
                                    l((t) => ({
                                      ...t,
                                      contractions: t.contractions.filter(
                                        (t) => t.id !== e,
                                      ),
                                    })),
                                })
                              : "dex" === p.name
                                ? (0, o.jsx)(aF, {
                                    ga: k,
                                    due: t.profile.dueDate,
                                    badges: F,
                                    love: N.points,
                                    streak: E,
                                  })
                                : "journal" === p.name
                                  ? (0, o.jsx)(ay, {
                                      state: t,
                                      ga: k,
                                      onAdd: (e) =>
                                        l((t) => ({
                                          ...t,
                                          milestones: [
                                            { ...e, updatedAt: Date.now() },
                                            ...t.milestones,
                                          ],
                                          birth:
                                            "birth" === e.tag
                                              ? {
                                                  date: e.date,
                                                  time: "",
                                                  weight: "",
                                                  note: e.note,
                                                }
                                              : t.birth,
                                        })),
                                    })
                                  : "remind" === p.name
                                    ? (0, o.jsx)(aN, { items: $ })
                                    : "together" === p.name
                                      ? (0, o.jsx)(aTogether, {
                                          state: t,
                                          onPrefs: (e) =>
                                            l((t) => ({ ...t, sharePrefs: e })),
                                          onApply: (e) => s(e),
                                        })
                                      : "postpartum" === p.name
                                        ? (0, o.jsx)(aPost, {
                                            state: t,
                                            onPatch: (e) =>
                                              l((t) => aTouchPp(t, e)),
                                            onEvent: (e, a) =>
                                              l((t) =>
                                                aTouchPp(
                                                  t,
                                                  aAdd(
                                                    aPp(t.postpartum, t.birth),
                                                    e,
                                                    a,
                                                  ),
                                                ),
                                              ),
                                          })
                                        : "settings" === p.name
                                      ? (0, o.jsx)(av, {
                                          state: t,
                                          onSaveProfile: (e) =>
                                            l((t) => {
                                              var a, l;
                                              let s = { ...t.profile, ...e },
                                                n =
                                                  e.dueDate &&
                                                  e.dueDate !==
                                                    t.profile.dueDate
                                                    ? ((a = t.plans),
                                                      (l = e.dueDate),
                                                      a.map((e) =>
                                                        e.dateEdited
                                                          ? e
                                                          : {
                                                              ...e,
                                                              date: f(
                                                                l,
                                                                e.week,
                                                                0,
                                                              ),
                                                            },
                                                      ))
                                                    : t.plans;
                                              return {
                                                ...t,
                                                profile: s,
                                                plans: n,
                                                profileUpdatedAt: Date.now(),
                                              };
                                            }),
                                          onExport: () => {
                                            let e, a, l;
                                            return (
                                              (e = new Blob(
                                                [JSON.stringify(t)],
                                                { type: "application/json" },
                                              )),
                                              (a = URL.createObjectURL(e)),
                                              void (((l =
                                                document.createElement(
                                                  "a",
                                                )).href = a),
                                              (l.download = `準爸日誌-${m()}.json`),
                                              l.click(),
                                              URL.revokeObjectURL(a))
                                            );
                                          },
                                          onImport: (e) => {
                                            e.text()
                                              .then((e) => {
                                                let t = q(JSON.parse(e));
                                                t
                                                  ? (s(t), alert("已經還原。"))
                                                  : alert("這份備份讀不起來。");
                                              })
                                              .catch(() =>
                                                alert(
                                                  "檔案不是準爸日誌的備份。",
                                                ),
                                              );
                                          },
                                          onReset: () => {
                                            confirm(
                                              "清除這支手機上的準爸日誌？建議先匯出。",
                                            ) && r();
                                          },
                                          onToggleGame: () =>
                                            l((t) => ({
                                              ...t,
                                              gameEnabled: !1 === t.gameEnabled,
                                            })),
                                          onPostpartum: (e) => l((t) => aTouchPp(t, e)),
                                          onOpenPost: () => b({ name: "postpartum" }),
                                          onApply: (e) => s(e),
                                        })
                                      : (0, o.jsx)(au, {
                                          onOpen: (e) => b({ name: e }),
                                        });
      let z = "mom" === p.name || "records" === p.name || "schedule" === p.name;
      return (0, o.jsxs)(tb, {
        nav: (0, o.jsx)(tj, {
          tab:
            "home" === p.name
              ? "home"
              : "dex" === p.name
                ? "dex"
                : "mom" === p.name ||
                    "warn" === p.name ||
                    "records" === p.name ||
                    "schedule" === p.name ||
                    "editor" === p.name
                  ? "log"
                  : "tasks",
          onChange: function (e) {
            b(
              {
                home: { name: "home" },
                log: { name: "mom" },
                dex: { name: "dex" },
                tasks: { name: "more" },
              }[e],
            );
          },
        }),
        children: [
          a
            ? (0, o.jsx)("p", {
                className: "mb-2 rounded-xl bg-[#FDECEC] px-3 py-2 text-xs",
                children: a,
              })
            : null,
          z
            ? (0, o.jsxs)("div", {
                className:
                  "mb-3 grid grid-cols-3 gap-1 rounded-full bg-[#F6EFEA] p-1 text-xs font-extrabold",
                children: [
                  (0, o.jsx)("button", {
                    type: "button",
                    onClick: () => b({ name: "mom" }),
                    className: `h-9 rounded-full ${"mom" === p.name ? "bg-white text-[#E8896C]" : "text-[#7A736E]"}`,
                    children: "媽媽",
                  }),
                  (0, o.jsx)("button", {
                    type: "button",
                    onClick: () => b({ name: "records" }),
                    className: `h-9 rounded-full ${"records" === p.name ? "bg-white text-[#E8896C]" : "text-[#7A736E]"}`,
                    children: "產檢紀錄",
                  }),
                  (0, o.jsx)("button", {
                    type: "button",
                    onClick: () => b({ name: "schedule" }),
                    className: `h-9 rounded-full ${"schedule" === p.name ? "bg-white text-[#E8896C]" : "text-[#7A736E]"}`,
                    children: "時程",
                  }),
                ],
              })
            : null,
          D,
          A
            ? (0, o.jsx)(aC, {
                babyName: t.profile.babyName,
                fromId: t.seenForm,
                toId: v.id,
                badgeName: C,
                onDex: () => {
                  l((e) => ({ ...e, seenForm: v.id })),
                    w(!0),
                    b({ name: "dex" });
                },
                onClose: () => {
                  l((e) => ({ ...e, seenForm: v.id })), w(!0);
                },
              })
            : null,
        ],
      });
    }
    function aM(e, t, a, l) {
      let s = `${t}-${a}`,
        n = { ...e.dadDone };
      return n[s] ? delete n[s] : (n[s] = l), { ...e, dadDone: n };
    }
    e.s(
      [
        "default",
        0,
        function () {
          return (0, o.jsx)(a$, {});
        },
      ],
      52683,
    );
  },
]);
