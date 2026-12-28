"use client";

import type Konva from "konva";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Group,
  Image as KonvaImage,
  Layer,
  Path,
  Rect,
  Stage,
  Text,
} from "react-konva";
import { assetPath } from "@/lib/asset-path";
import type {
  GarmentColor,
  GarmentView,
  PrintZone,
  Product,
  Technique,
} from "@/features/catalog/types/catalog.types";
import { useHtmlImage } from "../hooks/use-html-image";
import type { DesignTransform } from "../store/customizer.store";
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  getGarmentGeometry,
} from "../utils/garment-geometry";

interface PreviewCanvasProps {
  product: Product;
  color: GarmentColor;
  view: GarmentView;
  zone: PrintZone;
  technique: Technique;
  designUrl: string | null;
  transform: DesignTransform;
  showGuide: boolean;
  maxHeight?: number;
  onOffsetChange: (offsetX: number, offsetY: number) => void;
  onExportReady: (exportFn: (() => string | null) | null) => void;
}

export default function PreviewCanvas({
  product,
  color,
  view,
  zone,
  technique,
  designUrl,
  transform,
  showGuide,
  maxHeight,
  onOffsetChange,
  onExportReady,
}: PreviewCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<Konva.Stage | null>(null);
  const guideRef = useRef<Konva.Group | null>(null);
  const [stageScale, setStageScale] = useState<number | null>(null);

  const designImage = useHtmlImage(designUrl);
  const mockupPath = color.mockupImages?.[view] ?? null;
  const mockupImage = useHtmlImage(mockupPath ? assetPath(mockupPath) : null);
  const stitchImage = useHtmlImage(assetPath("/textures/stitch.png"));

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const availableWidth = el.clientWidth;
      if (availableWidth <= 0) return;
      const widthScale = availableWidth / CANVAS_WIDTH;
      const heightScale = maxHeight ? maxHeight / CANVAS_HEIGHT : 1;
      setStageScale(Math.max(0.32, Math.min(1, widthScale, heightScale)));
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, [maxHeight]);

  const geometry = useMemo(
    () => getGarmentGeometry(product.silhouette, view),
    [product.silhouette, view],
  );

  const activeScale = stageScale ?? 0.5;

  useEffect(() => {
    const exportPng = () => {
      const stage = stageRef.current;
      if (!stage) return null;
      const guide = guideRef.current;
      const wasVisible = guide?.visible() ?? false;
      if (guide) guide.visible(false);
      stage.draw();
      const dataUrl = stage.toDataURL({
        pixelRatio: 2 / Math.max(activeScale, 0.32),
      });
      if (guide) guide.visible(wasVisible);
      stage.draw();
      return dataUrl;
    };

    onExportReady(exportPng);
    return () => onExportReady(null);
  }, [activeScale, onExportReady]);

  const designSize = useMemo(() => {
    if (!designImage) return { width: 0, height: 0 };
    const ratio = designImage.width / Math.max(designImage.height, 1);
    const maxW = zone.width * transform.scale;
    const maxH = zone.height * transform.scale;
    if (maxW / ratio <= maxH) {
      return { width: maxW, height: maxW / ratio };
    }
    return { width: maxH * ratio, height: maxH };
  }, [designImage, transform.scale, zone.height, zone.width]);

  const centerX = zone.x + zone.width / 2;
  const centerY = zone.y + zone.height / 2;
  const strokeColor = color.isDark
    ? "rgba(255,255,255,0.2)"
    : "rgba(17,19,26,0.26)";
  const seamColor = color.isDark
    ? "rgba(255,255,255,0.14)"
    : "rgba(17,19,26,0.15)";
  const shadeColor = color.isDark
    ? "rgba(255,255,255,0.06)"
    : "rgba(17,19,26,0.08)";
  const studioFill = color.isDark ? "#f2f0e8" : "#e6e3da";
  const guideStroke = color.isDark
    ? "rgba(238,236,225,0.65)"
    : "rgba(8,28,177,0.55)";

  return (
    <div
      ref={containerRef}
      className="mx-auto flex w-full min-w-0 max-w-[560px] justify-center overflow-hidden"
    >
      {stageScale === null ? (
        <div
          className="w-full"
          style={{ height: maxHeight ?? 300, backgroundColor: studioFill }}
        />
      ) : (
        <Stage
          ref={stageRef}
          width={Math.round(CANVAS_WIDTH * activeScale)}
          height={Math.round(CANVAS_HEIGHT * activeScale)}
          scaleX={activeScale}
          scaleY={activeScale}
          className="block max-w-full touch-pan-y"
        >
          <Layer>
            <Rect
              x={0}
              y={0}
              width={CANVAS_WIDTH}
              height={CANVAS_HEIGHT}
              fill={studioFill}
            />

            {mockupImage ? (
              <KonvaImage
                image={mockupImage}
                x={0}
                y={0}
                width={CANVAS_WIDTH}
                height={CANVAS_HEIGHT}
                shadowColor="rgba(17,19,26,0.16)"
                shadowBlur={22}
                shadowOffsetY={10}
              />
            ) : (
              <Group>
                <Path
                  data={geometry.bodyPath}
                  fill={color.hex}
                  stroke={strokeColor}
                  strokeWidth={2.5}
                  lineJoin="round"
                  shadowColor="rgba(17,19,26,0.16)"
                  shadowBlur={24}
                  shadowOffsetY={10}
                />
                {geometry.collarPath && (
                  <Path
                    data={geometry.collarPath}
                    fill={shadeColor}
                    stroke={strokeColor}
                    strokeWidth={2}
                    lineJoin="round"
                  />
                )}
                {geometry.detailPath && (
                  <Path
                    data={geometry.detailPath}
                    fill={shadeColor}
                    stroke={strokeColor}
                    strokeWidth={2}
                    lineJoin="round"
                  />
                )}
                {geometry.seamPaths.map((d) => (
                  <Path
                    key={d}
                    data={d}
                    stroke={seamColor}
                    strokeWidth={1.4}
                    dash={[4, 4]}
                  />
                ))}
              </Group>
            )}
          </Layer>

          <Layer>
            <Group ref={guideRef} visible={showGuide} listening={false}>
              <Rect
                x={zone.x}
                y={zone.y}
                width={zone.width}
                height={zone.height}
                stroke={guideStroke}
                strokeWidth={1.2}
                dash={[5, 4]}
              />
              {!designImage && (
                <Text
                  x={zone.x + 6}
                  y={zone.y + zone.height / 2 - 14}
                  width={Math.max(40, zone.width - 12)}
                  align="center"
                  text={`${zone.maxCm}\nTu logo`}
                  fontSize={10}
                  lineHeight={1.35}
                  fill={guideStroke}
                />
              )}
            </Group>

            {designImage && (
              <Group
                x={centerX + transform.offsetX}
                y={centerY + transform.offsetY}
                rotation={transform.rotation}
                draggable
                dragBoundFunc={(pos) => {
                  const pad = 12;
                  const minX = (zone.x + pad) * activeScale;
                  const maxX = (zone.x + zone.width - pad) * activeScale;
                  const minY = (zone.y + pad) * activeScale;
                  const maxY = (zone.y + zone.height - pad) * activeScale;
                  return {
                    x: Math.max(minX, Math.min(maxX, pos.x)),
                    y: Math.max(minY, Math.min(maxY, pos.y)),
                  };
                }}
                onDragEnd={(event) => {
                  onOffsetChange(
                    Math.round(event.target.x() - centerX),
                    Math.round(event.target.y() - centerY),
                  );
                }}
              >
                <KonvaImage
                  image={designImage}
                  x={-designSize.width / 2}
                  y={-designSize.height / 2}
                  width={designSize.width}
                  height={designSize.height}
                  globalCompositeOperation={
                    technique === "estampado" && !color.isDark
                      ? "multiply"
                      : "source-over"
                  }
                  opacity={technique === "estampado" ? 0.94 : 1}
                  shadowEnabled={technique === "bordado"}
                  shadowColor="rgba(0,0,0,0.45)"
                  shadowBlur={technique === "bordado" ? 2.5 : 0}
                  shadowOffsetY={technique === "bordado" ? 1.5 : 0}
                  shadowOpacity={technique === "bordado" ? 0.75 : 0}
                />
                {technique === "bordado" && stitchImage && (
                  <KonvaImage
                    image={stitchImage}
                    x={-designSize.width / 2}
                    y={-designSize.height / 2}
                    width={designSize.width}
                    height={designSize.height}
                    opacity={0.45}
                    globalCompositeOperation="source-atop"
                    listening={false}
                  />
                )}
              </Group>
            )}
          </Layer>
        </Stage>
      )}
    </div>
  );
}
