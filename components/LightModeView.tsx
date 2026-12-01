"use client";

import type { InputData } from "@/lib/fees";
import type { CalculationResult, TrafficLightStatus } from "@/lib/calc";
import PlatformDropdown from "./PlatformDropdown";
import ResultCards from "./ResultCards";
import type { Platform } from "@/lib/fees";

interface LightModeViewProps {
  platform: Platform | "compare";
  inputData: InputData;
  result: CalculationResult;
  status: TrafficLightStatus;
  onPlatformChange: (platform: Platform | "compare") => void;
  onInputChange: (field: keyof InputData, value: number) => void;
}

export default function LightModeView({
  platform,
  inputData,
  result,
  status,
  onPlatformChange,
  onInputChange,
}: LightModeViewProps) {
  const handleChange = (field: keyof InputData, value: string) => {
    const numValue = parseFloat(value) || 0;
    onInputChange(field, numValue);
  };

  return (
    <div className="space-y-4">
      <div className="calc-panel"><div className="panel-heading"><h2>간편 계산 결과</h2></div><ResultCards result={result} status={status} /></div>

      {/* 입력 폼 */}
      <div className="calc-panel light-input-panel">
        <div className="space-y-3 sm:space-y-3">
          <div>
            <label className="block text-sm font-medium text-green-700 dark:text-green-400 mb-1">
              판매가격
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                aria-label="판매가격"
                min="0"
                value={inputData.salePrice || ""}
                onChange={(e) => handleChange("salePrice", e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                placeholder="0"
              />
              <span className="self-center text-sm text-gray-600 dark:text-gray-400">원</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-green-700 dark:text-green-400 mb-1">
              받은 배송비
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                aria-label="받은 배송비"
                min="0"
                value={inputData.receivedShipping || ""}
                onChange={(e) => handleChange("receivedShipping", e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                placeholder="0"
              />
              <span className="self-center text-sm text-gray-600 dark:text-gray-400">원</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-red-700 dark:text-red-400 mb-1">
              매입가
            </label>
            <div className="flex gap-2">
              <input
                type="number"
                aria-label="매입가"
                min="0"
                value={inputData.cost || ""}
                onChange={(e) => handleChange("cost", e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                placeholder="0"
              />
              <span className="self-center text-sm text-gray-600 dark:text-gray-400">원</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-red-700 dark:text-red-400 mb-1">
              보낸 배송비
            </label>
            <div className="text-xs text-red-600 dark:text-red-400 mb-1">(택배비·포장비)</div>
            <div className="flex gap-2">
              <input
                type="number"
                aria-label="보낸 배송비"
                min="0"
                value={inputData.shipOut || ""}
                onChange={(e) => handleChange("shipOut", e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                placeholder="0"
              />
              <span className="self-center text-sm text-gray-600 dark:text-gray-400">원</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-red-700 dark:text-red-400 mb-1">
              수수료
            </label>
            <PlatformDropdown platform={platform} onPlatformChange={onPlatformChange} />
          </div>

          {platform !== "compare" && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  기본 판매 수수료율
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                aria-label="기본 판매 수수료율"
                min="0"
                    value={((inputData.baseFeeRate ?? inputData.platformFeeRate ?? 0) * 100).toFixed(2)}
                    onChange={(e) => {
                      const percentValue = parseFloat(e.target.value) || 0;
                      handleChange("baseFeeRate", (percentValue / 100).toString());
                    }}
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                    placeholder="0"
                    step="0.01"
                  />
                  <span className="self-center text-sm text-gray-600 dark:text-gray-400">%</span>
                </div>
              </div>

              {inputData.shippingFeeRate !== undefined && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    배송비 수수료
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                aria-label="배송비 수수료"
                min="0"
                      value={inputData.shippingFeeRate ? (inputData.shippingFeeRate * 100).toFixed(2) : ""}
                      onChange={(e) => {
                        const percentValue = parseFloat(e.target.value) || 0;
                        handleChange("shippingFeeRate", (percentValue / 100).toString());
                      }}
                      className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 text-sm"
                      placeholder="0"
                      step="0.01"
                    />
                    <span className="self-center text-sm text-gray-600 dark:text-gray-400">%</span>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

