export function AuthLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-800">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-mint-400" />
        <p className="mt-4 text-sm text-navy-100">Preparing your private space…</p>
      </div>
    </div>
  );
}
