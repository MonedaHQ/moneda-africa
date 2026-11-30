import Section from '@/components/Section';
import Image from 'next/image';

import styles from './styles/corevalues.module.css';
import WordAnimator from '@/components/WordAnimator';
import AnimatedLineHorizontal from '@/components/AnimatedLineHorizontal';
import Metadata from '@/components/Metadata';

const imageData = {
  src: 'https://bumblebee-dev-files.s3.amazonaws.com/z7l737-relief.jpg',
  artistName: 'Adeniyi Akingbade',
  artistUrl:
    'https://www.1952africa.art/artists/cc2b7551-be31-4464-af35-8e119a34f7ec',
  work: 'Relief',

  workUrl:
    'https://www.1952africa.art/works/44eee403-dee1-4e5b-b578-d94f6f83327a',
};

function CoreValues() {
  const corevalues = [
    {
      heading: 'African',
      value:
        'To us, being African is more than skin color. It is a joint belief in the history and power of our lands to sustain us. It speaks to the power of the collective, over individual gains.',
    },
    {
      heading: 'Ethical  - We Fear God',
      value:
        'Have you ever seen someone who tells the truth even when it does not benefit him? We see that every day at Moneda. We call this unusual behavior, radical honesty. We believe true impact can only be made by ethical people.',
    },
    {
      heading: 'Resilient - Always 100%',
      value: 'Failure is alien to us and we refuse to understand it.',
    },
    {
      heading: 'Leaders',
      value:
        'The Moneda mindset makes no excuses. It seeks out and sails through uncharted waters.',
    },
    {
      heading: 'Continuous Learners',
      value:
        'Curiosity does not kill here - it elevates. We encourage curious minds and consistently strive to expand our knowledge to extraordinary lengths. We never stop learning.',
    },
  ];

  return (
    <Section>
      <div className={styles.backgroundImage}>
        <Image
          src={imageData.src}
          width={1575}
          height={1183.79}
          alt={imageData.work}
          draggable={false}
        />
        <Metadata
          work={imageData.work}
          workUrl={imageData.workUrl}
          artistName={imageData.artistName}
          artistUrl={imageData.artistUrl}
        />
      </div>
      <div className={styles.content}>
        <div className={styles.heading}>
          <WordAnimator text=" A Driving Force in African Investment" as="h3" />

          <p>
            We are a leading alternative credit and execution firm supporting
            finance, trade, and commodities across Africa. Since our
            establishment in 2015, we have built a strong position in African
            markets, leveraging deep expertise in physical and financial
            commodities to deliver exceptional value. Our services span three
            sectors: energy, minerals, and construction &amp; critical
            infrastructure, with a focus on critical SMEs in
            natural resource value chains. By aligning global capital with
            African credit and driving innovation through African alternative
            credit, we fuel Africa’s economic transformation, reinforce local
            content in Africa, and create sustainable opportunities for growth.
          </p>
        </div>
        <div className={styles.coreValuesContainer}>
          {corevalues.map((coreValue, index) => (
            <CoreValue
              key={coreValue.heading}
              coreValue={coreValue}
              index={index}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}

function CoreValue({ coreValue, index }) {
  const { heading, value } = coreValue;

  return (
    <div className={styles.coreValueContainer}>
      <AnimatedLineHorizontal width={80} index={index} />
      <div className={styles.valueHeading}>
        <p>We are</p>
        <h4>{heading}</h4>
      </div>
      <p>{value}</p>
    </div>
  );
}

export default CoreValues;
