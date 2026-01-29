export default function PageContainer({ title, subtitle, children }) {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {(title || subtitle) && (
        <div>
          {title && (
            <h1 className="text-2xl font-bold">{title}</h1>
          )}
          {subtitle && (
            <p className="text-sm text-gray-400 mt-1">
              {subtitle}
            </p>
          )}
        </div>
      )}

      <div>{children}</div>
    </div>
  );
}
