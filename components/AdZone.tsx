'use client';
export default function AdZone({ size = '728x90' }: { size?: string }) {
  return <div className="ad-zone">📊 Ad Space — {size}</div>;
}
