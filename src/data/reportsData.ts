/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ReportParameter {
  code: string;
  name: string;
  description: string;
  type: 'Activity' | 'CustomerUsage' | 'UserUsage';
  product: string;
  parametersExplanation?: string;
}

export interface ProductGroup {
  id: string;
  name: string;
  chineseName: string;
  icon: string;
  description: string;
  totalMetricsCount: number;
}

export const productGroups: ProductGroup[] = [
  {
    id: 'drive',
    name: 'Google Drive & Editors',
    chineseName: '雲端硬碟與編輯器',
    icon: 'HardDrive',
    description: '追蹤雲端硬碟檔案的建立、修改、瀏覽、下載、刪除，以及外部共用和儲存量指標。',
    totalMetricsCount: 124,
  },
  {
    id: 'gmail',
    name: 'Gmail & Email Flow',
    chineseName: 'Gmail 郵件收送',
    icon: 'Mail',
    description: '監控郵件發送量、接收量、垃圾郵件、傳輸層安全性協定 (TLS) 使用率及郵件派送狀態。',
    totalMetricsCount: 88,
  },
  {
    id: 'login',
    name: 'User Logins & Auth',
    chineseName: '使用者登入與驗證',
    icon: 'LogIn',
    description: '記錄成功與失敗的登入、登入方式 (如 2SV, SAML)、密碼修改、OAuth 權限授權等安全事件。',
    totalMetricsCount: 72,
  },
  {
    id: 'meet',
    name: 'Google Meet',
    chineseName: 'Google Meet 視訊會議',
    icon: 'Video',
    description: '統計會議數量、總時長、參與人數、畫面分享次數以及用戶加入與離開的時間點。',
    totalMetricsCount: 56,
  },
  {
    id: 'chat',
    name: 'Google Chat',
    chineseName: 'Google Chat 即時通訊',
    icon: 'MessageSquare',
    description: '追蹤即時訊息發送量、建立的聊天室數量、主動參與的用戶數等指標。',
    totalMetricsCount: 32,
  },
  {
    id: 'admin',
    name: 'Admin Audit Log',
    chineseName: '管理員審查記錄',
    icon: 'Shield',
    description: '完整記錄管理控制台中的操作，如新建帳戶、變更授權、設定組織單位 (OU) 或重設密碼。',
    totalMetricsCount: 95,
  },
  {
    id: 'calendar',
    name: 'Google Calendar',
    chineseName: 'Google 日曆',
    icon: 'Calendar',
    description: '監控活動建立、修改、刪除，以及日曆共享權限與邀請狀態變更。',
    totalMetricsCount: 42,
  },
  {
    id: 'classroom',
    name: 'Google Classroom',
    chineseName: 'Google 課堂',
    icon: 'GraduationCap',
    description: '適用於教育版，追蹤課程建立、學生加入、作業派發與師生互動數據。',
    totalMetricsCount: 38,
  },
  {
    id: 'device',
    name: 'Device & Chrome',
    chineseName: '裝置與 Chrome 管理',
    icon: 'Laptop',
    description: '記錄行動裝置 MDM 事件、Chrome 瀏覽器與 OS 版本、裝置抹除或安全性政策套用。',
    totalMetricsCount: 65,
  }
];

