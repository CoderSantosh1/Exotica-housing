export default function Map({ src, title }: { src: string; title: string }) {
  return (
    <div className="map" data-anim="img">
      <iframe title={title} src={src} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
    </div>
  );
}
