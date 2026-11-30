import Section from '@/components/Section';
import styles from './styles/wwdsection.module.css';
import WordAnimator from '@/components/WordAnimator';
import Image from 'next/image';
import Button from '@/components/Button';

import { SlArrowRightCircle } from 'react-icons/sl';

function WWDSection() {
  return (
    // <Section color="brown" paddingTop={false} paddingBottom={false}>
    <div className={styles.container}>
      <div className={styles.contentContainer}>
        <WordAnimator text="What We Do" as="h2" />
        <p>
          Moneda Africa has emerged as a dominant force in Africa&lsquo;s
          dynamic finance and commodities landscape. Since our founding in 2015,
          we have rapidly expanded our reach and expertise, establishing
          ourselves as a trusted partner for businesses, institutions, and
          stakeholders working across the continent&lsquo;s real economy in
          energy, minerals, and construction &amp; critical infrastructure.
          <br />
          <br />
          This collective expertise empowers us to deliver unparalleled insights
          and solutions to enterprise, multinational, and government clients
          worldwide.
        </p>
        {/* <Button variant="link-light">
            Explore What We Do <SlArrowRightCircle />
          </Button> */}
      </div>
      <div className={styles.imageContainer}>
        <Image
          src="/assets/map.png"
          width={734}
          height={507}
          alt="Map of the world"
          draggable={false}
        />
      </div>
    </div>
    // </Section>
  );
}

export default WWDSection;
