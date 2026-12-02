import styles from './ProfileCard.module.css';
import SkillList from './SkillList';

function ProfileCard({
  name,
  role,
  level,
  isAvailable = true,
  skills = [],
  email,
  onContact,
  children,
}) {
  const cardClass = `${styles.card} ${isAvailable ? styles.available : styles.unavailable}`;

  return (
    <article className={cardClass}>
      <div>
        <p className={`${styles.statusBadge} ${isAvailable ? styles.availableText : styles.unavailableText}`}>
          {isAvailable ? '● Available' : '● Not available'}
        </p>

        <h2 className={styles.name}>{name}</h2>
        <p className={styles.role}>{role}</p>
        <p className={styles.email}>{email}</p>

        <SkillList skills={skills} />

        <div className={styles.track}>
          <div className={styles.bar} style={{ width: `${level}%` }} />
        </div>
        <p className={styles.levelText}>Skill Level: {level}%</p>

        {children && <div className={styles.childrenBox}>{children}</div>}
      </div>

      <button
        className={styles.button}
        disabled={!isAvailable}
        onClick={() => onContact(name)}
      >
        {isAvailable ? 'Contact' : 'Not available'}
      </button>
    </article>
  );
}

export default ProfileCard;