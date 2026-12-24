export default function RouteFallback() {
  return (
    <div className="fb-container fb-page-offset" aria-busy="true">
      <div className="fb-skeleton fb-skeleton-title" />
      <div className="fb-grid" style={{ marginTop: 28 }}>
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="fb-skeleton fb-skeleton-poster" />
        ))}
      </div>
    </div>
  );
}
