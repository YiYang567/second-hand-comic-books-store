type ButtonProps = {
    children: React.ReactNode;
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
    onClick?: () => void;
}

export default function Button ({
    children,
    type = "button",
    disabled=false,
    onClick,
}: ButtonProps) {
    return (
        <button
         type={type}
         disabled={disabled}
         onClick={onClick}
         className="primary-button"
         >
            {children}
         </button>
    );
}