"use client";
import { useId } from "react";
import { ChevronDown } from "lucide-react";
import type { Platform } from "@/lib/fees";
import { PLATFORM_NAMES } from "@/lib/fees";
interface PlatformSelectorProps {label:string;value:Platform;exclude?:Platform;onChange:(platform:Platform)=>void;}
export default function PlatformSelector({label,value,exclude,onChange}:PlatformSelectorProps){
 const id=useId();return <div className="platform-selector"><label htmlFor={id}>{label}</label><div className="native-select-wrap"><select id={id} className="native-select" aria-label={label+" 선택"} value={value} onChange={e=>onChange(e.target.value as Platform)}>
 {Object.entries(PLATFORM_NAMES).filter(([key])=>key!==exclude).map(([key,name])=><option key={key} value={key}>{name}</option>)}
 </select><ChevronDown size={16} aria-hidden="true" /></div></div>;
}
