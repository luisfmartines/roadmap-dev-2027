import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

/** Base comum: traço em currentColor, decorativo por padrão. */
function Icon({ size = 16, children, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function ChevronIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6 4l4 4-4 4" />
    </Icon>
  );
}

export function PencilIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M10.5 2.5l3 3L6 13H3v-3l7.5-7.5z" />
      <path d="M9 4l3 3" />
    </Icon>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M5 3.5v9l7-4.5-7-4.5z" />
    </Icon>
  );
}

export function DocumentIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 1.75h5.25L12.5 5v9.25h-8.5V1.75z" />
      <path d="M9 1.75V5.25h3.5M6 8.5h4.5M6 11h4.5" />
    </Icon>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 8.5l3.25 3.25L13 5" />
    </Icon>
  );
}

export function XIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 4l8 8M12 4l-8 8" />
    </Icon>
  );
}

/** Marca do título: três marcos ligados por um caminho. */
export function RouteIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="3.5" cy="3.5" r="1.75" />
      <circle cx="12.5" cy="8" r="1.75" />
      <circle cx="3.5" cy="12.5" r="1.75" />
      <path d="M5.25 3.5h3.5a2.25 2.25 0 010 4.5h1.95M10.75 8h-3.5a2.25 2.25 0 000 4.5h-2" />
    </Icon>
  );
}

/** Seta para fora da caixa: link que abre em nova aba. */
export function ExternalIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M9 3h4v4" />
      <path d="M13 3L7.5 8.5" />
      <path d="M11 9.5V13H3V5h3.5" />
    </Icon>
  );
}

/** Tema claro. */
export function SunIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="8" cy="8" r="2.75" />
      <path d="M8 1.5v1.25M8 13.25v1.25M1.5 8h1.25M13.25 8h1.25M3.4 3.4l.9.9M11.7 11.7l.9.9M3.4 12.6l.9-.9M11.7 4.3l.9-.9" />
    </Icon>
  );
}

/** Tema escuro. */
export function MoonIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M13.5 9.6A5.75 5.75 0 016.4 2.5a5.75 5.75 0 107.1 7.1z" />
    </Icon>
  );
}

/** Bandeira: marco do trimestre. */
export function FlagIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3.5 14.25V2" />
      <path d="M3.5 2.5h8.25l-1.75 3 1.75 3H3.5" />
    </Icon>
  );
}
