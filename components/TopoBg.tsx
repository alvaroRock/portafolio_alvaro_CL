const lines = Array.from({ length: 10 }, (_, i) => {
  const y = 80 + i * 55;
  return `M-40 ${y + 40}C120 ${y - 40} 220 ${y + 60} 360 ${y + 10}S600 ${y - 70} 760 ${y - 10} 900 ${y + 60} 960 ${y + 20}`;
});
export default function TopoBg() {
  return (
    <svg className="topo" viewBox="0 0 900 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {lines.map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}
