import type { NextFont } from "next/dist/compiled/@next/font";

export class ArabicFont {
    public readonly name: string;
    public readonly className: string;
    public readonly family: string;
    public readonly sampleText: string;
    public readonly description: string;

    constructor(name: string, font: NextFont, description: string = "") {
        this.name = name;
        this.className = font.className;
        this.family = font.style.fontFamily;
        this.description = description;
        this.sampleText = "نص تجريبي للخط العربي";
    }
}
