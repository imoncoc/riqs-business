import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';

type HugeIconProps = {
  icon: IconSvgElement;
  size?: number;
  className?: string;
  strokeWidth?: number;
};

/** The only icon component used in this project. Glyphs come from `@hugeicons/core-free-icons`. */
const HugeIcon = ({ icon, size = 20, className, strokeWidth = 1.75 }: HugeIconProps) => (
  <HugeiconsIcon
    icon={icon}
    size={size}
    strokeWidth={strokeWidth}
    color="currentColor"
    className={className}
    aria-hidden
  />
);

export default HugeIcon;