export const reportsDirectory: ReportParameter[] = [
  // Drive & Editors
  {
    product: 'drive',
    type: 'Activity',
    code: 'create',
    name: '建立檔案',
    description: '使用者在雲端硬碟中新建檔案或資料夾（包括上傳與複製）。',
  },
  {
    product: 'drive',
    type: 'Activity',
    code: 'edit',
    name: '編輯檔案',
    description: '使用者修改了檔案的內容（適用於 Docs, Sheets, Slides 或其他二進位檔案的覆蓋）。',
  },
  {
    product: 'drive',
    type: 'Activity',
    code: 'view',
    name: '瀏覽檔案',
    description: '使用者在瀏覽器中開啟或預覽了檔案（非常適合稽核敏感資料是否被不當檢視）。',
  },
  {
    product: 'drive',
    type: 'Activity',
    code: 'download',
    name: '下載檔案',
    description: '使用者將雲端硬碟檔案下載到本地裝置，或進行列印、複製。',
  },
  {
    product: 'drive',
    type: 'Activity',
    code: 'delete',
    name: '刪除檔案',
    description: '使用者將檔案移至垃圾桶或將其永久刪除。',
  },
  {
    product: 'drive',
    type: 'Activity',
    code: 'change_user_access_to_item',
    name: '變更檔案權限',
    description: '變更了檔案的共用設定（例如新增協作者、移除協作者或更改讀寫權限）。',
  },
  {
    product: 'drive',
    type: 'Activity',
    code: 'move',
    name: '移動檔案',
    description: '將檔案或資料夾移到不同的目錄、共用雲端硬碟，或移出共用硬碟。',
  },
  {
    product: 'drive',
    type: 'Activity',
    code: 'rename',
    name: '重新命名檔案',
    description: '修改了檔案或資料夾的名稱。',
  },
  {
    product: 'drive',
    type: 'CustomerUsage',
    code: 'drive:num_files',
    name: '全網域雲端硬碟檔案總數',
    description: '整個 Google Workspace 網域中目前存放的檔案與資料夾累計總數。',
  },
  {
    product: 'drive',
    type: 'CustomerUsage',
    code: 'drive:num_google_documents',
    name: 'Google 文件總數',
    description: '網域內目前建立的 Google Docs 文件總數量。',
  },
  {
    product: 'drive',
    type: 'CustomerUsage',
    code: 'drive:num_google_spreadsheets',
    name: 'Google 試算表總數',
    description: '網域內目前建立的 Google Sheets 試算表總數量。',
  },
  {
    product: 'drive',
    type: 'CustomerUsage',
    code: 'drive:num_google_presentations',
    name: 'Google 簡報總數',
    description: '網域內目前建立的 Google Slides 簡報總數量。',
  },
  {
    product: 'drive',
    type: 'CustomerUsage',
    code: 'drive:num_external_shares',
    name: '外部共享檔案總數',
    description: '網域內分享給外部網域或個人的檔案累計總數（資安關鍵指標）。',
  },
  {
    product: 'drive',
    type: 'CustomerUsage',
    code: 'drive:total_storage_in_bytes',
    name: '雲端硬碟已使用容量 (Bytes)',
    description: '整個組織在 Google Drive 中使用的總儲存空間（位元組）。',
  },
  {
    product: 'drive',
    type: 'UserUsage',
    code: 'drive:num_files_owned',
    name: '使用者擁有的檔案數量',
    description: '個別使用者帳戶名下擁有的雲端硬碟檔案與資料夾總數。',
  },
  {
    product: 'drive',
    type: 'UserUsage',
    code: 'drive:num_files_shared_externally',
    name: '使用者外部共用檔案數',
    description: '個別使用者將自己擁有的檔案分享給外部人員的數量，可用於評估資料外洩風險。',
  },
  {
    product: 'drive',
    type: 'UserUsage',
    code: 'drive:last_interaction_time',
    name: '使用者最後雲端操作時間',
    description: '該使用者最後一次在雲端硬碟進行互動、編輯、上傳或讀取檔案的時間戳記。',
  },

  // Gmail
  {
    product: 'gmail',
    type: 'CustomerUsage',
    code: 'gmail:num_emails_sent',
    name: '發送郵件總數',
    description: '整個組織在指定日期內發送的電子郵件總數量。',
  },
  {
    product: 'gmail',
    type: 'CustomerUsage',
    code: 'gmail:num_emails_received',
    name: '接收郵件總數',
    description: '整個組織在指定日期內收到的電子郵件總數量。',
  },
  {
    product: 'gmail',
    type: 'CustomerUsage',
    code: 'gmail:num_spam_emails_received',
    name: '收到的垃圾郵件總數',
    description: '被系統或使用者標記為垃圾郵件 (Spam) 的封數。',
  },
  {
    product: 'gmail',
    type: 'CustomerUsage',
    code: 'gmail:num_inbound_encrypted_emails',
    name: '已加密的外部來信數',
    description: '利用 TLS 安全通道加密接收的外部郵件數量。',
  },
  {
    product: 'gmail',
    type: 'CustomerUsage',
    code: 'gmail:num_outbound_encrypted_emails',
    name: '已加密的對外寄件數',
    description: '利用 TLS 安全通道加密發送至外部的郵件數量。',
  },
  {
    product: 'gmail',
    type: 'UserUsage',
    code: 'gmail:num_emails_sent',
    name: '個人發送郵件數',
    description: '個別使用者在統計當日所發送的郵件總封數。',
  },
  {
    product: 'gmail',
    type: 'UserUsage',
    code: 'gmail:num_emails_received',
    name: '個人接收郵件數',
    description: '個別使用者在統計當日所接收的郵件總封數。',
  },
  {
    product: 'gmail',
    type: 'UserUsage',
    code: 'gmail:last_interaction_time',
    name: '個人最後郵件操作時間',
    description: '使用者最後一次開啟 Gmail、發信或收信的活動時間。',
  },

  // Logins & Auth
  {
    product: 'login',
    type: 'Activity',
    code: 'login_success',
    name: '成功登入',
    description: '使用者成功輸入密碼並完成所有驗證登入 Google 帳戶。',
  },
  {
    product: 'login',
    type: 'Activity',
    code: 'login_failure',
    name: '登入失敗',
    description: '使用者登入失敗（如密碼錯誤、兩步驟驗證失敗等），資安威脅分析重要欄位。',
  },
  {
    product: 'login',
    type: 'Activity',
    code: 'logout',
    name: '登出活動',
    description: '使用者主動登出其 Google 帳戶或 Session 到期被強制登出。',
  },
  {
    product: 'login',
    type: 'Activity',
    code: 'login_verification',
    name: '登入安全性驗證',
    description: '當系統偵測到異常登入時，觸發要求使用者輸入輔助信箱、手機簡訊或點擊安全金鑰。',
  },
  {
    product: 'login',
    type: 'CustomerUsage',
    code: 'accounts:num_users_2sv_enrolled',
    name: '已啟用兩步驟驗證人數',
    description: '組織中已主動啟用兩步驟驗證 (2-Step Verification) 的使用者總人數。',
  },
  {
    product: 'login',
    type: 'CustomerUsage',
    code: 'accounts:num_users_2sv_enforced',
    name: '強制執行兩步驟驗證人數',
    description: '因管理員設定的安全原則，而被系統強制要求執行兩步驟驗證的用戶數。',
  },
  {
    product: 'login',
    type: 'CustomerUsage',
    code: 'accounts:num_authorized_apps',
    name: '獲授權的第三方應用程式數',
    description: '組織成員利用 Google 帳戶 OAuth 授權登入的第三方 App 總數量。',
  },
  {
    product: 'login',
    type: 'UserUsage',
    code: 'accounts:is_2sv_enrolled',
    name: '使用者是否啟用兩步驟驗證',
    description: '布林值，表示該特定使用者是否已開啟兩步驟驗證。',
  },
  {
    product: 'login',
    type: 'UserUsage',
    code: 'accounts:last_login_time',
    name: '使用者最後登入時間',
    description: '該使用者最近一次成功登入 Google 帳戶的日期與時間。',
  },
  {
    product: 'login',
    type: 'UserUsage',
    code: 'accounts:num_failed_logins',
    name: '使用者登入失敗次數',
    description: '特定使用者在過去 30 天內累計的登入失敗次數。',
  },

  // Google Meet
  {
    product: 'meet',
    type: 'Activity',
    code: 'join',
    name: '加入會議',
    description: '使用者加入一場視訊通話，記錄其會議代碼、姓名、加入時間與 IP。',
  },
  {
    product: 'meet',
    type: 'Activity',
    code: 'leave',
    name: '離開會議',
    description: '使用者退出視訊通話，並記錄通話時長、連線品質指標。',
  },
  {
    product: 'meet',
    type: 'Activity',
    code: 'screenshare_start',
    name: '開始分享畫面',
    description: '會議中某位參與者開始進行螢幕投影、簡報共用。',
  },
  {
    product: 'meet',
    type: 'Activity',
    code: 'recording_start',
    name: '開始會議錄影',
    description: '會議召集人或具備權限者點擊錄影，將視訊存檔至雲端硬碟。',
  },
  {
    product: 'meet',
    type: 'CustomerUsage',
    code: 'meet:num_meetings',
    name: '舉辦會議總場數',
    description: '組織成員在指定日期內發起並進行的 Google Meet 會議總數。',
  },
  {
    product: 'meet',
    type: 'CustomerUsage',
    code: 'meet:total_meeting_minutes',
    name: '會議總分鐘數',
    description: '當日所有會議時長相加的累計分鐘數。',
  },
  {
    product: 'meet',
    type: 'UserUsage',
    code: 'meet:num_meetings_joined',
    name: '使用者加入會議次數',
    description: '該使用者在當日累計加入過的不同 Meet 會議總場次。',
  },
  {
    product: 'meet',
    type: 'UserUsage',
    code: 'meet:total_meeting_minutes',
    name: '使用者參會總時長',
    description: '該使用者當日參與視訊會議的累計分鐘數。',
  },

  // Google Chat
  {
    product: 'chat',
    type: 'Activity',
    code: 'message_sent',
    name: '發送即時訊息',
    description: '使用者在 1對1 私訊、群組對話或聊天室中發送了訊息。',
  },
  {
    product: 'chat',
    type: 'Activity',
    code: 'space_created',
    name: '建立聊天室',
    description: '使用者新建了一個命名聊天室 (Space) 並設定其權限。',
  },
  {
    product: 'chat',
    type: 'CustomerUsage',
    code: 'chat:num_active_users',
    name: 'Chat 活躍用戶數',
    description: '在特定統計期間內，至少發送過一次 Chat 訊息的組織成員數。',
  },
  {
    product: 'chat',
    type: 'UserUsage',
    code: 'chat:num_messages_sent',
    name: '使用者發送訊息數',
    description: '使用者當天發送的 Chat 訊息總筆數。',
  },

  // Admin Audit Log
  {
    product: 'admin',
    type: 'Activity',
    code: 'create_user',
    name: '新建使用者帳戶',
    description: '管理員建立了新的員工/學生成員帳戶。',
  },
  {
    product: 'admin',
    type: 'Activity',
    code: 'delete_user',
    name: '刪除使用者帳戶',
    description: '管理員將某個帳戶從網域中刪除（此操作不可逆，屬關鍵稽核項目）。',
  },
  {
    product: 'admin',
    type: 'Activity',
    code: 'change_password',
    name: '重設密碼',
    description: '管理員在後台手動變更了使用者的密碼。',
  },
  {
    product: 'admin',
    type: 'Activity',
    code: 'assign_role',
    name: '指派管理員角色',
    description: '管理員賦予某個帳戶特殊特權（如超級管理員、帳單管理員、客服管理員）。',
  },
  {
    product: 'admin',
    type: 'Activity',
    code: 'change_license',
    name: '變更授權許可',
    description: '變更使用者的 Google Workspace 訂閱授權（例如升級至 Enterprise Plus）。',
  },
  {
    product: 'admin',
    type: 'Activity',
    code: 'change_ou',
    name: '變更組織單位 (OU)',
    description: '將使用者移到另一個組織單位，這會影響其適用的政策與 APP 存取權。',
  },

  // Google Calendar
  {
    product: 'calendar',
    type: 'Activity',
    code: 'create_event',
    name: '建立日曆活動',
    description: '使用者在日曆中建立了新行程、預約或會議。',
  },
  {
    product: 'calendar',
    type: 'Activity',
    code: 'modify_event',
    name: '修改日曆活動',
    description: '變更了會議的時間、地點、受邀人或說明欄位。',
  },
  {
    product: 'calendar',
    type: 'Activity',
    code: 'delete_event',
    name: '刪除日曆活動',
    description: '取消或刪除已排定的行程。',
  },
  {
    product: 'calendar',
    type: 'CustomerUsage',
    code: 'calendar:num_meetings_created',
    name: '建立的行程總數',
    description: '整個組織在指定日期內建立的 Calendar 行程總量。',
  },

  // Google Classroom
  {
    product: 'classroom',
    type: 'Activity',
    code: 'create_course',
    name: '建立課堂課程',
    description: '教師建立了新的 Classroom 虛擬課程。',
  },
  {
    product: 'classroom',
    type: 'Activity',
    code: 'add_user_to_course',
    name: '將使用者加入課程',
    description: '學生或共同教師加入或被邀請加入課程。',
  },
  {
    product: 'classroom',
    type: 'CustomerUsage',
    code: 'classroom:num_courses',
    name: '活躍課程總數',
    description: '網域內當前處於啟動狀態的課程總數。',
  },

  // Device & Chrome
  {
    product: 'device',
    type: 'Activity',
    code: 'device_register',
    name: '註冊新裝置',
    description: '使用者的行動裝置（iOS/Android）或 ChromeOS 首次註冊進組織 MDM 系統。',
  },
  {
    product: 'device',
    type: 'Activity',
    code: 'device_wipe_initiated',
    name: '啟動遠端裝置抹除',
    description: '管理員針對遺失或離職員工的裝置發送「清除企業資料」或「恢復原廠設定」指令。',
  },
  {
    product: 'device',
    type: 'CustomerUsage',
    code: 'device_management:num_managed_devices',
    name: '託管裝置總數',
    description: '組織中正在由 MDM (Mobile Device Management) 集中管轄的裝置數量。',
  }
];

