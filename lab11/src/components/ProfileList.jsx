import styles from './ProfileList.module.css';
import ProfileCard from './ProfileCard';

function ProfileList({ profiles, onContact }) {
  return (
    <section className={styles.grid}>
      {profiles.map((dev) => (
        <ProfileCard
          key={dev.id}
          name={dev.name}
          role={dev.role}
          level={dev.level}
          isAvailable={dev.isAvailable}
          skills={dev.skills}
          email={dev.email}
          onContact={onContact}
        >
          {dev.id === 1 && <p>⭐ Mentor of the month</p>}
        </ProfileCard>
      ))}
    </section>
  );
}

export default ProfileList;