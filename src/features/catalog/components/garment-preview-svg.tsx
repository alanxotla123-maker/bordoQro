import { assetPath } from "@/lib/asset-path";
import type {
  GarmentSilhouette,
  GarmentView,
} from "@/features/catalog/types/catalog.types";
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  getGarmentGeometry,
} from "@/features/customizer/utils/garment-geometry";

interface GarmentPreviewSvgProps {
  silhouette: GarmentSilhouette;
  colorHex: string;
  isDark?: boolean;
  view?: GarmentView;
  className?: string;
  accentMark?: boolean;
}

export function GarmentPreviewSvg({
  silhouette,
  colorHex,
  isDark = false,
  view = "front",
  className,
  accentMark = false,
}: GarmentPreviewSvgProps) {
  const geometry = getGarmentGeometry(silhouette, view);
  const strokeColor = isDark
    ? "rgba(255,255,255,0.16)"
    : "rgba(17,19,26,0.22)";
  const seamColor = isDark
    ? "rgba(255,255,255,0.12)"
    : "rgba(17,19,26,0.14)";
  const shadeColor = isDark
    ? "rgba(255,255,255,0.06)"
    : "rgba(17,19,26,0.08)";
  const markSrc = assetPath(
    isDark
      ? "/brand/bordo-wordmark-cream.png"
      : "/brand/bordo-wordmark-blue.png",
  );

  return (
    <svg
      viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`}
      preserveAspectRatio="xMidYMid meet"
      className={className}
      role="img"
      aria-label="Vista previa de prenda"
    >
      <path
        d={geometry.bodyPath}
        fill={colorHex}
        stroke={strokeColor}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {geometry.collarPath && (
        <path
          d={geometry.collarPath}
          fill={shadeColor}
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {geometry.detailPath && (
        <path
          d={geometry.detailPath}
          fill={shadeColor}
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
      {geometry.seamPaths.map((d) => (
        <path
          key={d}
          d={d}
          fill="none"
          stroke={seamColor}
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
      ))}
      {accentMark && (
        <image
          href={markSrc}
          x={silhouette === "cap" ? 215 : silhouette === "tote" ? 195 : 272}
          y={silhouette === "cap" ? 248 : silhouette === "tote" ? 330 : 212}
          width={silhouette === "cap" ? 90 : silhouette === "tote" ? 130 : 72}
          height={silhouette === "cap" ? 28 : silhouette === "tote" ? 40 : 22}
          opacity="0.92"
        />
      )}
    </svg>
  );
}