export interface GASCodeTemplateOptions {
  endpointType: 'Activity' | 'CustomerUsage' | 'UserUsage';
  product: string;
  selectedParams: string[];
  dateRangeDays: number;
  userEmailFilter: string;
  sheetName: string;
}

export function generateGASCode(options: GASCodeTemplateOptions): string {
  const {
    endpointType,
    product,
    selectedParams,
    dateRangeDays,
    userEmailFilter,
    sheetName
  } = options;

  const escapedSheetName = sheetName ? sheetName.replace(/"/g, '\\"') : 'Workspace Report';
  const emailFilterStr = userEmailFilter ? userEmailFilter.trim() : 'all';

  if (endpointType === 'Activity') {
    // Activities template
    const selectedParamsJoined = selectedParams.length > 0 
      ? selectedParams.map(p => `"${p}"`).join(', ')
      : `"" // 留空表示抓取所有事件`;

    return `/**
 * Google Workspace Admin SDK Reports API - 活動稽核報表 (Activity Report)
 * 
 * 💡 使用前必要設定：
 * 1. 在 Google 試算表選單點擊「擴充功能」>「Apps Script」。
 * 2. 在左側「服務」點擊「+」，搜尋「Admin SDK API」並點擊「新增」(識別字請保持 "AdminReports")。
 * 3. 確保您的執行帳號具備「Google Workspace 超級管理員」權限或「報表檢視者」管理角色。
 * 
 * 產出欄位：時間戳記、電子郵件、IP位址、事件名稱、產品/應用程式、詳細參數
 */

function generateWorkspaceActivityReport() {
  var sheetName = "${escapedSheetName}";
  var applicationName = "${product}"; // 目標產品: ${product}
  var eventNameFilter = [${selectedParamsJoined}]; // 篩選特定事件 (若有多個，會跑迴圈或篩選)
  
  // 初始化試算表
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  } else {
    sheet.clear();
  }
  
  // 寫入標題列
  var headers = ["時間戳記 (UTC)", "使用者 Email", "IP 位址", "事件名稱", "應用程式", "詳細參數 JSON"];
  sheet.appendRow(headers);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#e8f0fe");
  
  // 計算時間區間 (回推 ${dateRangeDays} 天)
  var today = new Date();
  var pastDate = new Date(today.getTime() - (${dateRangeDays} * 24 * 60 * 60 * 1000));
  var startTimeStr = pastDate.toISOString(); // 格式: YYYY-MM-DDTHH:mm:ss.sssZ
  
  var pageToken = null;
  var rowData = [];
  var totalCount = 0;
  
  Logger.log("開始抓取自 " + startTimeStr + " 起的 " + applicationName + " 活動日誌...");
  
  do {
    try {
      // 構建 API 請求參數
      var optionalArgs = {
        startTime: startTimeStr,
        maxResults: 500,
        userKey: "${emailFilterStr === 'all' ? 'all' : emailFilterStr}"
      };
      
      if (pageToken) {
        optionalArgs.pageToken = pageToken;
      }
      
      // 如果選擇了特定的單一事件進行過濾
      if (eventNameFilter.length === 1 && eventNameFilter[0] !== "") {
        optionalArgs.eventName = eventNameFilter[0];
      }
      
      // 呼叫 Admin SDK Reports API (Activity.list)
      var response = AdminReports.Activities.list("${emailFilterStr === 'all' ? 'all' : emailFilterStr}", applicationName, optionalArgs);
      var items = response.items;
      
      if (items && items.length > 0) {
        for (var i = 0; i < items.length; i++) {
          var activity = items[i];
          var timestamp = activity.id.time;
          var actorEmail = activity.actor.email;
          var ipAddress = activity.ipAddress || "N/A";
          
          var events = activity.events;
          if (events && events.length > 0) {
            for (var j = 0; j < events.length; j++) {
              var event = events[j];
              var eventName = event.name;
              
              // 如果程式端有多個事件過濾，但在 API 端未過濾，我們在此處作 client-side 過濾
              if (eventNameFilter.length > 0 && eventNameFilter[0] !== "") {
                if (eventNameFilter.indexOf(eventName) === -1) {
                  continue; // 不在篩選名單中，跳過
                }
              }
              
              // 解析事件詳細參數
              var parametersMap = {};
              if (event.parameters) {
                for (var k = 0; k < event.parameters.length; k++) {
                  var p = event.parameters[k];
                  var val = p.value || p.multiValue || p.intValue || p.boolValue;
                  parametersMap[p.name] = val;
                }
              }
              
              rowData.push([
                timestamp,
                actorEmail,
                ipAddress,
                eventName,
                applicationName,
                JSON.stringify(parametersMap)
              ]);
              totalCount++;
            }
          }
        }
        
        // 批次寫入試算表以提升效能
        if (rowData.length >= 200) {
          sheet.getRange(sheet.getLastRow() + 1, 1, rowData.length, headers.length).setValues(rowData);
          rowData = []; // 清空快取
        }
      }
      
      pageToken = response.nextPageToken;
      
    } catch (err) {
      Logger.log("讀取資料時發生錯誤: " + err.toString());
      break;
    }
  } while (pageToken);
  
  // 寫入剩餘的資料
  if (rowData.length > 0) {
    sheet.getRange(sheet.getLastRow() + 1, 1, rowData.length, headers.length).setValues(rowData);
  }
  
  // 自動調整欄寬
  sheet.autoResizeColumns(1, headers.length);
  
  Logger.log("報表產出成功！共寫入 " + totalCount + " 筆事件紀錄。");
  SpreadsheetApp.getUi().alert("報表生成完畢！\\n共匯入 " + totalCount + " 筆 " + applicationName + " 的審查日誌。");
}
`;
  } else if (endpointType === 'CustomerUsage') {
    // Customer Usage template
    const metricsStr = selectedParams.length > 0
      ? selectedParams.join(',')
      : 'drive:num_files,gmail:num_emails_sent,meet:num_meetings'; // fallback

    return `/**
 * Google Workspace Admin SDK Reports API - 組織全網域使用指標報表 (Customer Usage Report)
 * 
 * 💡 使用前必要設定：
 * 1. 在 Google 試算表選單點擊「擴充功能」>「Apps Script」。
 * 2. 在左側「服務」點擊「+」，搜尋「Admin SDK API」並點擊「新增」(識別字請保持 "AdminReports")。
 * 3. 確保您的執行帳號具備「Google Workspace 超級管理員」權限或「報表檢視者」管理角色。
 * 
 * 產出欄位：報告日期、所選指標數值
 */

function generateCustomerUsageReport() {
  var sheetName = "${escapedSheetName}";
  
  // 要索取的指標清單 (逗號分隔)
  // 您選擇的產品: ${product}
  var metricsList = "${metricsStr}";
  
  // 初始化試算表
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  } else {
    sheet.clear();
  }
  
  // 解析指標轉換為表頭
  var metricKeys = metricsList.split(",");
  var headers = ["統計日期"];
  for (var i = 0; i < metricKeys.length; i++) {
    // 簡化欄位名稱顯示
    var shortHeader = metricKeys[i].replace("accounts:", "").replace("drive:", "").replace("gmail:", "").replace("meet:", "").replace("chat:", "");
    headers.push(metricKeys[i] + " (" + shortHeader + ")");
  }
  
  sheet.appendRow(headers);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#e6f4ea");
  
  // 由於 Usage Reports 是每日非即時統計 (通常有 2-3 天的延遲)，我們拉取過去 ${dateRangeDays} 天的歷史資料
  var today = new Date();
  var rowData = [];
  
  Logger.log("開始索取組織全域使用報告，指標：" + metricsList);
  
  for (var d = ${dateRangeDays}; d >= 2; d--) {
    var targetDate = new Date(today.getTime() - (d * 24 * 60 * 60 * 1000));
    // 格式化日期為 YYYY-MM-DD
    var dateString = Utilities.formatDate(targetDate, Session.getScriptTimeZone(), "yyyy-MM-dd");
    
    try {
      // 呼叫 Admin SDK Reports API (CustomerUsageReports.get)
      var response = AdminReports.CustomerUsageReports.get(dateString, {
        parameters: metricsList
      });
      
      var usageReports = response.usageReports;
      if (usageReports && usageReports.length > 0) {
        var report = usageReports[0];
        var row = [dateString];
        
        // 對齊指標順序填入數值
        var paramsMap = {};
        if (report.parameters) {
          for (var p = 0; p < report.parameters.length; p++) {
            var param = report.parameters[p];
            paramsMap[param.name] = param.stringValue || param.intValue || param.boolValue || param.datetimeValue || "0";
          }
        }
        
        for (var m = 0; m < metricKeys.length; m++) {
          row.push(paramsMap[metricKeys[m]] || "0");
        }
        
        rowData.push(row);
        Logger.log("成功取得日期 " + dateString + " 的數據。");
      }
    } catch (err) {
      // 指標資料可能在某些日期尚未生成 (尤其在週末或距今太近的時間點)，我們記錄日誌並跳過
      Logger.log("日期 " + dateString + " 尚無可用數據或發生錯誤: " + err.message);
    }
  }
  
  // 寫入試算表
  if (rowData.length > 0) {
    sheet.getRange(sheet.getLastRow() + 1, 1, rowData.length, headers.length).setValues(rowData);
    sheet.autoResizeColumns(1, headers.length);
    Logger.log("報表產出成功！共寫入 " + rowData.length + " 日的統計數據。");
    SpreadsheetApp.getUi().alert("報表生成完畢！\\n成功匯入 " + rowData.length + " 天的網域綜合使用指標。");
  } else {
    Logger.log("未取得任何日期的有效報告。");
    SpreadsheetApp.getUi().alert("抱歉！在指定時間範圍內未取得任何可用的統計數據。\\n\\n💡 提示：使用量報表通常有 48 小時的延遲，請調大天數或改天再試。");
  }
}
`;
  } else {
    // User Usage template
    const metricsStr = selectedParams.length > 0
      ? selectedParams.join(',')
      : 'drive:num_files_owned,accounts:last_login_time'; // fallback

    return `/**
 * Google Workspace Admin SDK Reports API - 成員帳戶使用量/安全性報表 (User Usage Report)
 * 
 * 💡 使用前必要設定：
 * 1. 在 Google 試算表選單點擊「擴充功能」>「Apps Script」。
 * 2. 在左側「服務」點擊「+」，搜尋「Admin SDK API」並點擊「新增」(識別字請保持 "AdminReports")。
 * 3. 確保您的執行帳號具備「Google Workspace 超級管理員」權限或「報表檢視者」管理角色。
 * 
 * 產出欄位：報告日期、使用者 Email、所選指標數值
 */

function generateUserUsageReport() {
  var sheetName = "${escapedSheetName}";
  
  // 要索取的指標清單 (逗號分隔)
  // 您選擇的產品: ${product}
  var metricsList = "${metricsStr}";
  
  // 初始化試算表
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  } else {
    sheet.clear();
  }
  
  // 表頭設定
  var metricKeys = metricsList.split(",");
  var headers = ["統計日期", "使用者 Email"];
  for (var i = 0; i < metricKeys.length; i++) {
    headers.push(metricKeys[i]);
  }
  
  sheet.appendRow(headers);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#fce8e6");
  
  // 成員使用量報表通常有 3 天的延遲，故我們預設抓取 3 天前的最新統計日期 (或指定日前)
  var today = new Date();
  var targetDate = new Date(today.getTime() - (${dateRangeDays} * 24 * 60 * 60 * 1000));
  var dateString = Utilities.formatDate(targetDate, Session.getScriptTimeZone(), "yyyy-MM-dd");
  
  Logger.log("開始拉取日期 " + dateString + " 的使用者使用量報告...");
  
  var pageToken = null;
  var rowData = [];
  var userCount = 0;
  
  do {
    try {
      var optionalArgs = {
        parameters: metricsList,
        maxResults: 200
      };
      
      if (pageToken) {
        optionalArgs.pageToken = pageToken;
      }
      
      // 呼叫 Admin SDK Reports API (UserUsageReports.get)
      // "all" 代表拉取全網域所有活躍使用者
      var response = AdminReports.UserUsageReports.get("${emailFilterStr === 'all' ? 'all' : emailFilterStr}", dateString, optionalArgs);
      var usageReports = response.usageReports;
      
      if (usageReports && usageReports.length > 0) {
        for (var i = 0; i < usageReports.length; i++) {
          var report = usageReports[i];
          var userEmail = report.entity.userEmail;
          
          var row = [dateString, userEmail];
          
          // 解析該使用者的指標
          var paramsMap = {};
          if (report.parameters) {
            for (var p = 0; p < report.parameters.length; p++) {
              var param = report.parameters[p];
              paramsMap[param.name] = param.stringValue || param.intValue || param.boolValue || param.datetimeValue || "0";
            }
          }
          
          for (var m = 0; m < metricKeys.length; m++) {
            row.push(paramsMap[metricKeys[m]] || "N/A");
          }
          
          rowData.push(row);
          userCount++;
        }
        
        // 批次寫入
        if (rowData.length >= 100) {
          sheet.getRange(sheet.getLastRow() + 1, 1, rowData.length, headers.length).setValues(rowData);
          rowData = [];
        }
      }
      
      pageToken = response.nextPageToken;
      
    } catch (err) {
      Logger.log("日期 " + dateString + " 的使用者報告讀取失敗: " + err.toString());
      break;
    }
  } while (pageToken);
  
  // 寫入剩餘
  if (rowData.length > 0) {
    sheet.getRange(sheet.getLastRow() + 1, 1, rowData.length, headers.length).setValues(rowData);
  }
  
  if (userCount > 0) {
    sheet.autoResizeColumns(1, headers.length);
    Logger.log("報表產出成功！共寫入 " + userCount + " 位使用者的數據。");
    SpreadsheetApp.getUi().alert("報表生成完畢！\\n最新統計日期: " + dateString + "\\n共取得 " + userCount + " 名成員的使用量/安全性數據。");
  } else {
    Logger.log("無可用數據。");
    SpreadsheetApp.getUi().alert("抱歉！指定日期 " + dateString + " 尚未生成使用者數據。\\n\\n💡 提示：使用者使用量報表通常有 3 天左右的延遲，請將時間範圍設大一些，或選擇更早的日期 (例如 4~5 天前)。");
  }
}
`;
  }
}
