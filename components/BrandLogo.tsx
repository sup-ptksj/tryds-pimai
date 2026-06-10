import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  /** Jika true, hanya gambar logo yang muncul (teks & garis disembunyikan) */
  collapsed?: boolean;
  className?: string;
}

export function BrandLogo({ collapsed = false, className }: BrandLogoProps) {
  const whiteLogoSrc = "/logo/white-logo.png";
  const coloredLogoSrc = "/logo/color-logo.png";

  return (
    <div
      className={cn(
        "flex items-center gap-3 select-none overflow-hidden transition-all duration-300 w-fit",
        className,
      )}
    >
      {/* 1. Area Logo */}
      <div className="relative h-12 w-16 shrink-0">
        {/* Mode Light: Tampil Putih, Mode Dark: Disembunyikan */}
        <Image
          src={whiteLogoSrc}
          alt="Logo PT Karya Setia Jaya"
          fill
          className="object-contain block dark:hidden"
          priority
        />
        {/* Mode Light: Disembunyikan, Mode Dark: Tampil Berwarna */}
        <Image
          src={coloredLogoSrc}
          alt="Logo PT Karya Setia Jaya"
          fill
          className="object-contain hidden dark:block"
          priority
        />
      </div>

      {/* 2. Divider & Teks */}
      {!collapsed && (
        <>
          {/* Garis pemisah otomatis mengikuti warna teks (hitam di light, putih di dark) */}
          <div className="h-10 w-0.5 rounded-full shrink-0 bg-background" />

          {/* Area teks tanpa padding, menyesuaikan warna teks dari tema berjalan */}
          <div className="flex flex-col justify-center gap-0.5 h-12 py-0.5 whitespace-nowrap text-background">
            <span className="text-lg font-semibold tracking-tighter leading-none">
              PT. KARYA
            </span>
            <span className="text-lg font-semibold tracking-tighter leading-none">
              SETIA JAYA
            </span>
          </div>
        </>
      )}
    </div>
  );
}
