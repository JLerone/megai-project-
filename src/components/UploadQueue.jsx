
"use client";

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function UploadQueue({
  files,
  onRemove,
  onClear,
  error,
}) {
  return (
    <section className="w-full rounded-2xl border border-slate-200 bg-white p-5 shadow-md">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div>
          <h3 className="font-bold text-slate-900">
            Files Ready to Upload
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            {files.length} of 10 files selected
          </p>
        </div>

        {files.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-medium text-red-500 hover:text-red-700"
          >
            Clear All
          </button>
        )}
      </div>

      {error && (
        <p
          role="alert"
          className="mb-3 rounded-lg bg-red-50 p-3 text-xs text-red-600"
        >
          {error}
        </p>
      )}

      {files.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 p-6 text-center">
          <p className="text-sm text-slate-500">
            No files selected yet.
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Use Upload Files to select documents.
          </p>
        </div>
      ) : (
        <>
          <div className="max-h-64 space-y-2 overflow-y-auto">
            {files.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-lg">
                  📄
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className="truncate text-sm font-semibold text-slate-800"
                    title={item.file.name}
                  >
                    {item.file.name}
                  </p>

                  <p className="mt-1 text-xs text-slate-500">
                    {formatSize(item.file.size)} · Pending
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Remove ${item.file.name}`}
                  className="rounded-lg px-2 py-1 text-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                >
                  ×
                </button>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-lg bg-blue-50 p-3">
            <p className="text-xs text-blue-800">
              ✓ Files selected and ready for upload.
            </p>
            <p className="mt-1 text-xs text-blue-600">
              Server upload will be enabled in the next stage.
            </p>
          </div>
        </>
      )}
    </section>
  );
}
