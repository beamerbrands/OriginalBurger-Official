export default function CheckerboardStrip() {
  return (
    <div
      className="w-full h-8 md:h-10"
      style={{
        background: 'repeating-conic-gradient(#2222bf 0% 25%, #ffffff 0% 50%) 0 0 / 2rem 2rem',
      }}
    />
  );
}
