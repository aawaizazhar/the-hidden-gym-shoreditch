import CoachesSection from '@/components/CoachesSection';
import EthosSection from '@/components/EthosSection';
import Footer from '@/components/Footer';
import HeroCover from '@/components/HeroCover';
import HiddenGymShell from '@/components/HiddenGymShell';
import LettersSection from '@/components/LettersSection';
import Navbar from '@/components/Navbar';
import StructuredData from '@/components/StructuredData';

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <Navbar />
      <HiddenGymShell
        heroSlot={<HeroCover />}
        ethosSlot={<EthosSection />}
        coachesSlot={<CoachesSection />}
        lettersSlot={<LettersSection />}
        footerSlot={<Footer />}
      />
    </>
  );
}
