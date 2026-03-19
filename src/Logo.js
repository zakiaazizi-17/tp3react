import logo from './logo.png/OIP.webp';

function Logo() {
  return (
    <img 
      src={logo} 
      alt="Logo du site" 
      style={{
        width: '170px',
        height: 'auto',
        borderRadius: '20px',
        boxShadow: '0 4px 8px rgba(161, 23, 23, 0.15)'
      }}
    />
  );
}
export default Logo;