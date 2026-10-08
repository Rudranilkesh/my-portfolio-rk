import type { CSSProperties, ReactNode } from "react";
export interface TechTextProps {
  text?: string; fontFamily?: string; fontWeight?: number; fontSize?: number; letterSpacing?: number;
  color?: string; accentColor?: string; reach?: number; softness?: number; dashLength?: number; dashGap?: number;
  strokeWidth?: number; lineStyle?: "dashed" | "solid"; reveal?: "area" | "letter" | "off";
  specks?: number; selection?: boolean; labels?: boolean; draggable?: boolean; sweep?: boolean; speed?: number;
  align?: "left" | "center"; introDuration?: number; fitText?: string; className?: string; style?: CSSProperties;
}
export default function TechText(props: TechTextProps): ReactNode;
