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
                {/* Dégradé jaune sombre -> ambre */}
                <linearGradient
                    id="mathsGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                >
                    <stop offset="0%" stopColor="#D97706" /> {/* Jaune sombre */}
                    <stop offset="50%" stopColor="#F59E0B" /> {/* Ambre */}
                    <stop offset="100%" stopColor="#B45309" /> {/* Ambre foncé */}
                </linearGradient>

                {/* Dégradé pour l'effet de brillance */}
                <linearGradient
                    id="shineGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                >
                    <stop offset="0%" stopColor="#FCD34D" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                </linearGradient>

                {/* Ombre portée */}
                <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#B45309" floodOpacity="0.3" />
                </filter>

                {/* Lueur interne */}
                <filter id="glow">
                    <feGaussianBlur stdDeviation="1.5" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            {/* Fond arrondi avec dégradé ambre */}
            <rect
                width="100"
                height="100"
                rx="22"
                fill="url(#mathsGradient)"
                filter="url(#shadow)"
            />

            {/* Effet de brillance en haut à gauche */}
            <rect
                width="100"
                height="100"
                rx="22"
                fill="url(#shineGradient)"
            />

            {/* Cercle lumineux décoratif */}
            <circle
                cx="30"
                cy="30"
                r="20"
                fill="rgba(252, 211, 77, 0.15)"
            />

            {/* Chapeau de diplômé (Tuto / Apprentissage) - plus élégant */}
            <path
                d="M 50 18 L 80 32 L 50 46 L 20 32 Z"
                fill="#FEF3C7"
                stroke="#FCD34D"
                strokeWidth="1"
            />
            <path
                d="M 74 38 V 50 C 74 50 65 56 50 56 C 35 56 26 50 26 50 V 38"
                stroke="#FEF3C7"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            {/* Pompon du chapeau */}
            <circle
                cx="50"
                cy="18"
                r="3"
                fill="#FCD34D"
            />

            {/* Symbole Pi (Maths) - plus raffiné */}
            <path
                d="M 37 60 H 63"
                stroke="#FEF3C7"
                strokeWidth="4.5"
                strokeLinecap="round"
            />
            <path
                d="M 42 60 V 76 C 42 78.5 40 80 37 80"
                stroke="#FEF3C7"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M 58 60 V 75 C 58 77.5 60 80 63 80"
                stroke="#FEF3C7"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />

            {/* Courbe sinusoïdale (Touche mathématique dynamique) */}
            <path
                d="M 16 86 Q 30 74, 44 86 T 70 86 T 86 86"
                stroke="rgba(252, 211, 77, 0.5)"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
            />

            {/* Points décoratifs style constellation */}
            <circle cx="20" cy="20" r="2" fill="rgba(252, 211, 77, 0.3)" />
            <circle cx="80" cy="20" r="1.5" fill="rgba(252, 211, 77, 0.3)" />
            <circle cx="85" cy="50" r="1.5" fill="rgba(252, 211, 77, 0.25)" />
            <circle cx="15" cy="50" r="1.5" fill="rgba(252, 211, 77, 0.25)" />
        </svg>
    );
};

export default LogoIcon;