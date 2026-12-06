import Image from 'next/image';
import { cn } from '@/lib/cn';

type Props = {
  size?: 'xs' | 'sm' | 'md';
  className?: string;
  priority?: boolean;
};

const SIZES = {
  xs: { box: 40, className: 'h-10 w-10' },
  sm: { box: 44, className: 'h-11 w-11' },
  md: { box: 52, className: 'h-[52px] w-[52px]' },
} as const;

/** Gold disc + artisan mark on transparent PNG */
export function BrandEmblem({ size = 'sm', className, priority }: Props) {
  const { box, className: sizeClass } = SIZES[size];

  return (
    <span
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center bg-transparent',
        sizeClass,
        className
      )}
    >
      <Image
        src="/brand/karinama-emblem.png"
        alt="Karinama emblem"
        width={box}
        height={box}
        priority={priority}
        unoptimized
        className="h-full w-full object-contain [filter:drop-shadow(0_2px_8px_rgba(0,0,0,0.35))]"
      />
    </span>
  );
}