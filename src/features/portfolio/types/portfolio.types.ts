export type PortfolioCategory = "gorras" | "parches" | "hoodies" | "uniformes";

export interface PortfolioItem {
  id: string;
  key: string;
  title: string;
  category: PortfolioCategory;
  technique: string;
}
