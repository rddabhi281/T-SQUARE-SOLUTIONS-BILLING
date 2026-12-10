import QRCode from 'qrcode';
import { useEffect, useState } from 'react';

interface UpiQrCodeProps {
  uri: string;
  size?: number;
}

export function UpiQrCode({ uri, size = 84 }: UpiQrCodeProps) {
  const [svgMarkup, setSvgMarkup] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toString(uri, {
      type: 'svg',
      margin: 1,
      width: size,
      color: {
        dark: '#0F172A',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {
        if (active) setSvgMarkup('');
      });
    return () => {
      active = false;
    };
  }, [uri, size]);

  if (!svgMarkup) {
    return (
      <div
        style={{ width: size, height: size }}
        className="border border-[#E2E8F0] bg-white flex items-center justify-center text-[10px] font-mono text-slate-400"
      >
        UPI QR
      </div>
    );
  }

  return (
    <div
      style={{ width: size, height: size }}
      className="bg-white border border-[#E2E8F0] p-1 rounded shrink-0 [&>svg]:w-full [&>svg]:h-full"
      aria-label="Scannable UPI Payment QR Code"
      dangerouslySetInnerHTML={{ __html: svgMarkup }}
    />
  );
}
