import SkillBadge from './SkillBadge';

function SkillList({ skills = [] }) {
  if (skills.length === 0) {
    return (
      <p style={{ color: '#64748b', fontStyle: 'italic', fontSize: '0.88rem' }}>
        No skills listed
      </p>
    );
  }

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', margin: '10px 0' }}>
      {skills.map((skill) => (
        <SkillBadge key={skill} text={skill} />
      ))}
    </div>
  );
}

export default SkillList;