import {syne} from "@/fonts";
import React from "react";
type Props ={
    className?: string;
}
const ScriptiumText: React.FC<Props> = ({className}) => {

    return <span className={`${syne.className} text-xl sm:text-2xl transition-opacity group-hover:opacity-80 ${className}`}>
        Scriptium
    </span>
}

export default ScriptiumText;