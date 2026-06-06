export function MobileFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-6">
      <div
        className="relative bg-black rounded-[3rem] shadow-2xl"
        style={{
          width: "390px",
          height: "844px",
          padding: "12px",
          boxShadow:
            "0 0 0 2px #1a1a1a, 0 30px 80px rgba(0,0,0,0.5), inset 0 0 0 2px #333",
        }}
      >
        {/* Side buttons */}
        <div
          className="absolute bg-gray-700 rounded-full"
          style={{ left: "-3px", top: "120px", width: "3px", height: "32px" }}
        />
        <div
          className="absolute bg-gray-700 rounded-full"
          style={{ left: "-3px", top: "170px", width: "3px", height: "56px" }}
        />
        <div
          className="absolute bg-gray-700 rounded-full"
          style={{ left: "-3px", top: "240px", width: "3px", height: "56px" }}
        />
        <div
          className="absolute bg-gray-700 rounded-full"
          style={{ right: "-3px", top: "180px", width: "3px", height: "80px" }}
        />

        {/* Screen */}
        <div
          className="relative bg-white overflow-hidden"
          style={{
            borderRadius: "2.4rem",
            width: "100%",
            height: "100%",
          }}
        >
          {/* Dynamic Island */}
          <div
            className="absolute top-3 left-1/2 -translate-x-1/2 bg-black rounded-full z-50"
            style={{ width: "126px", height: "37px" }}
          />

          {/* Status bar */}
          <div
            className="absolute top-0 left-0 right-0 flex items-center justify-between px-6 z-40"
            style={{ height: "54px", paddingTop: "14px" }}
          >
            <span className="text-xs font-semibold text-gray-900" style={{ fontSize: "12px" }}>
              9:41
            </span>
            <div className="flex items-center gap-1.5">
              {/* Signal bars */}
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                <rect x="0" y="7" width="3" height="5" rx="0.5" fill="#1a1a1a" />
                <rect x="4.5" y="5" width="3" height="7" rx="0.5" fill="#1a1a1a" />
                <rect x="9" y="2.5" width="3" height="9.5" rx="0.5" fill="#1a1a1a" />
                <rect x="13.5" y="0" width="2.5" height="12" rx="0.5" fill="#1a1a1a" />
              </svg>
              {/* WiFi */}
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                <path d="M8 9.5C8.83 9.5 9.5 10.17 9.5 11S8.83 12.5 8 12.5 6.5 11.83 6.5 11 7.17 9.5 8 9.5z" fill="#1a1a1a"/>
                <path d="M8 6.5C9.93 6.5 11.68 7.28 12.95 8.55L11.54 9.96C10.65 9.07 9.39 8.5 8 8.5S5.35 9.07 4.46 9.96L3.05 8.55C4.32 7.28 6.07 6.5 8 6.5z" fill="#1a1a1a"/>
                <path d="M8 3.5C10.83 3.5 13.38 4.67 15.19 6.57L13.78 7.98C12.35 6.46 10.29 5.5 8 5.5S3.65 6.46 2.22 7.98L0.81 6.57C2.62 4.67 5.17 3.5 8 3.5z" fill="#1a1a1a" opacity="0.5"/>
              </svg>
              {/* Battery */}
              <div className="flex items-center gap-0.5">
                <div className="border border-gray-800 rounded-sm relative" style={{ width: "22px", height: "11px" }}>
                  <div className="absolute inset-0.5 bg-gray-900 rounded-sm" style={{ right: "3px" }} />
                </div>
                <div className="bg-gray-800 rounded-full" style={{ width: "2px", height: "5px" }} />
              </div>
            </div>
          </div>

          {/* App content */}
          <div className="absolute inset-0 overflow-auto" style={{ paddingTop: "54px" }}>
            {children}
          </div>

          {/* Home indicator */}
          <div
            className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/30 rounded-full"
            style={{ width: "134px", height: "5px" }}
          />
        </div>
      </div>
    </div>
  );
}
