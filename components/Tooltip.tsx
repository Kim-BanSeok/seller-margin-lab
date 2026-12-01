"use client";
import { useState } from "react";
import { HelpCircle } from "lucide-react";
import ModalDialog from "./ModalDialog";
interface TooltipProps {content:string;label?:string;children?:React.ReactNode;}
export default function Tooltip({content,label="입력",children}:TooltipProps){
 const [open,setOpen]=useState(false);
 return <span className="help-control"><button type="button" className="help-trigger" aria-label={label+" 도움말"} aria-haspopup="dialog" onClick={()=>setOpen(true)}>{children||<HelpCircle size={16} aria-hidden="true" />}</button>
 {open&&<ModalDialog title={label+" 도움말"} closeLabel="도움말 닫기" onClose={()=>setOpen(false)}><p className="help-copy">{content}</p></ModalDialog>}</span>;
}
