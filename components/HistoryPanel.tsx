"use client";

import { useState, useEffect } from "react";
import { History, Trash2 } from "lucide-react";
import ModalDialog from "./ModalDialog";
import type { SavedCalculation } from "@/lib/storage";
import {
  getSavedCalculations,
  deleteCalculation,
  clearAllCalculations,
} from "@/lib/storage";
import { formatCurrency, formatPercent } from "@/lib/utils";
import toast from "react-hot-toast";

interface HistoryPanelProps {
  onLoad: (calculation: SavedCalculation) => void;
  onClose: () => void;
}

export default function HistoryPanel({ onLoad, onClose }: HistoryPanelProps) {
  const [calculations, setCalculations] = useState<SavedCalculation[]>([]);

  useEffect(() => {
    setCalculations(getSavedCalculations());
  }, []);

  const handleLoad = (calc: SavedCalculation) => {
    onLoad(calc);
    toast.success("계산 결과를 불러왔습니다");
    onClose();
  };

  const handleDelete = (id: string) => {
    deleteCalculation(id);
    setCalculations(getSavedCalculations());
    toast.success("삭제되었습니다");
  };

  const handleClearAll = () => {
    if (confirm("모든 히스토리를 삭제하시겠습니까?")) {
      clearAllCalculations();
      setCalculations([]);
      toast.success("모든 히스토리가 삭제되었습니다");
    }
  };

  return (
    <ModalDialog title="계산 히스토리" closeLabel="히스토리 창 닫기" wide onClose={onClose}>
      <div className="history-toolbar"><span>저장된 계산 {calculations.length}개</span>
        {calculations.length > 0 && <button type="button" onClick={handleClearAll} className="toolbar-button history-clear">전체 삭제</button>}
      </div>
        <div className="history-list">
          {calculations.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <History className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>저장된 계산 결과가 없습니다</p>
            </div>
          ) : (
            <div className="space-y-2">
              {calculations.map((calc) => (
                <div
                  key={calc.id}
                  className="history-record"
                >
                  <div className="history-record-content">
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-semibold text-gray-800 truncate">{calc.name}</h3>
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded">
                          {calc.platform === "smartstore" ? "스마트스토어" : "쿠팡"}
                        </span>
                      </div>
                      {calc.result && (
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600 mb-2">
                          <span>실수령: {formatCurrency(calc.result.netPayout)}</span>
                          <span>마진율: {formatPercent(calc.result.netMarginRate)}</span>
                        </div>
                      )}
                      <p className="text-xs text-gray-500">
                        {new Date(calc.timestamp).toLocaleString("ko-KR")}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleLoad(calc)}
                        className="px-3 py-1.5 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors"
                      >
                        불러오기
                      </button>
                      <button
                        onClick={() => handleDelete(calc.id)}
                        aria-label={`${calc.name} 기록 삭제`}
                        className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
    </ModalDialog>
  );
}

