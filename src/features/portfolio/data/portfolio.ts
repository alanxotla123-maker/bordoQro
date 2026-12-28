import type { PortfolioCategory, PortfolioItem } from "../types/portfolio.types";

export const PORTFOLIO_CATEGORY_LABELS: Record<
  PortfolioCategory | "todos",
  string
> = {
  todos: "Todo",
  gorras: "Gorras",
  parches: "Parches",
  hoodies: "Hoodies",
  uniformes: "Uniformes",
};

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "wrk-gorras-bordo",
    key: "portfolio/gorras-bordo.webp",
    title: "Coleccion gorras Bordo.",
    category: "gorras",
    technique: "Bordado 3D y plano",
  },
  {
    id: "wrk-hoodie-kawa",
    key: "portfolio/hoodie-kawa.webp",
    title: "Hoodie personalizada",
    category: "hoodies",
    technique: "Parche bordado + texto",
  },
  {
    id: "wrk-ctrl-plaga",
    key: "portfolio/ctrl-plaga.webp",
    title: "Set uniforme CTRL Plaga",
    category: "uniformes",
    technique: "Playeras y gorras bordadas",
  },
  {
    id: "wrk-parches-blue",
    key: "portfolio/parches-blue-buffalo.webp",
    title: "Lote parches Blue Buffalo",
    category: "parches",
    technique: "Parche con orilla merrow",
  },
  {
    id: "wrk-gorras-kga",
    key: "portfolio/gorras-kga.webp",
    title: "Gorras KGA",
    category: "gorras",
    technique: "Bordado 3D en frente",
  },
  {
    id: "wrk-gorras-estudio",
    key: "portfolio/gorras-estudio.webp",
    title: "Bordado multicolor en gorra",
    category: "gorras",
    technique: "Bordado plano multicolor",
  },
  {
    id: "wrk-parches-escudos",
    key: "portfolio/parches-escudos.webp",
    title: "Parches heraldicos y banderas",
    category: "parches",
    technique: "Parche bordado a medida",
  },
];
