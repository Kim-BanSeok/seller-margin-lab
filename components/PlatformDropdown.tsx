"use client";
import { ChevronDown } from "lucide-react";
import type { Platform } from "@/lib/fees";
import { PLATFORM_NAMES } from "@/lib/fees";
interface PlatformDropdownProps {platform:Platform|"compare";onPlatformChange:(platform:Platform|"compare")=>void;}
export default function PlatformDropdown({platform,onPlatformChange}:PlatformDropdownProps){
 return <div className="native-select-wrap"><select className="native-select" aria-label="판매 플랫폼 선택" value={platform} onChange={e=>onPlatformChange(e.target.value as Platform|"compare")}>
 {Object.entries(PLATFORM_NAMES).map(([id,name])=><option key={id} value={id}>{name}</option>)}<option value="compare">플랫폼 비교</option>
 </select><ChevronDown size={16} aria-hidden="true" /></div>;
}
