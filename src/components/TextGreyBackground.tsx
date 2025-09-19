const TextGreyBackground = ({ text, className, textClassName }) => {
  return (
    <div className={className}>
      <p className={textClassName}>{text}</p>
    </div>
  );
};

export default TextGreyBackground;
