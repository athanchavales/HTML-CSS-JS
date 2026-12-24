/* The pictures students can use in their pages. Each one is drawn as an SVG. */
/* ---------- pictures students can use ---------- */
const svg = (b) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">' + b + "</svg>",
  );
const PIC = {
  "rocket.png": svg(
    '<path d="M82 150Q100 215 118 150Z" fill="#ff7a1a"/><path d="M90 150Q100 188 110 150Z" fill="#ffe08a"/><path d="M66 98Q34 122 42 160L74 140Z" fill="#c92f3c"/><path d="M134 98Q166 122 158 160L126 140Z" fill="#93202b"/><path d="M100 10Q146 58 130 152H70Q54 58 100 10Z" fill="#f3f6fa"/><path d="M100 10Q146 58 130 152H104Q122 70 100 10Z" fill="#c3cfdd"/><path d="M100 10Q122 32 130 58H70Q78 32 100 10Z" fill="#e2404d"/><circle cx="100" cy="86" r="18" fill="#35506e"/><circle cx="100" cy="86" r="12" fill="#7fd4f5"/><path d="M92 84Q94 77 101 77" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>',
  ),
  "star.png": svg(
    '<path d="M100 14L126 70 188 78 142 120 154 182 100 151 46 182 58 120 12 78 74 70Z" fill="#ffc93c" stroke="#ffc93c" stroke-width="10" stroke-linejoin="round"/><path d="M100 14L126 70 188 78 142 120 154 182 100 151Z" fill="#f0a31c"/><circle cx="80" cy="102" r="7" fill="#3a2600"/><circle cx="120" cy="102" r="7" fill="#3a2600"/><path d="M84 120Q100 136 116 120" stroke="#3a2600" stroke-width="6" fill="none" stroke-linecap="round"/>',
  ),
  "ship.png": svg(
    '<path d="M70 120L40 190H160L130 120Z" fill="#fff3a8" opacity=".6"/><path d="M60 84Q62 34 100 34T140 84Z" fill="#9fe3f7"/><circle cx="100" cy="68" r="17" fill="#79c65a"/><circle cx="94" cy="66" r="4" fill="#10271d"/><circle cx="107" cy="66" r="4" fill="#10271d"/><ellipse cx="100" cy="102" rx="86" ry="27" fill="#8c7ad6"/><path d="M14 102a86 27 0 00172 0Q100 122 14 102Z" fill="#5f4eab"/><circle cx="50" cy="104" r="7" fill="#ffd166"/><circle cx="100" cy="112" r="7" fill="#ffd166"/><circle cx="150" cy="104" r="7" fill="#ffd166"/>',
  ),
  "planet.png": svg(
    '<path d="M30 122Q-14 160 40 156 120 148 176 84 206 42 156 62" fill="none" stroke="#f1d08a" stroke-width="13"/><circle cx="100" cy="100" r="58" fill="#ef7d57"/><path d="M142 60A58 58 0 0162 144Q128 138 142 60Z" fill="#c4543a"/><path d="M50 84Q90 98 138 76" stroke="#ffb08f" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M36 154Q120 146 172 84" fill="none" stroke="#f1d08a" stroke-width="13"/>',
  ),
};
