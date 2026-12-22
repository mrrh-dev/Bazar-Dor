import React from 'react';
import MarqueeText from 'react-marquee-text';
import 'react-marquee-text/dist/styles.css';
interface Product {
  id: number;
  image: string;
  nameBn: string;
  today: number;
  unit: string;
  change: {
    dir: string;
    pct: number;
  };
}

const unitMap: Record<string, string> = {
  kg: 'কেজি',
  g: 'গ্রাম',
  lbs: 'পাউন্ড',
  pcs: 'টি',
  litre: 'লিটার',
  dozen: 'ডজন',
  piece: 'পিস',
};

const formatUnit = (unit: string) => {
  return unitMap[unit.toLowerCase()] || unit;
};

const formatBengaliNumber = (amount: number) => {
  return new Intl.NumberFormat('bn-BD').format(amount);
};
const marquee = async () => {
  const res = await fetch(
    'https://openapi.programming-hero.com/api/bazardor/products',
  );
  if (!res.ok) throw new Error('fetching is not successful');
  return res.json();
};
const Marquee = async () => {
  const productini = await marquee();
  const product = productini.slice(0, 15);
  return (
    <div className="w-full border-b border-gray-200 bg-gray-50 py-2 dark:border-gray-800 dark:bg-gray-800">
      <MarqueeText direction="right" duration={10}>
        {product.map((item: Product) => {
          const isUp = item.change.dir === 'up';
          const isDown = item.change.dir === 'down';

          return (
            <span
              key={item.id}
              className="mx-6 inline-flex items-center gap-2"
            >
              <span>{item.image}</span>
              <span>{item.nameBn}</span>
              <span>
                {formatBengaliNumber(item.today)} টাকা /{' '}
                {formatUnit(item.unit)}
              </span>
              <span
                className={
                  isUp
                    ? 'text-green-600'
                    : isDown
                      ? 'text-red-600'
                      : 'text-gray-500'
                }
              >
                {isUp ? '▲' : isDown ? '▼' : '—'}{' '}
                {formatBengaliNumber(Math.abs(item.change.pct))}%
              </span>
            </span>
          );
        })}
      </MarqueeText>
    </div>
  );
};

export default Marquee;
