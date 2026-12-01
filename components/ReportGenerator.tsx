"use client";

import { useState } from "react";
import { FileText, Download, Image as ImageIcon } from "lucide-react";
import type { CalculationResult } from "@/lib/calc";
import type { InputData } from "@/lib/fees";
import type { Platform } from "@/lib/fees";
import { exportToCSV } from "@/lib/export";
import { formatCurrency, formatPercent } from "@/lib/utils";
// html2canvas는 동적 import로 사용
import toast from "react-hot-toast";

interface ReportGeneratorProps {
  inputData: InputData;
  result: CalculationResult;
  platform: Platform;
  reportRef?: React.RefObject<HTMLDivElement>;
}

export default function ReportGenerator({
  inputData,
  result,
  platform,
  reportRef,
}: ReportGeneratorProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const handleExportCSV = () => {
    exportToCSV(inputData, result, platform === "smartstore" ? "스마트스토어" : "쿠팡");
    toast.success("CSV 파일이 다운로드되었습니다");
  };

  const handleExportImage = async () => {
    if (!reportRef?.current) {
      toast.error("리포트 영역을 찾을 수 없습니다");
      return;
    }

    setIsGenerating(true);
    try {
      const html2canvas = (await import("html2canvas")).default;
      const canvas = await html2canvas(reportRef.current, {
        backgroundColor: "#ffffff",
        scale: 2,
      });
      const url = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.download = `margin-report-${Date.now()}.png`;
      link.href = url;
      link.click();
      toast.success("이미지가 다운로드되었습니다");
    } catch (error) {
      toast.error("이미지 생성에 실패했습니다");
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="calc-panel report-panel">
      <div className="panel-heading">
        <FileText className="w-4 h-4 text-blue-600" />
        <h3 className="report-title">리포트 생성</h3>
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleExportCSV}
          className="toolbar-button flex-1"
        >
          <Download className="w-3.5 h-3.5" />
          CSV 다운로드
        </button>
        <button
          onClick={handleExportImage}
          disabled={isGenerating}
          className="toolbar-button flex-1 disabled:opacity-50"
        >
          <ImageIcon className="w-3.5 h-3.5" />
          {isGenerating ? "생성 중..." : "이미지 저장"}
        </button>
      </div>
    </div>
  );
}

