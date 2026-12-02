function SkillBadge({ text, color = '#2563eb' }) {
  const badgeStyle = {
    backgroundColor: color,
    color: '#ffffff',
    padding: '4px 10px',
    borderRadius: '999px',
    fontSize: '0.78rem',
    fontWeight: '600',
    display: 'inline-block',
  };

  return <span style={badgeStyle}>{text}</span>;
}

export default SkillBadge;