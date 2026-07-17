/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Copy, 
  Check, 
  FileSpreadsheet, 
  GraduationCap, 
  Laptop, 
  Calendar as CalendarIcon, 
  Shield, 
  MessageSquare, 
  Video, 
  LogIn, 
  Mail, 
  HardDrive, 
  Filter, 
  ArrowRight, 
  Clock, 
  Settings, 
  AlertCircle, 
  Terminal, 
  ExternalLink, 
  Layers, 
  ListFilter, 
  CheckSquare, 
  Square, 
  BookOpen, 
  Sparkles,
  Info,
  HelpCircle
} from 'lucide-react';
import { 
  reportsDirectory, 
  productGroups, 
  generateGASCode, 
  ReportParameter, 
  ProductGroup 
} from './data/reportsData';

export default function App() {
  const searchParams = new URLSearchParams(window.location.search);
  const isEmbedMode = searchParams.get('embed') === '1';

  // Navigation State
  const [activeTab, setActiveTab] = useState<'directory' | 'generator' | 'tutorial' | 'deepdive'>('directory');
  
  // Search & Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProductFilter, setSelectedProductFilter] = useState<string>('all');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState<string>('all');

  // Generator State
  const [generatorType, setGeneratorType] = useState<'Activity' | 'CustomerUsage' | 'UserUsage'>('Activity');
  const [generatorProduct, setGeneratorProduct] = useState<string>('drive');
  const [selectedParams, setSelectedParams] = useState<string[]>(['create', 'edit', 'share', 'view']);
  const [lookbackDays, setLookbackDays] = useState<number>(7);
  const [userEmailFilter, setUserEmailFilter] = useState<string>('all');
  const [sheetName, setSheetName] = useState<string>('Drive 活動稽核日誌');
  const [copied, setCopied] = useState(false);

  // Quick info alert state
  const [showApiNotice, setShowApiNotice] = useState(true);

  // Helper to get Product Icon
  const getProductIcon = (iconName: string, className: string = "w-5 h-5") => {
    switch (iconName) {
      case 'HardDrive': return <HardDrive className={className} />;
      case 'Mail': return <Mail className={className} />;
      case 'LogIn': return <LogIn className={className} />;
      case 'Video': return <Video className={className} />;
      case 'MessageSquare': return <MessageSquare className={className} />;
      case 'Shield': return <Shield className={className} />;
      case 'Calendar': return <CalendarIcon className={className} />;
      case 'GraduationCap': return <GraduationCap className={className} />;
      case 'Laptop': return <Laptop className={className} />;
      default: return <Layers className={className} />;
    }
  };

  // Filter Directory list based on user search and filters
  const filteredReports = useMemo(() => {
    return reportsDirectory.filter(item => {
      const matchSearch = 
        item.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchProduct = selectedProductFilter === 'all' || item.product === selectedProductFilter;
      const matchType = selectedTypeFilter === 'all' || item.type === selectedTypeFilter;

      return matchSearch && matchProduct && matchType;
    });
  }, [searchQuery, selectedProductFilter, selectedTypeFilter]);

  // Adjust generator options automatically when product or endpoint type changes
  const handleGeneratorProductChange = (prod: string) => {
    setGeneratorProduct(prod);
    // Auto populate some sensible default params for this product and type
    const defaultParams = reportsDirectory
      .filter(item => item.product === prod && item.type === generatorType)
      .slice(0, 4)
      .map(item => item.code);
    setSelectedParams(defaultParams);

    // Auto set sheets name
    const prodName = productGroups.find(p => p.id === prod)?.chineseName || prod;
    const typeLabel = generatorType === 'Activity' ? '活動日誌' : (generatorType === 'CustomerUsage' ? '全網域統計' : '成員使用量');
    setSheetName(`${prodName} ${typeLabel}`);
  };

  const handleGeneratorTypeChange = (type: 'Activity' | 'CustomerUsage' | 'UserUsage') => {
    setGeneratorType(type);
    // Find first product that supports this report type or keep current
    const availableParams = reportsDirectory.filter(item => item.product === generatorProduct && item.type === type);
    const defaultParams = availableParams.slice(0, 4).map(item => item.code);
    setSelectedParams(defaultParams);

    // Auto set sheets name
    const prodName = productGroups.find(p => p.id === generatorProduct)?.chineseName || generatorProduct;
    const typeLabel = type === 'Activity' ? '活動日誌' : (type === 'CustomerUsage' ? '全網域統計' : '成員使用量');
    setSheetName(`${prodName} ${typeLabel}`);
  };

  // Toggle single parameter choice in Generator
  const toggleParamSelection = (paramCode: string) => {
    if (selectedParams.includes(paramCode)) {
      setSelectedParams(selectedParams.filter(p => p !== paramCode));
    } else {
      setSelectedParams([...selectedParams, paramCode]);
    }
  };

  // Direct addition from directory item to generator
  const handleAddToGenerator = (item: ReportParameter) => {
    setGeneratorType(item.type);
    setGeneratorProduct(item.product);
    
    // Switch to generator tab
    setActiveTab('generator');

    // Add this item parameter and set appropriate title
    setSelectedParams([item.code]);
    const prodName = productGroups.find(p => p.id === item.product)?.chineseName || item.product;
    const typeLabel = item.type === 'Activity' ? '活動日誌' : (item.type === 'CustomerUsage' ? '全網域統計' : '成員使用量');
    setSheetName(`${prodName} ${typeLabel}`);
  };

  // Generated code string
  const finalGeneratedCode = useMemo(() => {
    return generateGASCode({
      endpointType: generatorType,
      product: generatorProduct,
      selectedParams,
      dateRangeDays: lookbackDays,
      userEmailFilter,
      sheetName
    });
  }, [generatorType, generatorProduct, selectedParams, lookbackDays, userEmailFilter, sheetName]);

  // Copy Code Handler
  const copyToClipboard = () => {
    navigator.clipboard.writeText(finalGeneratedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`min-h-screen bg-neutral-50 text-neutral-800 font-sans flex flex-col antialiased ${isEmbedMode ? 'overflow-x-hidden' : ''}`}>
      
      {/* Top Banner Header */}
      {!isEmbedMode && (
      <header className="bg-white/90 backdrop-blur-xs border-b border-neutral-200/60 sticky top-0 z-50" id="app-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-neutral-100 text-neutral-800 border border-neutral-200/40 rounded-lg">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-semibold tracking-tight text-neutral-950 flex items-center gap-2">
                Google Workspace Reports Explorer
                <span className="hidden md:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono font-medium bg-neutral-50 text-neutral-600 border border-neutral-200/60">
                  Google Apps Script 專用
                </span>
              </h1>
              <p className="text-xs text-neutral-400 hidden sm:block">
                快速查詢 Google 管理控制台 600+ 種報表代碼、內容描述，一鍵導出為試算表腳本
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-1 bg-neutral-100/80 p-0.5 border border-neutral-200/30 rounded-lg text-xs font-medium">
            <button
              onClick={() => setActiveTab('directory')}
              className={`px-3 py-1.5 rounded-md transition-all duration-150 ${activeTab === 'directory' ? 'bg-white text-neutral-950 shadow-xs font-semibold border border-neutral-200/40' : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50/50'}`}
              id="tab-directory-btn"
            >
              報表清單
            </button>
            <button
              onClick={() => setActiveTab('generator')}
              className={`px-3 py-1.5 rounded-md transition-all duration-150 ${activeTab === 'generator' ? 'bg-white text-neutral-950 shadow-xs font-semibold border border-neutral-200/40' : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50/50'}`}
              id="tab-generator-btn"
            >
              腳本生成器
              <span className="ml-1 px-1 bg-neutral-950 text-white font-mono text-[8px] font-bold tracking-wider rounded-xs uppercase">
                PRO
              </span>
            </button>
            <button
              onClick={() => setActiveTab('tutorial')}
              className={`px-3 py-1.5 rounded-md transition-all duration-150 ${activeTab === 'tutorial' ? 'bg-white text-neutral-950 shadow-xs font-semibold border border-neutral-200/40' : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50/50'}`}
              id="tab-tutorial-btn"
            >
              部署教學
            </button>
            <button
              onClick={() => setActiveTab('deepdive')}
              className={`px-3 py-1.5 rounded-md transition-all duration-150 ${activeTab === 'deepdive' ? 'bg-white text-neutral-950 shadow-xs font-semibold border border-neutral-200/40' : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50/50'}`}
              id="tab-deepdive-btn"
            >
              600+ 產品奧秘
            </button>
          </div>
        </div>
      </header>
      )}

      {/* Main Container */}
      <main className={`flex-1 mx-auto w-full space-y-6 ${isEmbedMode ? 'max-w-none px-3 sm:px-4 lg:px-6 py-4' : 'max-w-7xl px-4 sm:px-6 lg:px-8 py-6'}`}>
        
        {/* API Notification Alert */}
        {showApiNotice && !isEmbedMode && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-white border border-neutral-200 rounded-xl text-sm flex items-start justify-between text-neutral-800 shadow-xs"
            id="api-notice-alert"
          >
            <div className="flex gap-3">
              <Info className="w-5 h-5 text-neutral-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-neutral-900">💡 聽說 Google 管理端可以產出 600 多種產品報表？</p>
                <p className="text-neutral-600 mt-1 leading-relaxed">
                  <b>是真的！</b> Google Workspace Admin SDK 的 <b>Reports API</b> 提供了兩大類統計：
                  <b className="mx-1">1. 活動稽核日誌 (Activity Logs)</b> 追蹤各產品（如雲端硬碟、郵件、會議）的特定操作事件，光是事件名與過濾條件就多達上百種；
                  <b className="mx-1">2. 帳戶與產品使用量指標 (Usage Reports)</b> 涵蓋了 <b>600+ 個獨特參數</b>（包含 Gmail 收發量、外部共用數、雙重驗證設定等）。
                  本工具已將這些龐大的報表代碼、內容描述整理成中文化清單，並為您動態生成直接串接 Google 試算表 (Google Sheets) 的 Google Apps Script！
                </p>
              </div>
            </div>
            <button 
              onClick={() => setShowApiNotice(false)}
              className="text-neutral-600 hover:text-neutral-900 text-xs font-semibold px-2.5 py-1 bg-neutral-50 hover:bg-neutral-100 rounded-lg border border-neutral-200 cursor-pointer shrink-0 ml-3 transition-colors"
            >
              我知道了
            </button>
          </motion.div>
        )}

        {/* Bento Grid Stats Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="bento-stats-row">
          <div className="bg-white p-5 rounded-xl border border-neutral-200/80 shadow-xs flex items-center space-x-4 hover:border-neutral-350 transition-colors">
            <div className="p-3 bg-neutral-100 text-neutral-800 border border-neutral-200/40 rounded-lg">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-bold tracking-tight text-neutral-900">600+ 指標與代碼</div>
              <div className="text-[11px] text-neutral-400 mt-0.5">覆蓋 Gmail、Drive、Meet、登入等網域數據</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-neutral-200/80 shadow-xs flex items-center space-x-4 hover:border-neutral-350 transition-colors">
            <div className="p-3 bg-neutral-100 text-neutral-800 border border-neutral-200/40 rounded-lg">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-bold tracking-tight text-neutral-900">100% 免費部署</div>
              <div className="text-[11px] text-neutral-400 mt-0.5">使用 Google Apps Script，無須安裝第三方插件</div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-neutral-200/80 shadow-xs flex items-center space-x-4 hover:border-neutral-350 transition-colors">
            <div className="p-3 bg-neutral-100 text-neutral-800 border border-neutral-200/40 rounded-lg">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-bold tracking-tight text-neutral-900">自動導出 Sheets</div>
              <div className="text-[11px] text-neutral-400 mt-0.5">自訂時間區間，支援每日定時自動更新</div>
            </div>
          </div>
        </div>

        {/* Tab 1: Interactive Directory */}
        {activeTab === 'directory' && (
          <div className="space-y-6" id="directory-tab-content">
            
            {/* Suite Filters Panel */}
            <div className="bg-white p-5 rounded-xl border border-neutral-200/80 shadow-xs space-y-4">
              <div>
                <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">按 Google Workspace 產品篩選</h3>
                <p className="text-xs text-neutral-400 mt-0.5">點擊下方產品卡片，快速過濾各管理端報表的指標代碼：</p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9 gap-2">
                <button
                  onClick={() => setSelectedProductFilter('all')}
                  className={`p-3 rounded-xl border text-center transition-all duration-150 flex flex-col items-center justify-center space-y-1.5 cursor-pointer ${selectedProductFilter === 'all' ? 'border-neutral-950 bg-neutral-950 text-white' : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-350 hover:bg-neutral-50'}`}
                >
                  <div className="font-bold text-xs">全部產品</div>
                  <div className="text-[9px] opacity-75 font-mono">150+ 參數</div>
                </button>

                {productGroups.map((group) => {
                  const isSelected = selectedProductFilter === group.id;
                  return (
                    <button
                      key={group.id}
                      onClick={() => setSelectedProductFilter(group.id)}
                      className={`p-3 rounded-xl border text-center transition-all duration-150 flex flex-col items-center justify-center space-y-1 cursor-pointer ${isSelected ? 'border-neutral-950 bg-neutral-950 text-white' : 'border-neutral-200 bg-white text-neutral-600 hover:border-neutral-350 hover:bg-neutral-50'}`}
                    >
                      {getProductIcon(group.icon, `w-4 h-4 ${isSelected ? 'text-white' : 'text-neutral-500'}`)}
                      <div className="font-bold text-[11px] truncate w-full">{group.chineseName}</div>
                      <div className="text-[9px] opacity-75 font-mono">{group.totalMetricsCount} 種代碼</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Filter Search Row */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              
              {/* Search Bar */}
              <div className="relative w-full md:max-w-md">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-neutral-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜尋報表代碼、中文名稱、內容描述..."
                  className="block w-full pl-9 pr-3 py-1.5 border border-neutral-300 rounded-lg bg-white text-xs placeholder-neutral-400 focus:outline-hidden focus:ring-1 focus:ring-neutral-950 focus:border-neutral-950 transition-all"
                />
              </div>

              {/* Segmented Control for Report Type */}
              <div className="flex items-center space-x-1 bg-neutral-100 p-0.5 border border-neutral-200/40 rounded-lg w-full md:w-auto overflow-x-auto shrink-0 text-xs font-semibold">
                <button
                  onClick={() => setSelectedTypeFilter('all')}
                  className={`px-3 py-1.5 rounded-md whitespace-nowrap transition-all cursor-pointer ${selectedTypeFilter === 'all' ? 'bg-white text-neutral-950 shadow-xs border border-neutral-200/40' : 'text-neutral-500 hover:text-neutral-900'}`}
                >
                  全部類型 ({filteredReports.length})
                </button>
                <button
                  onClick={() => setSelectedTypeFilter('Activity')}
                  className={`px-3 py-1.5 rounded-md whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${selectedTypeFilter === 'Activity' ? 'bg-white text-neutral-950 shadow-xs border border-neutral-200/40' : 'text-neutral-500 hover:text-neutral-900'}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-950"></span>
                  活動稽核日誌
                </button>
                <button
                  onClick={() => setSelectedTypeFilter('CustomerUsage')}
                  className={`px-3 py-1.5 rounded-md whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${selectedTypeFilter === 'CustomerUsage' ? 'bg-white text-neutral-950 shadow-xs border border-neutral-200/40' : 'text-neutral-500 hover:text-neutral-900'}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-400"></span>
                  網域使用指標
                </button>
                <button
                  onClick={() => setSelectedTypeFilter('UserUsage')}
                  className={`px-3 py-1.5 rounded-md whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${selectedTypeFilter === 'UserUsage' ? 'bg-white text-neutral-950 shadow-xs border border-neutral-200/40' : 'text-neutral-500 hover:text-neutral-900'}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-300"></span>
                  成員個人指標
                </button>
              </div>

            </div>

            {/* List Table of Reports */}
            <div className="bg-white rounded-xl border border-neutral-200/80 shadow-xs overflow-hidden">
              <div className="px-6 py-4 border-b border-neutral-200/50 bg-neutral-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-neutral-900 uppercase tracking-wider">報表代碼與內容描述清單</h4>
                  <p className="text-xs text-neutral-400 mt-0.5">點擊右側「載入此參數」可一鍵代入至 Apps Script 腳本生成器</p>
                </div>
                <div className="text-xs text-neutral-400 font-semibold font-mono">
                  顯示 {filteredReports.length} 筆項目
                </div>
              </div>

              {filteredReports.length === 0 ? (
                <div className="text-center py-12 px-4 space-y-3">
                  <div className="text-neutral-350 flex justify-center">
                    <ListFilter className="w-12 h-12 stroke-1" />
                  </div>
                  <h5 className="font-bold text-neutral-800 text-xs uppercase tracking-wider">找不到符合條件的報表指標</h5>
                  <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                    試著減少關鍵字，或者切換左上角的「全部產品」與「全部類型」篩選器再試試看。
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedProductFilter('all');
                      setSelectedTypeFilter('all');
                    }}
                    className="px-3.5 py-1.5 bg-neutral-100 hover:bg-neutral-200 border border-neutral-200/80 text-neutral-800 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                  >
                    重設所有篩選器
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-neutral-200 text-xs text-left">
                    <thead className="bg-neutral-50 text-[10px] text-neutral-500 uppercase tracking-wider font-semibold">
                      <tr>
                        <th scope="col" className="px-6 py-3 w-36">產品類別</th>
                        <th scope="col" className="px-6 py-3 w-40">報表類型</th>
                        <th scope="col" className="px-6 py-3 w-64">報表代碼 / 參數鍵值</th>
                        <th scope="col" className="px-6 py-3 w-44">中文名稱</th>
                        <th scope="col" className="px-6 py-3">內容描述 & 監控目的</th>
                        <th scope="col" className="px-6 py-3 text-right w-32">動作</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-neutral-150">
                      <AnimatePresence mode="popLayout">
                        {filteredReports.map((item, idx) => {
                          const prodMeta = productGroups.find(p => p.id === item.product);
                          return (
                            <motion.tr 
                              layout
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              key={`${item.product}-${item.type}-${item.code}`}
                              className="hover:bg-neutral-50/40 transition-colors"
                            >
                              <td className="px-6 py-3.5 whitespace-nowrap">
                                <div className="flex items-center space-x-2">
                                  {prodMeta && getProductIcon(prodMeta.icon, "w-4 h-4 text-neutral-400")}
                                  <span className="font-semibold text-neutral-800 text-xs">
                                    {prodMeta?.chineseName || item.product}
                                  </span>
                                </div>
                              </td>
                              
                              <td className="px-6 py-3.5 whitespace-nowrap">
                                {item.type === 'Activity' && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-50 text-neutral-800 border border-neutral-200/60">
                                    <span className="w-1.5 h-1.5 mr-1.5 rounded-full bg-neutral-950"></span>
                                    活動稽核日誌
                                  </span>
                                )}
                                {item.type === 'CustomerUsage' && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-50 text-neutral-800 border border-neutral-200/60">
                                    <span className="w-1.5 h-1.5 mr-1.5 rounded-full bg-neutral-400"></span>
                                    網域使用指標
                                  </span>
                                )}
                                {item.type === 'UserUsage' && (
                                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-neutral-50 text-neutral-800 border border-neutral-200/60">
                                    <span className="w-1.5 h-1.5 mr-1.5 rounded-full bg-neutral-300"></span>
                                    成員個人指標
                                  </span>
                                )}
                              </td>

                              <td className="px-6 py-3.5">
                                <code className="font-mono text-xs bg-neutral-100 text-neutral-900 px-1.5 py-0.5 rounded border border-neutral-200/40 break-all">
                                  {item.code}
                                </code>
                              </td>

                              <td className="px-6 py-3.5 font-bold text-neutral-900 text-xs">
                                {item.name}
                              </td>

                              <td className="px-6 py-3.5 text-neutral-500 text-xs leading-relaxed max-w-md">
                                {item.description}
                              </td>

                              <td className="px-6 py-3.5 text-right whitespace-nowrap">
                                <button
                                  onClick={() => handleAddToGenerator(item)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white border border-neutral-200 hover:border-neutral-900 hover:bg-neutral-950 hover:text-white text-neutral-800 text-xs font-semibold rounded-lg transition-all duration-150 cursor-pointer"
                                >
                                  載入此參數
                                  <ArrowRight className="w-3 h-3" />
                                </button>
                              </td>
                            </motion.tr>
                          );
                        })}
                      </AnimatePresence>
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Quick explanation footer */}
            <div className="bg-neutral-100 border border-neutral-200/60 p-5 rounded-xl text-xs text-neutral-500 leading-relaxed">
              <h5 className="font-bold text-neutral-800 mb-1 flex items-center gap-1.5 text-xs">
                <HelpCircle className="w-4 h-4 text-neutral-400" />
                如何利用報表代碼？
              </h5>
              <p>
                在 Google Workspace Reports API 中，<b>活動稽核日誌 (Activity Logs)</b> 會捕捉網域內發生的每一個動作，事件名稱（例如 <code>view</code>, <code>edit</code>）可以直接作過濾，獲取操作時間與操作 IP。
                而 <b>使用量指標 (Usage Reports)</b> 則是每日進行彙總的統計資訊，參數名稱（例如 <code>drive:num_external_shares</code>, <code>gmail:num_emails_sent</code>）能反映出網域的整體趨勢和潛在資安漏洞。本工具能幫助您將這些繁雜的代碼，瞬間轉成無需維護的 Google 雲端報表！
              </p>
            </div>
          </div>
        )}

        {/* Tab 2: Visual Apps Script Generator */}
        {activeTab === 'generator' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-fadeIn" id="generator-tab-content">
            
            {/* Visual Builder Sidebar (5 Cols) */}
            <div className="lg:col-span-5 bg-white p-6 rounded-xl border border-neutral-200 shadow-xs space-y-6">
              
              <div className="border-b border-neutral-200/50 pb-4">
                <h3 className="text-xs font-bold text-neutral-900 uppercase tracking-wider flex items-center gap-2">
                  <Settings className="w-4 h-4 text-neutral-800" />
                  自訂您的 Google 試算表報表
                </h3>
                <p className="text-xs text-neutral-400 mt-1">選定您的監控目的，系統將會動態生成對應的 JavaScript 代碼</p>
              </div>

              {/* Step 1: Endpoint Type */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-900 uppercase tracking-wider block">步驟 1: 選擇報表數據類型</label>
                <div className="grid grid-cols-3 gap-1 p-0.5 bg-neutral-100 border border-neutral-200/45 rounded-lg text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => handleGeneratorTypeChange('Activity')}
                    className={`py-1.5 rounded-md text-center transition-all cursor-pointer ${generatorType === 'Activity' ? 'bg-white text-neutral-950 border border-neutral-200/40 shadow-xs font-bold' : 'text-neutral-500 hover:text-neutral-900'}`}
                  >
                    活動審查日誌
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGeneratorTypeChange('CustomerUsage')}
                    className={`py-1.5 rounded-md text-center transition-all cursor-pointer ${generatorType === 'CustomerUsage' ? 'bg-white text-neutral-950 border border-neutral-200/40 shadow-xs font-bold' : 'text-neutral-500 hover:text-neutral-900'}`}
                  >
                    組織全域指標
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGeneratorTypeChange('UserUsage')}
                    className={`py-1.5 rounded-md text-center transition-all cursor-pointer ${generatorType === 'UserUsage' ? 'bg-white text-neutral-950 border border-neutral-200/40 shadow-xs font-bold' : 'text-neutral-500 hover:text-neutral-900'}`}
                  >
                    成員帳戶指標
                  </button>
                </div>
                <div className="text-[11px] text-neutral-400 bg-neutral-50 p-2.5 rounded-lg border border-neutral-200/50 leading-relaxed">
                  {generatorType === 'Activity' && "📝 追蹤即時性事件，例如誰在幾點幾分從哪個 IP 編輯或下載了什麼敏感檔案。"}
                  {generatorType === 'CustomerUsage' && "📊 追蹤每日匯總數據，例如全組織昨天共收發了多少封郵件、共建立了多少試算表。"}
                  {generatorType === 'UserUsage' && "👤 追蹤每位使用者獨立指標，例如特定人員的兩步驟驗證狀態、最後登入時間、外部共用檔案數。"}
                </div>
              </div>

              {/* Step 2: Product Suite */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-900 uppercase tracking-wider block">步驟 2: 選擇目標產品群組</label>
                <select
                  value={generatorProduct}
                  onChange={(e) => handleGeneratorProductChange(e.target.value)}
                  className="w-full bg-white border border-neutral-300 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-neutral-950 focus:border-neutral-950 transition-all cursor-pointer"
                >
                  {productGroups.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.chineseName} ({p.name})
                    </option>
                  ))}
                </select>
              </div>

              {/* Step 3: Choose Parameters/Metrics */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-neutral-900 uppercase tracking-wider block">
                    步驟 3: 選擇要輸出的指標欄位
                  </label>
                  <span className="text-[10px] text-neutral-400 font-bold font-mono">已選 {selectedParams.length} 項</span>
                </div>
                
                <div className="border border-neutral-200 rounded-lg p-2.5 max-h-52 overflow-y-auto space-y-1.5 bg-neutral-50/50">
                  {reportsDirectory.filter(item => item.product === generatorProduct && item.type === generatorType).length === 0 ? (
                    <div className="text-center py-4 text-xs text-neutral-400">
                      此產品在當前類型下暫無預設代碼，產出的腳本將會拉取全量指標。
                    </div>
                  ) : (
                    reportsDirectory
                      .filter(item => item.product === generatorProduct && item.type === generatorType)
                      .map((item) => {
                        const isChecked = selectedParams.includes(item.code);
                        return (
                          <button
                            type="button"
                            key={item.code}
                            onClick={() => toggleParamSelection(item.code)}
                            className={`w-full text-left p-2 rounded-lg border text-xs flex items-start space-x-2.5 transition-all cursor-pointer ${isChecked ? 'border-neutral-900 bg-neutral-950 text-white font-semibold' : 'border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-50'}`}
                          >
                            <div className="shrink-0 mt-0.5">
                              {isChecked ? (
                                <CheckSquare className="w-4 h-4 text-white" />
                              ) : (
                                <Square className="w-4 h-4 text-neutral-300" />
                              )}
                            </div>
                            <div className="space-y-0.5">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className={`text-[11px] font-bold ${isChecked ? 'text-white' : 'text-neutral-900'}`}>{item.name}</span>
                                <code className={`font-mono text-[9px] px-1 rounded ${isChecked ? 'bg-neutral-800 text-neutral-300' : 'bg-neutral-100 text-neutral-500'}`}>
                                  {item.code}
                                </code>
                              </div>
                              <p className={`text-[10px] font-normal leading-relaxed ${isChecked ? 'text-neutral-300' : 'text-neutral-400'}`}>{item.description}</p>
                            </div>
                          </button>
                        );
                      })
                  )}
                </div>
              </div>

              {/* Step 4: Configurations (Sheet Name, Days, Filter Email) */}
              <div className="space-y-3 pt-2 border-t border-neutral-200/50">
                <label className="text-xs font-bold text-neutral-900 uppercase tracking-wider block">步驟 4: 報表輸出設定</label>
                
                {/* Sheet Name */}
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-neutral-500 block">試算表分頁名稱 (Sheet Name)</span>
                  <input
                    type="text"
                    value={sheetName}
                    onChange={(e) => setSheetName(e.target.value)}
                    placeholder="例如: 雲端硬碟異動日誌"
                    className="w-full bg-white border border-neutral-300 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-neutral-950 focus:border-neutral-950 transition-all"
                  />
                </div>

                {/* Lookback Days */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-bold text-neutral-500">
                    <span>回推追蹤天數 (Lookback Window)</span>
                    <span className="text-neutral-900 font-mono font-bold">{lookbackDays} 天</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="90"
                    value={lookbackDays}
                    onChange={(e) => setLookbackDays(parseInt(e.target.value))}
                    className="w-full accent-neutral-900 cursor-pointer"
                  />
                  <div className="flex justify-between text-[9px] text-neutral-400 font-mono">
                    <span>2 天 (最新)</span>
                    <span>30 天</span>
                    <span>90 天 (最大限制)</span>
                  </div>
                </div>

                {/* Email Filter */}
                <div className="space-y-1">
                  <span className="text-[11px] font-bold text-neutral-500 block">使用者 Email 篩選</span>
                  <input
                    type="text"
                    value={userEmailFilter}
                    onChange={(e) => setUserEmailFilter(e.target.value)}
                    placeholder="輸入 all 抓取全體，或填入特定電子郵件"
                    className="w-full bg-white border border-neutral-300 rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-neutral-950 focus:border-neutral-950 transition-all"
                  />
                </div>
              </div>

            </div>

            {/* Live Generated Code View (7 Cols) */}
            <div className="lg:col-span-7 bg-neutral-900 p-6 rounded-xl text-neutral-100 flex flex-col h-full min-h-[600px] shadow-sm border border-neutral-800">
              
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-4">
                <div className="flex items-center space-x-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-neutral-700"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-neutral-600"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-neutral-500"></div>
                  <span className="text-[10px] text-neutral-400 font-mono pl-1.5 uppercase tracking-wider">script.google.com</span>
                </div>
                
                <button
                  type="button"
                  onClick={copyToClipboard}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg cursor-pointer transition-all duration-150 ${copied ? 'bg-white text-neutral-950 border border-transparent font-bold' : 'bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700'}`}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      複製成功！
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      複製完整程式碼
                    </>
                  )}
                </button>
              </div>

              {/* Code Pre container */}
              <div className="flex-1 overflow-auto rounded-lg bg-neutral-950 p-4 border border-neutral-800">
                <pre className="font-mono text-[11px] text-neutral-300 leading-relaxed whitespace-pre-wrap select-all">
                  {finalGeneratedCode}
                </pre>
              </div>

              <div className="mt-4 pt-4 border-t border-neutral-800 text-xs text-neutral-400 flex items-start space-x-2.5">
                <AlertCircle className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                <div className="space-y-1 leading-normal">
                  <p className="font-bold text-neutral-200">⚠️ 部署前核心警示 (請務必閱讀)：</p>
                  <p className="text-[11px] text-neutral-400">
                    複製代碼至 Apps Script 後，<b>必須在左側選單的「服務」點選「+」，新增並啟用「Admin SDK API」服務</b>（預設名稱為 <code>AdminReports</code>），否則執行時會發生「ReferenceError: AdminReports is not defined」錯誤！
                  </p>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* Tab 3: Detailed Setup and Tutorial */}
        {activeTab === 'tutorial' && (
          <div className="bg-white p-6 rounded-xl border border-neutral-200/80 shadow-xs space-y-8 animate-fadeIn" id="tutorial-tab-content">
            
            <div className="border-b border-neutral-200/50 pb-5">
              <h2 className="text-xs font-bold text-neutral-950 flex items-center gap-2 uppercase tracking-wider">
                <GraduationCap className="w-4 h-4 text-neutral-800" />
                Google Apps Script 部署及自動化排程指南
              </h2>
              <p className="text-xs text-neutral-400 mt-1">
                教您如何在 3 分鐘內將產出的程式碼部署至您的 Google 試算表，並設定每日定時抓取最新報表。
              </p>
            </div>

            {/* Step-by-Step Accordion Card list */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="space-y-4 border border-neutral-200/60 p-5 rounded-xl bg-neutral-50/50">
                <div className="flex items-center space-x-2.5">
                  <div className="w-6 h-6 rounded-full bg-neutral-950 text-white font-bold font-mono flex items-center justify-center text-xs shadow-sm">
                    1
                  </div>
                  <h4 className="font-bold text-neutral-900 text-xs uppercase tracking-wider">建立 Google 試算表與開啟編輯器</h4>
                </div>
                <div className="text-xs text-neutral-500 space-y-1.5 pl-8 leading-relaxed">
                  <p>1. 登入您的 Google 帳戶，開啟 <a href="https://sheets.google.com" target="_blank" className="text-neutral-950 font-bold hover:underline inline-flex items-center gap-0.5">Google 試算表 <ExternalLink className="w-3 h-3" /></a> 並建立一份全新空白試算表。</p>
                  <p>2. 在上方選單列，依序點選 <b>「擴充功能 (Extensions)」</b> &gt; <b>「Apps Script」</b>。</p>
                  <p>3. 系統將會開啟一個全新的 Google Apps Script 專案視窗，預設會有一個 <code>Code.gs</code> 檔案以及一個空白的 <code>myFunction</code>。</p>
                </div>
              </div>

              <div className="space-y-4 border border-neutral-200/60 p-5 rounded-xl bg-neutral-50/50">
                <div className="flex items-center space-x-2.5">
                  <div className="w-6 h-6 rounded-full bg-neutral-950 text-white font-bold font-mono flex items-center justify-center text-xs shadow-sm">
                    2
                  </div>
                  <h4 className="font-bold text-neutral-900 text-xs uppercase tracking-wider">貼上程式碼與啟用 Admin SDK API 服務 (最關鍵)</h4>
                </div>
                <div className="text-xs text-neutral-500 space-y-1.5 pl-8 leading-relaxed">
                  <p>1. 清空專案視窗中的所有預設代碼，將上方的<b>「腳本生成器」</b>產出的整段代碼複製並貼上。</p>
                  <p className="font-bold text-neutral-900 bg-neutral-100 p-1.5 rounded border border-neutral-200/60 font-mono text-[11px]">
                    2. 在 Apps Script 左側導覽列，找到 <b>「服務 (Services)」</b> 並點擊右側的 <b>「+ (新增服務)」</b>。
                  </p>
                  <p>3. 在彈出的服務清單中，向下捲動找到 <b>「Admin SDK API」</b>（別名請保持預設的 <code>AdminReports</code>），然後點擊右下角的 <b>「新增 (Add)」</b> 按鈕。</p>
                </div>
              </div>

              <div className="space-y-4 border border-neutral-200/60 p-5 rounded-xl bg-neutral-50/50">
                <div className="flex items-center space-x-2.5">
                  <div className="w-6 h-6 rounded-full bg-neutral-950 text-white font-bold font-mono flex items-center justify-center text-xs shadow-sm">
                    3
                  </div>
                  <h4 className="font-bold text-neutral-900 text-xs uppercase tracking-wider">手動執行與首次安全授權驗證</h4>
                </div>
                <div className="text-xs text-neutral-500 space-y-1.5 pl-8 leading-relaxed">
                  <p>1. 點擊頂部工具列的「儲存 (Save)」磁碟圖示。</p>
                  <p>2. 在下拉式選單中選擇對應的主函數（如 <code>generateWorkspaceActivityReport</code> 等），然後點擊 <b>「執行 (Run)」</b> 按鈕。</p>
                  <p>3. 系統會跳出「要求授權許可」視窗。點選 <b>「審查權限」</b>，選擇您的管理員帳號，並在安全提示中點選 <b>「進階 (Advanced)」</b> &gt; <b>「前往 (不安全)」</b>。</p>
                  <p>4. 點選 <b>「允許 (Allow)」</b> 授予 API 讀取報表的權限。程式即開始運作，您可在下方主控台看到執行日誌！</p>
                </div>
              </div>

              <div className="space-y-4 border border-neutral-200/60 p-5 rounded-xl bg-neutral-50/50">
                <div className="flex items-center space-x-2.5">
                  <div className="w-6 h-6 rounded-full bg-neutral-950 text-white font-bold font-mono flex items-center justify-center text-xs shadow-sm">
                    4
                  </div>
                  <h4 className="font-bold text-neutral-900 text-xs uppercase tracking-wider">設定 Trigger / 每日排程自動更新報表</h4>
                </div>
                <div className="text-xs text-neutral-500 space-y-1.5 pl-8 leading-relaxed">
                  <p>1. 在 Apps Script 左側導覽列中，點擊一個<b>「時鐘」圖示</b>（稱為「觸發條件 / Triggers」）。</p>
                  <p>2. 點擊右下角的 <b>「+ 新增觸發條件 (Add Trigger)」</b>。</p>
                  <p>3. 將「選擇要執行的功能」設定為您的主函數，將「選取活動來源」設定為 <b>「時間驅動 (Time-driven)」</b>。</p>
                  <p>4. 將「選取時間型觸發條件類型」設定為 <b>「日計時器 (Day timer)」</b>，並指定時段（如清晨 4 點至 5 點，因為 Google 在深夜彙總完前日指標），點擊儲存即可！</p>
                </div>
              </div>

            </div>

            {/* Common Issues & Troubleshooting */}
            <div className="pt-6 border-t border-neutral-200/50">
              <h3 className="font-bold text-neutral-900 text-xs flex items-center gap-1.5 mb-3 uppercase tracking-wider">
                <AlertCircle className="w-4 h-4 text-neutral-800" />
                常見錯誤及排解方案 (Troubleshooting)
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-200/50 space-y-1.5">
                  <h5 className="font-bold text-neutral-900 text-xs uppercase tracking-wider">1. 錯誤: "ReferenceError: AdminReports is not defined"</h5>
                  <p className="text-[11px] text-neutral-500 leading-normal">
                    <b>原因：</b> 您未在 Apps Script 左側啟用「Admin SDK API」服務。<br />
                    <b>解法：</b> 請參照步驟 2，在專案的「服務 (+)」中加入「Admin SDK API」即可解決。
                  </p>
                </div>

                <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-200/50 space-y-1.5">
                  <h5 className="font-bold text-neutral-900 text-xs uppercase tracking-wider">2. 錯誤: "403 - Forbidden"</h5>
                  <p className="text-[11px] text-neutral-500 leading-normal">
                    <b>原因：</b> 執行此腳本的 Google 帳戶並非該 Workspace 網域的<b>「超級管理員 (Super Admin)」</b>，或未被指派「報表檢視者」權限。<br />
                    <b>解法：</b> 請登入 Workspace 管理控制台，將管理員角色指派給該帳戶，或換用超級管理員帳號來執行此腳本。
                  </p>
                </div>

                <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-200/50 space-y-1.5">
                  <h5 className="font-bold text-neutral-900 text-xs uppercase tracking-wider">3. 問題: 為什麼指標顯示 0 或空白？</h5>
                  <p className="text-[11px] text-neutral-500 leading-normal">
                    <b>原因：</b> Google 管理端的使用量報表 (Usage Reports) 並非即時，通常有 <b>48 至 72 小時</b>的資料彙總延遲。若您回推天數太少（如僅 1 天），可能拿不到最新的統計。<br />
                    <b>解法：</b> 請將「回推天數」調大至 5~7 天以上，或改為抓取更早的日期。
                  </p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Tab 4: 600+ Products Deep Dive */}
        {activeTab === 'deepdive' && (
          <div className="bg-white p-6 rounded-xl border border-neutral-200/80 shadow-xs space-y-6 animate-fadeIn" id="deepdive-tab-content">
            
            <div className="border-b border-neutral-200/50 pb-5">
              <h2 className="text-xs font-bold text-neutral-950 flex items-center gap-2 uppercase tracking-wider">
                <BookOpen className="w-4 h-4 text-neutral-800" />
                揭秘 Google Workspace 管理端 600 多種產品報表指標
              </h2>
              <p className="text-xs text-neutral-400 mt-1">
                了解 Admin SDK Reports API 的內部架構、三大類核心報表以及其龐大的數據指標分類。
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 space-y-4 text-xs text-neutral-500 leading-relaxed">
                <p>
                  Google Workspace (原名 G Suite) 內部包含了數十種核心應用程式（如 Gmail, Drive, Chat, Meet, Calendar, Classroom, Keep 等）。
                  為了提供企業級的 IT 安全稽核與資源調度能力，Google 在其管理端 API 中開放了極為詳盡的數據。
                </p>
                <p>
                  當我們探討「600多種」報表產品或指標時，主要是由以下 <b>三大報表 API 端點</b> 所共同構成的龐大矩陣：
                </p>
                
                <div className="space-y-3 bg-neutral-50 p-4 rounded-xl border border-neutral-200/50">
                  <div>
                    <h5 className="font-bold text-neutral-900 text-xs flex items-center gap-1.5 uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-neutral-950"></span>
                      1. 活動審查端點 (Reports.Activities.list)
                    </h5>
                    <p className="pl-3 text-[11px] text-neutral-400 mt-0.5 leading-relaxed">
                      記錄任何即時發生的特定稽核操作（Audit Logs）。例如 <code>drive</code> 應用程式捕捉的事件，不僅是建立或編輯，還包括變更共用權限、預覽、下載、列印等 <b>50多種不同的行為</b>。每個行為底下還有發起者、IP、檔案類型等高達 30 個細分欄位。
                    </p>
                  </div>

                  <div>
                    <h5 className="font-bold text-neutral-900 text-xs flex items-center gap-1.5 uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-neutral-500"></span>
                      2. 網域使用指標端點 (Reports.CustomerUsageReports.get)
                    </h5>
                    <p className="pl-3 text-[11px] text-neutral-400 mt-0.5 leading-relaxed">
                      每日回報整個組織內各項服務的累加型趨勢數據。光是雲端硬碟 (Drive) 就提供包括
                      <code>drive:num_files</code> (檔案總數)、<code>drive:num_google_documents_created</code> (文件總數)、
                      <code>drive:num_external_shares</code> (外部共享數) 等 <b>80多個獨特指標</b>。
                    </p>
                  </div>

                  <div>
                    <h5 className="font-bold text-neutral-900 text-xs flex items-center gap-1.5 uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-neutral-350"></span>
                      3. 成員個人使用量與安全性端點 (Reports.UserUsageReports.get)
                    </h5>
                    <p className="pl-3 text-[11px] text-neutral-400 mt-0.5 leading-relaxed">
                      以個別使用者帳戶為統計基準。包括了該員工是否註冊了兩步驟驗證 <code>accounts:is_2sv_enrolled</code>、
                      最近一次登入時間 <code>accounts:last_login_time</code>、所使用的 Chrome OS 版本 <code>chrome:os_version</code> 等 <b>300多個細分個人指標代碼</b>。
                    </p>
                  </div>
                </div>

                <p>
                  綜合這些細分的指標、日誌與產品，Google Workspace 網域後台可產出並串接的可用指標其實遠遠超過了 600 種，這也賦予了企業透過 Google Apps Script 來建置全自動 IT 安全、稽核與費用控管儀表板的無限可能！
                </p>
              </div>

              <div className="md:col-span-5 bg-neutral-50 p-5 rounded-xl border border-neutral-200/60 space-y-4">
                <h4 className="font-bold text-neutral-950 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-neutral-800" />
                  💡 典型的企業稽核實戰場景
                </h4>
                
                <div className="space-y-3 text-xs">
                  <div className="bg-white p-3 rounded-lg border border-neutral-200/60">
                    <div className="font-bold text-neutral-900 text-[11px] flex items-center gap-1.5">
                      場景一: 機密資料外洩監控
                    </div>
                    <p className="text-[10px] text-neutral-500 mt-1 leading-relaxed">
                      利用 Apps Script 自動抓取 <code>drive:num_external_shares</code>。如果特定員工名下的外部共用數在短時間內暴增，自動發送 Slack/Email 警報予資安人員。
                    </p>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-neutral-200/60">
                    <div className="font-bold text-neutral-900 text-[11px] flex items-center gap-1.5">
                      場景二: 幽靈帳戶清理 (節省授權費)
                    </div>
                    <p className="text-[10px] text-neutral-500 mt-1 leading-relaxed">
                      定時拉取 <code>accounts:last_login_time</code>。比對大於 90 天未登入的休眠帳戶，自動輸出為清理清單或自動回收 Google 訂閱授權。
                    </p>
                  </div>

                  <div className="bg-white p-3 rounded-lg border border-neutral-200/60">
                    <div className="font-bold text-neutral-900 text-[11px] flex items-center gap-1.5">
                      場景三: 雙重驗證 (2SV) 覆蓋率考核
                    </div>
                    <p className="text-[10px] text-neutral-500 mt-1 leading-relaxed">
                      抓取 <code>accounts:is_2sv_enrolled</code>，結合公司成員名單，將未啟用 2SV 的安全防護漏洞成員即時寄信通知或強制鎖定。
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

      </main>

        {isEmbedMode && (
          <div className="bg-white border border-neutral-200/80 rounded-xl p-3 text-[11px] text-neutral-500 shadow-xs">
            建議使用 Google Sites 的「嵌入網址」功能載入此頁；若需要完整導覽與教學頁面，請直接開啟原始部署網址。
          </div>
        )}

      {/* Footer */}
      {!isEmbedMode && (
      <footer className="bg-white border-t border-neutral-200/60 py-6 mt-12 text-xs text-neutral-400" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left space-y-1">
            <p className="font-bold text-neutral-800 text-[11px] uppercase tracking-wider">Google Workspace Reports & GAS Explorer</p>
            <p>免責聲明：本工具所列之 API 代碼與腳本範例均基於 Google Workspace 官方 Admin SDK 開發規範。</p>
          </div>
          <div className="flex space-x-4 font-semibold font-mono">
            <a href="https://developers.google.com/admin-sdk/reports" target="_blank" className="hover:text-neutral-900 flex items-center gap-1 transition-colors">
              官方 API 文件 <ExternalLink className="w-3 h-3" />
            </a>
            <span className="text-neutral-250">|</span>
            <a href="https://script.google.com" target="_blank" className="hover:text-neutral-900 flex items-center gap-1 transition-colors">
              Google Apps Script <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>
      )}

    </div>
  );
}
