import Header from './components/Header';
import ProfileList from './components/ProfileList';
import Footer from './components/Footer';
import { profiles } from './data/profiles';

function App() {
  const handleContact = (name) => {
    alert(`Contacting ${name}`);
  };

  return (
    <>
      <Header
        title="Developer Profiles"
        subtitle="CS-301L: React Basics, Components, Props & Styling"
      />
      <ProfileList profiles={profiles} onContact={handleContact} />
      <Footer />
    </>
  );
}

export default App;