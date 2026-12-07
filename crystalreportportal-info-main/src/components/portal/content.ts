import { ClipboardCheck, Database, FileDown, ShieldCheck, Star, Users, type LucideIcon } from "lucide-react";

export type NodeKind = "start" | "step" | "check" | "ok" | "warn";
export type FlowNode = { label: string; kind: NodeKind };
/** A single node, or several nodes stacked as a fork. */
export type FlowItem = FlowNode | FlowNode[];
export type FlowLane = { title: string | null; items: FlowItem[] };
/** Text, a node, or "—" for a dashed connector. */
export type FlowNotePart = string | FlowNode;

export type PortalModule = {
  id: string;
  nav: string;
  title: string;
  badge: string | null;
  icon: LucideIcon;
  points: string[];
  flowLabel: string;
  lanes: FlowLane[];
  note: FlowNotePart[] | null;
};

const n = (label: string, kind: NodeKind = "step"): FlowNode => ({ label, kind });

export const repo = {
  url: "https://github.com/danroucao/CrystalReportPortal.git",
  label: "danroucao/CrystalReportPortal",
};

export const modules: PortalModule[] = [
  {
    id: "rbac", nav: "權限控管", title: "RBAC 身分驗證與多層次權限控管", badge: "核心負責", icon: ShieldCheck,
    points: ["登入驗證與前端路由守衛", "後台 Session 與適用的 Antiforgery 防偽驗證", "依操作檢查功能、報表及分類授權", "未授權拒絕存取，關鍵操作留存稽核"],
    flowLabel: "驗證與授權", lanes: [
      { title: "① 身分驗證", items: [n("提出存取請求", "start"), n("身分有效？", "check"), [n("是：進入授權檢查", "ok"), n("否：登入／拒絕存取", "warn")]] },
      { title: "② 已驗證請求的授權檢查", items: [n("依操作檢查後台 Session 與防偽要求"), n("檢查適用的功能／分類／報表權限"), n("符合存取要求？", "check"), [n("是：允許操作", "ok"), n("否：拒絕存取", "warn")]] },
    ], note: ["關鍵操作留存稽核紀錄；授權依實際操作與資源判斷。"],
  },
  {
    id: "browse", nav: "瀏覽與偏好", title: "報表瀏覽、最愛與參數偏好", badge: null, icon: Star,
    points: ["依權限與分類列出可用報表", "加入或移除個人最愛", "儲存並套用個人參數偏好"],
    flowLabel: "瀏覽與偏好", lanes: [
      { title: "共同入口", items: [n("進入報表清單", "start"), n("依授權顯示可用報表", "ok")] },
      { title: "① 收藏操作（獨立功能）", items: [n("選擇報表"), n("加入／移除最愛"), n("更新個人最愛清單", "ok")] },
      { title: "② 參數偏好（不需先收藏）", items: [n("開啟報表參數頁"), n("儲存常用參數"), n("再次開啟可套用偏好", "ok")] },
    ], note: null,
  },
  {
    id: "execute", nav: "執行與匯出", title: "報表參數設定、執行與匯出", badge: null, icon: FileDown,
    points: ["依報表設定與共用範本產生參數欄位及 LOV 選項", "Crystal Reports 處理與執行紀錄", "表頭語系處理、線上預覽及檔案匯出"],
    flowLabel: "執行與匯出", lanes: [
      { title: null, items: [n("選擇可存取報表", "start"), n("載入參數與 LOV"), n("填寫參數並送出"), n("建立執行紀錄"), n("Crystal Reports 處理"), [n("表頭語系處理與預覽", "ok"), n("依執行結果匯出", "ok")]] },
    ], note: ["此圖呈現主要成功流程；預覽與匯出依實際執行結果處理。"],
  },
  {
    id: "review", nav: "管理與審核", title: "報表管理與後台審核", badge: null, icon: ClipboardCheck,
    points: ["新增、編輯報表與狀態管理", "解析 Crystal 報表參數結構", "維護參數、LOV 與預覽圖", "審核核准／退回及操作稽核"],
    flowLabel: "管理與審核", lanes: [
      { title: "① 報表設定維護", items: [n("新增／編輯報表", "start"), n("依需求解析與設定參數、LOV"), n("產生／管理預覽圖")] },
      { title: "② 後台審核", items: [n("進入草稿／變更審核", "start"), n("檢查權限與狀態"), n("審核決策", "check"), [n("核准：更新審核結果", "ok"), n("退回：返回修改", "warn")]] },
    ], note: ["審核與狀態管理依系統規則處理；關鍵變更留存稽核。"],
  },
  {
    id: "datasource", nav: "範本與資料來源", title: "共用參數範本與資料來源維護", badge: null, icon: Database,
    points: ["共用參數範本重複套用", "資料來源憑證加密保護", "資料庫連線測試與結果回饋"],
    flowLabel: "範本與資料來源", lanes: [
      { title: "① 共用參數範本", items: [n("建立／編輯範本", "start"), n("儲存參數設定"), n("報表參數設定選用範本"), n("套用共用設定", "ok")] },
      { title: "② 資料來源維護", items: [n("設定資料來源與憑證", "start"), n("執行連線測試"), n("連線成功？", "check"), [n("是：回傳成功結果", "ok"), n("否：修正設定後重試", "warn")]] },
    ], note: ["資料來源憑證由後端加解密保護；測試成功不代表自動啟用。"],
  },
  {
    id: "permissions", nav: "權限配置與稽核", title: "帳號、角色權限配置與稽核追溯", badge: null, icon: Users,
    points: ["使用者帳號管理與角色指派", "角色功能權限配置", "報表及分類存取授權", "操作紀錄查詢與變更追溯"],
    flowLabel: "權限配置與稽核", lanes: [
      { title: "① 權限配置示意", items: [n("建立／選擇角色", "start"), n("配置功能與資源授權"), n("指派角色給使用者"), n("依授權操作", "ok")] },
      { title: "② 稽核追溯", items: [n("關鍵管理操作", "start"), n("後端留存稽核紀錄"), n("管理員查詢操作紀錄", "ok")] },
    ], note: null,
  },
];

export const decisions = [
  { problem: "僅需報表功能的人員仍須操作 ERP", solution: "獨立報表入口", value: "簡化報表使用流程" },
  { problem: "不同角色的資料存取需求不同", solution: "角色與報表／分類授權", value: "控制存取範圍" },
  { problem: "多份報表重複維護參數", solution: "共用參數範本", value: "減少重複設定" },
  { problem: "使用者反覆輸入常用參數", solution: "個人參數偏好", value: "減少重複操作" },
  { problem: "報表變更與權限調整需要追溯", solution: "後台審核與操作稽核", value: "支援變更控管與追查" },
];
