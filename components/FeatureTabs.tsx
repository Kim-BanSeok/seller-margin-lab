"use client";

import {
  Calculator,
  Target,
  BarChart3,
  Calendar,
  TrendingUp,
  GitCompare,
  FileText,
  Bell,
  History,
  Settings,
  ChevronDown,
} from "lucide-react";

type FeatureTab = "main" | "target" | "simulation" | "forecast" | "roi" | "scenario" | "history" | "preset";

interface FeatureTabsProps {
  activeTab: FeatureTab;
  onTabChange: (tab: FeatureTab) => void;
}

export default function FeatureTabs({ activeTab, onTabChange }: FeatureTabsProps) {

  const tabs: Array<{ id: FeatureTab; label: string; icon: React.ReactNode }> = [
    { id: "main", label: "기본 계산", icon: <Calculator className="w-3.5 h-3.5" /> },
    { id: "target", label: "목표 마진", icon: <Target className="w-3.5 h-3.5" /> },
    { id: "simulation", label: "판매 시뮬", icon: <BarChart3 className="w-3.5 h-3.5" /> },
    { id: "forecast", label: "월별 예측", icon: <Calendar className="w-3.5 h-3.5" /> },
    { id: "roi", label: "ROI", icon: <TrendingUp className="w-3.5 h-3.5" /> },
    { id: "scenario", label: "시나리오", icon: <GitCompare className="w-3.5 h-3.5" /> },
    { id: "history", label: "히스토리", icon: <History className="w-3.5 h-3.5" /> },
    { id: "preset", label: "프리셋", icon: <Settings className="w-3.5 h-3.5" /> },
  ];


  return (
    <>
      <div className="sm:hidden native-select-wrap"><select className="native-select" aria-label="기능 탭 선택" value={activeTab} onChange={e=>onTabChange(e.target.value as FeatureTab)}>{tabs.map(tab=><option key={tab.id} value={tab.id}>{tab.label}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></div>

      {/* 데스크톱: 탭 형태 */}
      <div className="feature-tabs" role="tablist" aria-label="분석 기능">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? "bg-blue-600 dark:bg-blue-500 text-white shadow-sm"
                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600"
            }`}
            aria-label={tab.label}
            aria-selected={activeTab === tab.id}
            role="tab"
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
    </>
  );
}
