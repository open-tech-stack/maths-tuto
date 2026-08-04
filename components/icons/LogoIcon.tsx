import React from 'react';

interface LogoIconProps extends React.SVGProps<SVGSVGElement> {
    size?: number;
    className?: string;
}

export const LogoIcon: React.FC<LogoIconProps> = ({
    size = 40,
    className = '',
    ...props
}) => {
    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            {...props}
        >
            <defs>
                {/* Dégradé moderne bleu -> violet */}
                <linearGradient
                    id="mathsGradiant"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                >
                    <stop offset="0%" stopColor="#2563EB" />
                    <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
            </defs>

            {/* Fond arrondi léger */}
            <rect
                width="100"
                height="100"
                rx="22"
                fill="url(#mathsGradiant)"
            />

            {/* Chapeau de diplômé (Tuto / Apprentissage) */}
            <path
                d="M 50 20 L 78 33 L 50 46 L 22 33 Z"
                fill="#FFFFFF"
            />
            <path
                d="M 72 38.5 V 50 C 72 50 64 56 50 56 C 36 56 28 50 28 50 V 38.5"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />

            {/* Symbole Pi (Maths) */}
            <path
                d="M 38 60 H 62 M 43 60 V 78 C 43 78 41 81 37 81 M 57 60 V 77 C 57 79.5 59 81 62 81"
                stroke="#FFFFFF"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />

            {/* Courbe sinusoïdale (Touche mathématique dynamique) */}
            <path
                d="M 18 84 Q 30 76, 42 84 T 66 84 T 82 84"
                stroke="rgba(255, 255, 255, 0.4)"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
            />
        </svg>
    );
};

export default LogoIcon;