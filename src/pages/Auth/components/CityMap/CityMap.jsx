import styles from "./CityMap.module.scss";

const CityMap = ({ theme, variant = "home" }) => {
  const isDark = theme === "dark";

  const hasRoute = [
    "route",
    "tracking",
    "captain",
    "destination",
  ].includes(variant);

  const hasMyLoc = [
    "home",
    "route",
    "pickup",
  ].includes(variant);

  const hasCaptain = [
    "captain",
    "tracking",
  ].includes(variant);

  const hasPickup = [
    "route",
    "tracking",
    "captain",
    "pickup",
    "destination",
  ].includes(variant);

  const hasDest = [
    "route",
    "tracking",
    "destination",
  ].includes(variant);

  return (
    <svg
      viewBox="0 0 390 420"
      preserveAspectRatio="xMidYMid slice"
      className={`${styles.map} ${isDark ? styles.dark : ""}`}
    >
      <defs>

        {/* Route gradient */}
        <linearGradient
          id="ridexRoute"
          x1="0%"
          y1="100%"
          x2="100%"
          y2="0%"
        >
          <stop
            offset="0%"
            stopColor="#4F46E5"
          />

          <stop
            offset="100%"
            stopColor="#06B6D4"
          />
        </linearGradient>

        {/* Map glow */}
        <filter id="mapGlow">
          <feGaussianBlur
            in="SourceGraphic"
            stdDeviation="3.5"
            result="blur"
          />

          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Location pulse */}
        <radialGradient
          id="locPulse"
          cx="50%"
          cy="50%"
          r="50%"
        >
          <stop
            offset="0%"
            stopColor="rgba(79,70,229,0.28)"
          />

          <stop
            offset="100%"
            stopColor="rgba(79,70,229,0)"
          />
        </radialGradient>

        {/* Bottom fade */}
        <linearGradient
          id="mapFade"
          x1="0%"
          y1="60%"
          x2="0%"
          y2="100%"
        >
          <stop
            offset="0%"
            stopColor="var(--map-fade)"
            stopOpacity="0"
          />

          <stop
            offset="100%"
            stopColor="var(--map-fade)"
            stopOpacity="0.85"
          />
        </linearGradient>

      </defs>

      {/* =========================
          MAP BASE
      ========================== */}

      <rect
        width="390"
        height="420"
        className={styles.base}
      />

      {/* =========================
          CITY BLOCKS
      ========================== */}

      {[
        [0, 0, 72, 120],
        [79, 0, 72, 120],
        [158, 0, 70, 52],
        [158, 59, 70, 58],
        [235, 0, 72, 52],
        [235, 59, 72, 58],
        [314, 0, 76, 120],

        [0, 127, 72, 62],
        [79, 127, 72, 62],
        [158, 127, 70, 62],
        [235, 127, 72, 62],
        [314, 127, 76, 62],

        [0, 196, 72, 62],
        [79, 196, 72, 62],
        [158, 196, 70, 62],
        [235, 196, 72, 62],
        [314, 196, 76, 62],

        [0, 265, 72, 62],
        [79, 265, 72, 62],
        [158, 265, 70, 62],
        [235, 265, 72, 62],
        [314, 265, 76, 62],

        [0, 334, 72, 86],
        [79, 334, 72, 86],
        [158, 334, 70, 86],
        [235, 334, 72, 86],
        [314, 334, 76, 86],
      ].map(([x, y, w, h], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width={w}
          height={h}
          className={styles.block}
        />
      ))}

      {/* Major horizontal roads */}

      {[0, 120, 189, 258, 327].map((y, i) => (
        <rect
          key={`mh${i}`}
          x="0"
          y={y}
          width="390"
          height="8"
          className={styles.majorRoad}
        />
      ))}

      {/* Major vertical roads */}

      {[0, 72, 151, 228, 307, 390].map((x, i) => (
        <rect
          key={`mv${i}`}
          x={x}
          y="0"
          width="8"
          height="420"
          className={styles.majorRoad}
        />
      ))}

      {/* Minor horizontal roads */}

      {[60, 90, 160, 229].map((y, i) => (
        <rect
          key={`sh${i}`}
          x="0"
          y={y}
          width="390"
          height="3"
          className={styles.minorRoad}
        />
      ))}

      {/* Minor vertical roads */}

      {[36, 116, 194, 271, 346].map((x, i) => (
        <rect
          key={`sv${i}`}
          x={x}
          y="0"
          width="3"
          height="420"
          className={styles.minorRoad}
        />
      ))}

      {/* =========================
          PARKS
      ========================== */}

      <rect
        x="79"
        y="127"
        width="72"
        height="62"
        rx="3"
        opacity="0.9"
        className={styles.park}
      />

      <rect
        x="235"
        y="196"
        width="72"
        height="62"
        rx="3"
        opacity="0.9"
        className={styles.park}
      />

      {/* =========================
          TREES
      ========================== */}

      {!isDark &&
        [
          [105, 148],
          [120, 162],
          [135, 148],
          [150, 162],
          [258, 218],
          [273, 232],
          [288, 218],
          [298, 232],
        ].map(([x, y], i) => (
          <circle
            key={`tree-${i}`}
            cx={x}
            cy={y}
            r="6"
            className={styles.tree}
            opacity="0.6"
          />
        ))}

      {/* =========================
          WATER
      ========================== */}

      <rect
        x="235"
        y="0"
        width="72"
        height="52"
        rx="4"
        opacity="0.9"
        className={styles.water}
      />

      <rect
        x="0"
        y="265"
        width="72"
        height="62"
        rx="4"
        opacity="0.9"
        className={styles.water}
      />

      {/* =========================
          ROUTE
      ========================== */}

      {hasRoute && isDark && (
        <path
          d="M 52 380 C 85 320 140 270 195 215 C 250 160 295 120 342 68"
          className={styles.routeGlow}
        />
      )}

      {hasRoute && (
        <path
          d="M 52 380 C 85 320 140 270 195 215 C 250 160 295 120 342 68"
          className={styles.route}
          filter={isDark ? "url(#mapGlow)" : undefined}
        />
      )}

      {/* =========================
          MY LOCATION
      ========================== */}

      {hasMyLoc && (
        <>
          <circle
            cx="195"
            cy="216"
            r="28"
            className={styles.locationPulse}
          />

          <circle
            cx="195"
            cy="216"
            r="18"
            className={styles.locationOuter}
          />

          <circle
            cx="195"
            cy="216"
            r="10"
            className={styles.location}
          />

          <circle
            cx="195"
            cy="216"
            r="5"
            className={styles.locationCenter}
          />
        </>
      )}

      {/* =========================
          PICKUP
      ========================== */}

      {hasPickup && (
        <g transform="translate(52,380)">
          <circle
            r="13"
            className={styles.pickup}
            filter={isDark ? "url(#mapGlow)" : undefined}
          />

          <circle
            r="6"
            className={styles.markerCenter}
          />
        </g>
      )}

      {/* =========================
          DESTINATION
      ========================== */}

      {hasDest && (
        <g transform="translate(342,68)">
          <circle
            r="13"
            className={styles.destination}
            filter={isDark ? "url(#mapGlow)" : undefined}
          />

          <circle
            r="6"
            className={styles.markerCenter}
          />
        </g>
      )}

      {/* =========================
          CAPTAIN VEHICLE
      ========================== */}

      {hasCaptain && (
        <g transform="translate(168,268)">
          <circle
            r="18"
            className={styles.captain}
            filter={isDark ? "url(#mapGlow)" : undefined}
          />

          <rect
            x="-8"
            y="-5"
            width="16"
            height="9"
            rx="2.5"
            className={styles.captainVehicle}
          />

          <rect
            x="-6"
            y="-10"
            width="12"
            height="7"
            rx="1.5"
            className={styles.captainVehicleSecondary}
          />
        </g>
      )}

      {/* =========================
          CAPTAIN ETA
      ========================== */}

      {variant === "captain" && (
        <g transform="translate(155,240)">
          <rect
            x="-30"
            y="-14"
            width="60"
            height="28"
            rx="14"
            className={styles.captainEta}
          />

          <text
            x="0"
            y="5"
            textAnchor="middle"
            className={styles.captainEtaText}
          >
            4 min
          </text>
        </g>
      )}

      {/* =========================
          NEARBY CAPTAINS
      ========================== */}

      {variant === "home" &&
        [
          [100, 155, -20],
          [268, 98, 15],
          [322, 285, 160],
          [150, 318, -10],
          [325, 195, 45],
          [38, 200, 190],
        ].map(([x, y, rot], i) => (
          <g
            key={`captain-${i}`}
            transform={`translate(${x},${y}) rotate(${rot})`}
            filter={isDark ? "url(#mapGlow)" : undefined}
          >
            <circle
              r="11"
              className={styles.nearbyCaptain}
              opacity={isDark ? 0.9 : 0.75}
            />

            <polygon
              points="0,-5.5 4.5,3.5 -4.5,3.5"
              className={styles.nearbyCaptainIcon}
            />
          </g>
        ))}

      {/* Bottom fade */}

      <rect
        width="390"
        height="420"
        className={styles.bottomFade}
      />
    </svg>
  );
};

export default CityMap;