const variantStyles = {
  primary:
    "px-8 py-3 bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 transition",
  secondary:
    "px-8 py-3 border border-gray-500 rounded-lg hover:border-white transition",
};

function Button({ children, variant = "primary", className = "" }) {
  return (
    <button className={`${variantStyles[variant]} ${className} cursor-pointer`}>
      {children}
    </button>
  );
}

export default Button;
