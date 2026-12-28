import type {
  GarmentSilhouette,
  GarmentView,
} from "@/features/catalog/types/catalog.types";

export const CANVAS_WIDTH = 600;
export const CANVAS_HEIGHT = 600;

export interface GarmentGeometry {
  bodyPath: string;
  collarPath?: string;
  seamPaths: string[];
  detailPath?: string;
}

const GARMENT_GEOMETRIES: Record<
  GarmentSilhouette,
  Record<GarmentView, GarmentGeometry>
> = {
  tshirt: {
    front: {
      bodyPath:
        "M 192 78 C 218 118 302 118 328 78 L 386 96 L 468 188 L 418 242 L 372 192 L 372 522 C 372 530 366 536 358 536 L 162 536 C 154 536 148 530 148 522 L 148 192 L 102 242 L 52 188 L 134 96 Z",
      collarPath:
        "M 192 78 C 218 134 302 134 328 78 L 314 74 C 292 114 228 114 206 74 Z",
      seamPaths: [
        "M 148 192 L 154 118",
        "M 372 192 L 366 118",
        "M 150 518 L 370 518",
        "M 62 196 L 108 236",
        "M 458 196 L 412 236",
      ],
    },
    back: {
      bodyPath:
        "M 192 78 C 218 96 302 96 328 78 L 386 96 L 468 188 L 418 242 L 372 192 L 372 522 C 372 530 366 536 358 536 L 162 536 C 154 536 148 530 148 522 L 148 192 L 102 242 L 52 188 L 134 96 Z",
      collarPath:
        "M 192 78 C 218 108 302 108 328 78 L 316 74 C 294 94 226 94 204 74 Z",
      seamPaths: [
        "M 148 192 L 154 118",
        "M 372 192 L 366 118",
        "M 150 518 L 370 518",
      ],
    },
  },
  hoodie: {
    front: {
      bodyPath:
        "M 176 116 C 178 44 342 44 344 116 L 392 132 L 456 322 L 408 338 L 372 224 L 372 504 L 362 534 L 158 534 L 148 504 L 148 224 L 112 338 L 64 322 L 128 132 Z",
      collarPath:
        "M 186 118 C 194 60 326 60 334 118 C 310 146 210 146 186 118 Z",
      detailPath:
        "M 184 366 L 336 366 L 352 466 L 168 466 Z",
      seamPaths: [
        "M 148 498 L 372 498",
        "M 156 504 L 364 504",
        "M 236 138 L 236 212",
        "M 284 138 L 284 212",
        "M 70 304 L 116 320",
        "M 450 304 L 404 320",
      ],
    },
    back: {
      bodyPath:
        "M 176 116 C 178 44 342 44 344 116 L 392 132 L 456 322 L 408 338 L 372 224 L 372 504 L 362 534 L 158 534 L 148 504 L 148 224 L 112 338 L 64 322 L 128 132 Z",
      collarPath:
        "M 188 118 C 196 58 324 58 332 118 C 308 172 212 172 188 118 Z",
      seamPaths: [
        "M 260 66 L 260 158",
        "M 148 498 L 372 498",
        "M 70 304 L 116 320",
        "M 450 304 L 404 320",
      ],
    },
  },
  polo: {
    front: {
      bodyPath:
        "M 192 78 C 218 106 302 106 328 78 L 386 98 L 462 192 L 414 238 L 372 190 L 372 522 C 372 530 366 536 358 536 L 162 536 C 154 536 148 530 148 522 L 148 190 L 106 238 L 58 192 L 134 98 Z",
      collarPath:
        "M 176 92 L 260 148 L 344 92 L 326 68 C 300 94 220 94 194 68 Z",
      detailPath: "M 248 140 L 272 140 L 272 232 L 248 232 Z",
      seamPaths: [
        "M 148 190 L 154 120",
        "M 372 190 L 366 120",
        "M 150 518 L 370 518",
      ],
    },
    back: {
      bodyPath:
        "M 192 78 C 218 96 302 96 328 78 L 386 98 L 462 192 L 414 238 L 372 190 L 372 522 C 372 530 366 536 358 536 L 162 536 C 154 536 148 530 148 522 L 148 190 L 106 238 L 58 192 L 134 98 Z",
      collarPath:
        "M 190 78 C 218 106 302 106 330 78 L 318 68 C 296 86 224 86 202 68 Z",
      seamPaths: [
        "M 148 190 L 154 120",
        "M 372 190 L 366 120",
        "M 150 518 L 370 518",
      ],
    },
  },
  cap: {
    front: {
      bodyPath:
        "M 118 338 C 118 214 176 154 260 154 C 344 154 402 214 402 338 C 430 346 446 362 440 374 C 412 406 108 406 80 374 C 74 362 90 346 118 338 Z",
      detailPath:
        "M 102 346 C 168 386 352 386 418 346 C 438 354 446 368 432 378 C 378 418 142 418 88 378 C 74 368 82 354 102 346 Z",
      seamPaths: [
        "M 260 154 L 260 364",
        "M 260 154 C 212 192 178 264 166 360",
        "M 260 154 C 308 192 342 264 354 360",
      ],
    },
    back: {
      bodyPath:
        "M 118 344 C 118 216 176 156 260 156 C 344 156 402 216 402 344 L 392 368 L 314 368 C 302 318 218 318 206 368 L 128 368 Z",
      seamPaths: [
        "M 260 156 L 260 324",
        "M 260 156 C 210 194 176 264 166 368",
        "M 260 156 C 310 194 344 264 354 368",
      ],
    },
  },
  tote: {
    front: {
      bodyPath:
        "M 134 218 L 386 218 L 398 518 C 398 528 390 536 380 536 L 140 536 C 130 536 122 528 122 518 Z",
      detailPath:
        "M 190 218 C 190 88 222 72 260 72 C 298 72 330 88 330 218 L 310 218 C 310 108 290 92 260 92 C 230 92 210 108 210 218 Z",
      seamPaths: [
        "M 134 242 L 386 242",
        "M 190 218 L 210 242",
        "M 310 218 L 330 242",
      ],
    },
    back: {
      bodyPath:
        "M 134 218 L 386 218 L 398 518 C 398 528 390 536 380 536 L 140 536 C 130 536 122 528 122 518 Z",
      detailPath:
        "M 190 218 C 190 88 222 72 260 72 C 298 72 330 88 330 218 L 310 218 C 310 108 290 92 260 92 C 230 92 210 108 210 218 Z",
      seamPaths: ["M 134 242 L 386 242"],
    },
  },
};

export function getGarmentGeometry(
  silhouette: GarmentSilhouette,
  view: GarmentView,
): GarmentGeometry {
  return GARMENT_GEOMETRIES[silhouette][view];
}
