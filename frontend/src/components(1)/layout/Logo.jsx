import logoImage from '../../assets/logo.png';

const Logo = ({ className = '' }) => {
  return (
    <div className={`relative ${className}`}>
      <img
        src={logoImage}
        alt="Teikitei Logo"
        className="h-12 w-auto object-contain"
        style={{ maxHeight: '48px' }}
      />
    </div>
  );
};

export default Logo;

