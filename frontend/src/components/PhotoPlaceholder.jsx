// components/PhotoPlaceholder.jsx
// Temporary placeholder for real Blaisetech project or team photos.

// export default function PhotoPlaceholder({
//   label = 'Add project photo here',
//   height = 180,
// }) {
//   return (
//     <div
//       className="photo-placeholder"
//       style={{ minHeight: `${height}px` }}
//     >
//       <span>📷</span>
//       <p>{label}</p>
//     </div>
//   );
// }

export default function PhotoPlaceholder({
  label = "Add project photo here",
  height = 180,
  image
}) {
  if (image) {
    return (
      <img
        src={image}
        alt={label}
        style={{
          width: "100%",
          height,
          objectFit: "cover",
          borderRadius: "10px"
        }}
      />
    );
  }

  return (
    <div
      className="photo-placeholder"
      style={{ minHeight: height }}
    >
      📷 {label}
    </div>
  );
}