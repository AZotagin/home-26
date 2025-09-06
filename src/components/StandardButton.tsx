import type { StandardButtonProps } from '../types';

// Деструктурируем props для удобства
const StandardButton = ({ BGcolor, icon, title, btnType, onClick, className }: StandardButtonProps) => {
    // Базовый CSS класс для кнопки Bootstrap
    const baseClass = `btn btn-${BGcolor}`;
    // Объединяем базовый класс с опциональным из props
    const combinedClass = className ? `${baseClass} ${className}` : baseClass;

    return (
        <button
            type="button"
            className={combinedClass}
            onClick={onClick}
            title={title} // Для accessibility и tooltip
        >
            {/* Условный рендеринг содержимого кнопки */}
            {btnType === 'iconButton' ? (
                <i className={`bi bi-${icon}`}></i>
            ) : (
                <span>{title}</span>
            )}
        </button>
    );
};

export default StandardButton;