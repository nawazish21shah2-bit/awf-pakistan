export default function RootLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-16"
    >
      <div className="flex flex-col items-center max-w-sm w-full text-center space-y-6">
        {/* Animated Brand Pulse / Spinner */}
        <div className="relative w-16 h-16 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-gray-100 animate-ping opacity-25" />
          <div className="w-14 h-14 rounded-full border-4 border-accent/20 border-t-accent animate-spin" />
          <div className="absolute w-3 h-3 rounded-full bg-primary" />
        </div>

        {/* Status text */}
        <div className="space-y-1.5">
          <p className="text-base font-display font-bold text-primary tracking-tight">
            Loading AWF Pakistan
          </p>
          <p className="text-xs text-muted">
            Please wait a moment while we load the latest information...
          </p>
        </div>

        {/* Skeleton lines */}
        <div className="w-full space-y-2.5 pt-2">
          <div className="h-3 bg-gray-100 rounded-full animate-pulse w-3/4 mx-auto" />
          <div className="h-2.5 bg-gray-100/70 rounded-full animate-pulse w-1/2 mx-auto" />
        </div>
      </div>
    </div>
  );
}
