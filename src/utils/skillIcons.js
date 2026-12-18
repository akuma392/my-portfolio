import icons from '../data/icons.json';

const SKILL_KEY_MAP = {
    react: 'react',
    'next.js': 'nextjs',
    nextjs: 'nextjs',
    typescript: 'typescript',
    javascript: 'javascript',
    es6: 'javascript',
    hooks: 'react',
    redux: 'redux',
    'tailwind css': 'tailwindcss',
    tailwind: 'tailwindcss',
    'html / css': 'htmlscss',
    'html / scss': 'htmlscss',
    scss: 'htmlscss',
    sass: 'htmlscss',
    'node.js': 'nodejs',
    nodejs: 'nodejs',
    'express.js': 'expressjs',
    express: 'expressjs',
    mongodb: 'mongodb',
    firebase: 'firebase',
    python: 'python',
    graphql: 'graphql',
    'rest apis': 'rest',
    'rest api': 'rest',
    rest: 'rest',
    'github copilot': 'copilot',
    copilot: 'copilot',
    claude: 'claude',
    'generative ai': 'ai',
    'ai apis': 'ai',
    playwright: 'playwright',
    'git & ci/cd': 'git',
    'git & ci': 'git',
    git: 'git',
    docker: 'docker',
    'ckeditor 5': 'editor',
    'jest / enzyme': 'test',
    jest: 'test',
};

export function getSkillIconConfig(skillName = '') {
    const normalized = skillName.trim().toLowerCase();
    const key = SKILL_KEY_MAP[normalized] || normalized;
    return icons[key] || icons.default;
}

export function SkillIcon({ name, className = 'w-3.5 h-3.5 shrink-0' }) {
    const config = getSkillIconConfig(name);
    const isStroke = config.mode !== 'fill';

    return (
        <svg
            viewBox={config.viewBox || '0 0 24 24'}
            fill={isStroke ? 'none' : 'currentColor'}
            stroke={isStroke ? 'currentColor' : 'none'}
            strokeWidth={isStroke ? '2' : undefined}
            strokeLinecap={isStroke ? 'round' : undefined}
            strokeLinejoin={isStroke ? 'round' : undefined}
            style={config.color ? { color: config.color } : undefined}
            className={className}
            aria-hidden="true"
        >
            {(config.paths || []).map((item, idx) => {
                if (item.type === 'circle') {
                    return (
                        <circle
                            key={idx}
                            cx={item.cx}
                            cy={item.cy}
                            r={item.r}
                            fill={item.fill || 'currentColor'}
                        />
                    );
                }
                if (item.type === 'ellipse') {
                    return (
                        <ellipse
                            key={idx}
                            cx={item.cx}
                            cy={item.cy}
                            rx={item.rx}
                            ry={item.ry}
                            transform={item.transform}
                        />
                    );
                }
                if (item.type === 'rect') {
                    return (
                        <rect
                            key={idx}
                            x={item.x}
                            y={item.y}
                            width={item.width}
                            height={item.height}
                            rx={item.rx || 0}
                        />
                    );
                }
                return <path key={idx} d={item.d} />;
            })}
        </svg>
    );
}