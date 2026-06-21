interface CustomButtonProps {
    label: string,
    className?: string,
    onClick?: () => void;
}

const CustomButton: React.FC<CustomButtonProps> = ({label, onClick, className}) => {
    return (
        <div onClick={onClick} className={`py-4 bg-homifi hover:bg-homifi-dark text-white text-center rounded-xl transition ${className}`}>
            {label}
        </div>
    );
};

export default CustomButton;