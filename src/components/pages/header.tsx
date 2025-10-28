// src/components/Header.tsx
// -----------------------------
// Inline SVG path data
// -----------------------------
const svgPaths = {
  searchCircle:
    "M7.33333 7.33333C9.17428 7.33333 10.6667 5.841 10.6667 4C10.6667 2.15905 9.17428 0.666667 7.33333 0.666667C5.49238 0.666667 4 2.15905 4 4C4 5.841 5.49238 7.33333 7.33333 7.33333ZM14 14L11.1067 11.1067",
  arrowRight: "M2 2L14 8L2 14V2Z",
  refreshPart1: "M8 1.33333V8H12",
  refreshPart2:
    "M14 8C14 11.3137 11.3137 14 8 14C4.68629 14 2 11.3137 2 8C2 4.68629 4.68629 2 8 2C8.53043 2 9.03914 2.10355 9.5 2.29289",
};

// -----------------------------
// Subcomponents
// -----------------------------
function SearchPlaceholder() {
  return (
    <div
      className="absolute bottom-[8.5px] left-[40px] overflow-clip top-[8.5px] w-[396px]"
      data-name="SearchPlaceholder"
    >
      <div className="absolute flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[19px] justify-center leading-[0] left-0 not-italic text-[#717182] text-[12.7px] top-[9.5px] translate-y-[-50%] w-[213.76px]">
        <p className="leading-[normal]">Search hospitals, doctors, reports...</p>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div
      className="absolute bg-[#f5f6f8] h-[36px] left-0 overflow-clip right-0 rounded-[8px] top-0"
      data-name="Input"
    >
      <SearchPlaceholder />
    </div>
  );
}

function SearchIcon() {
  return (
    <div
      className="absolute left-[12px] size-[16px] top-1/2 translate-y-[-50%]"
      data-name="SearchIcon"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <path
          d="M14 14L11.1067 11.1067"
          stroke="#717182"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.33333"
        />
        <path
          d={svgPaths.searchCircle}
          stroke="#717182"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.33333"
        />
      </svg>
    </div>
  );
}

function SearchContainer() {
  return (
    <div
      className="absolute h-[36px] left-[24px] right-[638px] top-[calc(50%-0.5px)] translate-y-[-50%]"
      data-name="SearchContainer"
    >
      <Input />
      <SearchIcon />
    </div>
  );
}

function ArrowButtonIcon() {
  return (
    <div
      className="absolute left-[calc(50%+333.92px)] size-[16px] top-[calc(50%-0.5px)] translate-x-[-50%] translate-y-[-50%]"
      data-name="ArrowButtonIcon"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <path
          d={svgPaths.arrowRight}
          stroke="#0A0A0A"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.33333"
        />
      </svg>
    </div>
  );
}

function NotificationIcon() {
  return (
    <div
      className="absolute left-1/2 size-[16px] top-1/2 translate-x-[-50%] translate-y-[-50%]"
      data-name="NotificationIcon"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <path
          d={svgPaths.refreshPart1}
          stroke="#0A0A0A"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.33333"
        />
        <path
          d={svgPaths.refreshPart2}
          stroke="#0A0A0A"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.33333"
        />
      </svg>
    </div>
  );
}

function NotificationButton() {
  return (
    <div
      className="absolute left-[918.92px] rounded-[14px] size-[36px] top-[calc(50%-0.5px)] translate-y-[-50%]"
      data-name="NotificationButton"
    >
      <NotificationIcon />
      <div
        className="absolute bg-[#007bff] right-[8px] rounded-full size-[8px] top-[8px]"
        data-name="Dot"
      />
    </div>
  );
}

function Avatar() {
  return (
    <div
      className="absolute bg-[#007bff] inset-[13.5px_99.08px_14.5px_974.92px] overflow-clip rounded-full"
      data-name="Avatar"
    >
      <div className="absolute flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[21px] justify-center leading-[0] left-[calc(50%+0.095px)] not-italic text-[15.5px] text-center text-white top-[calc(50%-0.5px)] translate-x-[-50%] translate-y-[-50%] w-[21.75px]">
        <p className="leading-[24px]">AD</p>
      </div>
    </div>
  );
}

// -----------------------------
// Main Header Component
// -----------------------------
export default function Header() {
  return (
    <div className="bg-white relative size-full" data-name="Header">
      {/* bottom border */}
      <div
        aria-hidden="true"
        className="absolute border-b border-[rgba(0,0,0,0.1)] inset-0 pointer-events-none"
      />

      {/* left: search bar */}
      <SearchContainer />

      {/* center: arrow button */}
      <ArrowButtonIcon />

      {/* right: notification + user */}
      <NotificationButton />
      <div className="absolute flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[19.5px] justify-center leading-[0] left-[1018.92px] not-italic text-[12.2px] text-neutral-950 top-[23.25px] translate-y-[-50%] w-[67.28px]">
        <p className="leading-[19.5px]">Admin User</p>
      </div>
      <div className="absolute flex flex-col font-['Inter:Regular',_sans-serif] font-normal h-[16.5px] justify-center leading-[0] left-[1018.92px] not-italic text-[#717182] text-[10.3px] top-[41.25px] translate-y-[-50%] w-[66.62px]">
        <p className="leading-[16.5px]">Administrator</p>
      </div>

      {/* rightmost: avatar circle */}
      <Avatar />
    </div>
  );
}
