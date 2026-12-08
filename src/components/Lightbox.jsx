export default function Lightbox() {
  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image preview">
      <button className="lightbox-close" aria-label="Close preview">
        {" "}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>{" "}
      </button>{" "}
      <img alt="" />
      <p className="lightbox-caption" />
    </div>
  );
}
