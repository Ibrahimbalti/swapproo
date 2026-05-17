import SvgIcon from '@mui/material/SvgIcon';

const SortIcon = ({ active, direction, ...props }) => {
  const upColor = active && direction === 'asc' ? '#0A0A0A' : '#737373';
  const downColor = active && direction === 'desc' ? '#0A0A0A' : '#737373';
  const upStroke = active && direction === 'asc' ? '2.5' : '1.8';
  const downStroke = active && direction === 'desc' ? '2.5' : '1.8';

  return (
    <SvgIcon {...props} viewBox="0 0 16 16">
      <path d="M8 1.5L12 5" stroke={upColor} strokeWidth={upStroke} strokeLinecap="round" fill="none" />
      <path d="M8 1.5L4 5" stroke={upColor} strokeWidth={upStroke} strokeLinecap="round" fill="none" />
      <line x1="3" y1="8" x2="13" y2="8" stroke="#737373" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 14.5L12 11" stroke={downColor} strokeWidth={downStroke} strokeLinecap="round" fill="none" />
      <path d="M8 14.5L4 11" stroke={downColor} strokeWidth={downStroke} strokeLinecap="round" fill="none" />
    </SvgIcon>
  );
};

export default SortIcon;
