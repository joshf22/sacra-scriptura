// @ts-nocheck

"use client";

import { bookMapData } from "../data/bookMapData";
import { mapPlaces } from "../data/mapPlaces";
import { mapRegions } from "../data/mapRegions";
import { mapRoutes } from "../data/mapRoutes";

type AtlasMapProps = {
  eraLabel: string;
  eraRange: string;
  eraRegions: string[];
  selectedBookTitle: string | null;
  activeBookRegions: string[];
};

const VIEWBOX_W = 1200;
const VIEWBOX_H = 760;

function sx(x: number) {
  return (x / 100) * VIEWBOX_W;
}

function sy(y: number) {
  return (y / 100) * VIEWBOX_H;
}

function polygonPath(points: [number, number][]) {
  if (!points.length) return "";
  return (
    points
      .map(([x, y], i) => `${i === 0 ? "M" : "L"} ${sx(x)} ${sy(y)}`)
      .join(" ") + " Z"
  );
}

function polylinePoints(points: [number, number][]) {
  return points.map(([x, y]) => `${sx(x)},${sy(y)}`).join(" ");
}

export default function AtlasMap({
  eraLabel,
  eraRange,
  eraRegions,
  selectedBookTitle,
  activeBookRegions,
}: AtlasMapProps) {
  const bookData = selectedBookTitle ? bookMapData[selectedBookTitle] : undefined;

  const primaryPlaceIds = new Set(bookData?.primaryPlaces ?? []);
  const secondaryPlaceIds = new Set(bookData?.secondaryPlaces ?? []);
  const activeRouteIds = new Set(bookData?.routes ?? []);

  const eraRegionIds = new Set(eraRegions);
  const selectedRegionIds = new Set(activeBookRegions);

  const visiblePlaces = mapPlaces.filter((place) => {
    if (primaryPlaceIds.has(place.id) || secondaryPlaceIds.has(place.id)) {
      return true;
    }

    if (!selectedBookTitle && eraRegionIds.has(place.id)) {
      return true;
    }

    return false;
  });

  return (
    <div className="relative overflow-hidden rounded-[22px] border border-[#af9875] bg-[linear-gradient(180deg,#ead9bc_0%,#e7d0a8_55%,#dcc094_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.22),transparent_20%),radial-gradient(circle_at_80%_12%,rgba(255,255,255,0.10),transparent_18%)]" />

      <svg
        viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
        className="relative z-10 h-[460px] w-full md:h-[560px]"
        aria-label="Biblical world atlas"
      >
        <defs>
          <pattern
            id="atlasGrid"
            width="58"
            height="58"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 58 0 L 0 0 0 58"
              fill="none"
              stroke="#7d6146"
              strokeOpacity="0.06"
              strokeWidth="1"
            />
          </pattern>

          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="4"
              stdDeviation="5"
              floodColor="#4c3524"
              floodOpacity="0.18"
            />
          </filter>

          <filter id="tinyShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="2"
              stdDeviation="2"
              floodColor="#4c3524"
              floodOpacity="0.12"
            />
          </filter>
        </defs>

        {/* sea */}
        <rect x="0" y="0" width={VIEWBOX_W} height={VIEWBOX_H} fill="#d9c19a" />
        <rect x="0" y="0" width={VIEWBOX_W} height={VIEWBOX_H} fill="url(#atlasGrid)" />

        {/* landmasses */}
        <g filter="url(#softShadow)">
          {/* Italy */}
          <path
            d="
              M 118 132
              C 148 128, 175 137, 191 159
              C 203 176, 206 199, 203 223
              C 200 247, 197 274, 202 302
              C 209 336, 224 368, 232 398
              C 238 421, 239 443, 228 462
              C 215 485, 193 493, 175 486
              C 159 479, 149 462, 145 440
              C 140 412, 140 385, 132 360
              C 123 329, 109 303, 96 274
              C 84 247, 79 221, 83 195
              C 88 164, 98 143, 118 132
              Z
            "
            fill="#9b7a53"
            opacity="0.96"
          />

          {/* Sicily */}
          <path
            d="
              M 165 503
              C 184 495, 205 496, 221 507
              C 205 518, 182 522, 161 518
              C 149 515, 151 508, 165 503
              Z
            "
            fill="#9b7a53"
            opacity="0.96"
          />

          {/* Greece / Balkans */}
          <path
            d="
              M 230 145
              C 262 129, 301 128, 335 139
              C 362 148, 379 166, 381 190
              C 384 214, 372 239, 352 257
              C 330 278, 312 300, 316 326
              C 319 349, 336 365, 335 385
              C 334 404, 318 416, 299 417
              C 271 418, 248 404, 239 380
              C 230 355, 235 330, 225 309
              C 215 287, 195 271, 186 247
              C 177 223, 181 197, 194 177
              C 204 162, 215 152, 230 145
              Z
            "
            fill="#9b7a53"
            opacity="0.96"
          />

          {/* Crete */}
          <path
            d="
              M 295 462
              C 322 454, 364 455, 394 463
              C 366 473, 326 475, 295 462
              Z
            "
            fill="#9b7a53"
            opacity="0.96"
          />

          {/* Asia Minor */}
          <path
            d="
              M 340 132
              C 392 117, 460 112, 532 119
              C 603 126, 669 141, 721 169
              C 758 188, 779 215, 777 247
              C 774 281, 748 309, 703 326
              C 651 346, 585 348, 523 344
              C 462 340, 406 332, 363 312
              C 328 296, 305 271, 299 241
              C 293 211, 301 181, 320 158
              C 326 149, 332 139, 340 132
              Z
            "
            fill="#9b7a53"
            opacity="0.96"
          />

          {/* Cyprus */}
          <path
            d="
              M 565 401
              C 586 393, 611 392, 631 401
              C 612 412, 587 414, 565 401
              Z
            "
            fill="#9b7a53"
            opacity="0.96"
          />

          {/* Levant */}
          <path
            d="
              M 618 228
              C 642 224, 658 231, 665 249
              C 670 262, 670 279, 673 301
              C 677 329, 684 358, 689 389
              C 694 423, 696 454, 690 485
              C 684 516, 669 541, 648 550
              C 633 556, 621 548, 618 532
              C 615 512, 616 487, 612 461
              C 606 419, 594 380, 589 340
              C 584 300, 588 268, 598 245
              C 603 235, 609 229, 618 228
              Z
            "
            fill="#9b7a53"
            opacity="0.96"
          />

          {/* Sinai */}
          <path
            d="
              M 599 505
              C 626 484, 670 476, 718 480
              C 761 484, 794 499, 808 526
              C 821 550, 812 581, 788 604
              C 761 629, 717 642, 670 639
              C 626 636, 593 621, 580 594
              C 567 568, 575 531, 599 505
              Z
            "
            fill="#9b7a53"
            opacity="0.96"
          />

          {/* Egypt / Nile delta */}
          <path
            d="
              M 730 493
              C 775 478, 833 478, 881 491
              C 920 502, 947 524, 953 551
              C 958 575, 945 598, 917 615
              C 884 636, 835 645, 786 641
              C 741 638, 699 623, 678 599
              C 661 580, 657 555, 668 534
              C 679 514, 699 503, 730 493
              Z
            "
            fill="#9b7a53"
            opacity="0.96"
          />

          {/* Arabia / east desert */}
          <path
            d="
              M 713 262
              C 778 245, 855 251, 916 278
              C 968 301, 1000 341, 1005 389
              C 1011 439, 991 484, 947 516
              C 902 549, 837 566, 765 563
              C 697 560, 638 542, 602 508
              C 574 481, 564 444, 570 402
              C 576 358, 597 321, 633 295
              C 654 281, 680 270, 713 262
              Z
            "
            fill="#9b7a53"
            opacity="0.96"
          />

          {/* Mesopotamia */}
          <path
            d="
              M 792 142
              C 841 127, 904 128, 955 145
              C 997 159, 1025 184, 1031 214
              C 1037 245, 1024 274, 996 295
              C 966 318, 919 330, 869 329
              C 819 328, 776 314, 748 289
              C 724 268, 714 241, 719 214
              C 724 185, 745 159, 776 146
              C 781 144, 786 143, 792 142
              Z
            "
            fill="#9b7a53"
            opacity="0.96"
          />

          {/* Armenia / Ararat */}
          <path
            d="
              M 680 82
              C 709 69, 747 67, 778 78
              C 757 96, 719 104, 682 99
              C 666 97, 665 88, 680 82
              Z
            "
            fill="#9b7a53"
            opacity="0.96"
          />

          {/* Persian plateau */}
          <path
            d="
              M 980 118
              C 1024 105, 1074 108, 1110 124
              C 1145 139, 1165 166, 1164 197
              C 1163 230, 1142 259, 1105 278
              C 1063 299, 1008 303, 960 290
              C 919 279, 890 255, 883 224
              C 876 193, 889 164, 919 143
              C 936 131, 956 124, 980 118
              Z
            "
            fill="#9b7a53"
            opacity="0.96"
          />
        </g>

        {/* coastal hint / inland sea highlight */}
        <path
          d="
            M 248 182
            C 345 141, 497 133, 639 162
            C 706 175, 760 194, 803 226
            C 748 211, 668 201, 580 205
            C 466 210, 374 230, 305 230
            C 272 230, 252 214, 248 182
            Z
          "
          fill="#ead0a7"
          opacity="0.22"
        />

        {/* active region shading */}
        {mapRegions.map((region) => {
          const eraActive = eraRegionIds.has(region.id);
          const selectedActive = selectedRegionIds.has(region.id);

          if (!eraActive && !selectedActive) return null;

          return (
            <path
              key={region.id}
              d={polygonPath(region.points)}
              fill={selectedActive ? "#8f2f2f" : "#8c6a42"}
              fillOpacity={selectedActive ? 0.26 : 0.14}
              stroke={selectedActive ? "#7a2323" : "#6a4f33"}
              strokeOpacity={selectedActive ? 0.55 : 0.22}
              strokeWidth={selectedActive ? 2.2 : 1.2}
            />
          );
        })}

        {/* routes */}
        {mapRoutes.map((route) => {
          const active = activeRouteIds.has(route.id);
          if (!active) return null;

          return (
            <polyline
              key={route.id}
              points={polylinePoints(route.points)}
              fill="none"
              stroke="#8b1e1e"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="10 8"
              opacity="0.9"
              filter="url(#tinyShadow)"
            />
          );
        })}

        {/* place markers */}
        {visiblePlaces.map((place) => {
          const isPrimary = primaryPlaceIds.has(place.id);
          const isSecondary = secondaryPlaceIds.has(place.id);

          return (
            <g key={place.id}>
              <circle
                cx={sx(place.x)}
                cy={sy(place.y)}
                r={isPrimary ? 7.5 : 5.5}
                fill={isPrimary ? "#8b1e1e" : "#6f5136"}
                stroke="#f7eddc"
                strokeWidth="2.3"
                filter="url(#tinyShadow)"
              />
              <text
                x={sx(place.x) + (place.labelDx ?? 10)}
                y={sy(place.y) + (place.labelDy ?? -8)}
                className="fill-[#2f2218] font-semibold"
                style={{ fontSize: isPrimary ? 15 : 13 }}
              >
                {place.label}
              </text>
            </g>
          );
        })}

        {/* border */}
        <rect
          x="8"
          y="8"
          width={VIEWBOX_W - 16}
          height={VIEWBOX_H - 16}
          rx="20"
          ry="20"
          fill="none"
          stroke="#8e7457"
          strokeOpacity="0.46"
          strokeWidth="2"
        />
      </svg>

      <div className="pointer-events-none absolute left-4 top-4 z-20 rounded-xl border border-[#b79d78] bg-[#f7efdf]/88 px-3 py-2 text-xs text-[#4f4031] shadow-[0_8px_18px_rgba(70,48,26,0.08)]">
        <div className="font-semibold uppercase tracking-[0.18em] text-[#7b654f]">
          Atlas Key
        </div>
        <div className="mt-2 flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full bg-[#8b1e1e]" />
          <span>Primary book location</span>
        </div>
        <div className="mt-1 flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full bg-[#6f5136]" />
          <span>Secondary book location</span>
        </div>
        <div className="mt-1 flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full bg-[#8c6a42]" />
          <span>Era / regional focus</span>
        </div>
        <div className="mt-1 flex items-center gap-2">
          <span className="inline-block h-[3px] w-5 rounded-full bg-[#8b1e1e]" />
          <span>Route</span>
        </div>
      </div>

      <div className="absolute bottom-4 right-4 z-20 rounded-xl border border-[#b79d78] bg-[#f7efdf]/88 px-3 py-2 text-right text-xs text-[#4f4031] shadow-[0_8px_18px_rgba(70,48,26,0.08)]">
        <div className="font-semibold uppercase tracking-[0.18em] text-[#7b654f]">
          Active Period
        </div>
        <div className="mt-1 text-sm font-semibold text-[#3b2d21]">{eraLabel}</div>
        <div>{eraRange}</div>
        {selectedBookTitle && (
          <div className="mt-2 border-t border-[#ceb89a] pt-2">
            <div className="uppercase tracking-[0.16em] text-[#7b654f]">Book Focus</div>
            <div className="mt-1 text-sm font-semibold text-[#3b2d21]">
              {selectedBookTitle}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}