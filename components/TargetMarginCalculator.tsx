"use client";

import { useState } from "react";
import { Target, Calculator } from "lucide-react";
import { calculateTargetPrice } from "@/lib/calc-extended";
import type { InputData } from "@/lib/fees";
import { formatCurrency, formatPercent } from "@/lib/utils";

interface TargetMarginCalculatorProps {
  inputData: InputData;
}

export default function TargetMarginCalculator({ inputData }: TargetMarginCalculatorProps) {
  const [targetMarginRate, setTargetMarginRate] = useState(15);

  const targetPrice = calculateTargetPrice(
    {
      receivedShipping: inputData.receivedShipping,
      cost: inputData.cost,
      shipOut: inputData.shipOut,
      packaging: inputData.packaging,
      adCostPerOrder: inputData.adCostPerOrder,
      otherVariable: inputData.otherVariable,
      returnRate: inputData.returnRate,
      returnShipBack: inputData.returnShipBack,
      baseFeeRate: inputData.baseFeeRate,
      linkageFeeRate: inputData.linkageFeeRate,
      shippingFeeRate: inputData.shippingFeeRate,
      taxType: inputData.taxType,
      vatRate: inputData.vatRate,
      // 하위 호환
      platformFeeRate: inputData.platformFeeRate,
      paymentFeeRate: inputData.paymentFeeRate,
      extraFeeRate: inputData.extraFeeRate,
    },
    targetMarginRate
  );

  return (
    <div className="calc-panel feature-panel">
      <div className="flex items-center gap-2 mb-3">
        <Target className="w-4 h-4 text-blue-600" />
        <h3 className="text-sm font-semibold text-gray-800">목표 마진율 달성 판매가</h3>
      </div>

      <div className="space-y-2">
        <div>
          <label className="block text-xs text-gray-600 mb-1">목표 마진율 (%)</label>
          <div className="quick-control-row">
            <input
              type="number" aria-label="목표 마진율"
              value={targetMarginRate}
              onChange={(e) => setTargetMarginRate(Math.max(0, Math.min(100, parseFloat(e.target.value) || 0)))}
              className="flex-1 px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              min="0"
              max="100"
              step="0.1"
            />
            <div className="flex flex-wrap gap-1">
              {[10, 15, 20, 25, 30].map((rate) => (
                <button
                  key={rate}
                  onClick={() => setTargetMarginRate(rate)}
                  className={`px-2 py-1 text-xs rounded transition-colors ${
                    targetMarginRate === rate
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {rate}%
                </button>
              ))}
            </div>
          </div>
        </div>

        {targetPrice !== null ? (
          <div className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded border border-blue-100">
            <div className="text-xs text-gray-600 mb-1">필요 판매가</div>
            <div className="text-lg font-bold text-blue-700">
              {formatCurrency(targetPrice)}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              {formatPercent(targetMarginRate)} 마진율을 달성하려면 최소 판매가예요
            </div>
          </div>
        ) : (
          <div className="p-3 bg-red-50 rounded border border-red-100">
            <div className="text-xs text-red-600">
              계산 불가: 현재 비용과 수수료 조건에서는 목표 마진율에 도달할 수 없어요.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

