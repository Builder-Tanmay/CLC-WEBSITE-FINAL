import { useEffect } from 'react';

const routeMeta = {
  '/': {
    title: 'Child Learning Centre | Pediatric Therapy in Maharashtra',
    description: 'CLC provides occupational therapy, speech therapy, sensory support and special education support across Maharashtra.'
  },
  '/about': {
    title: 'About CLC | Child Learning Centre',
    description: 'Learn about Child Learning Centre and its approach to pediatric therapy.'
  },
  '/services': {
    title: 'Services & Specialised Programs | Child Learning Centre',
    description: 'Explore CLC’s specialised models of treatment, learning & academic development, behavioural & emotional development, and autism programs.'
  },
  '/how-it-works': {
    title: 'How CLC Works | Child Learning Centre',
    description: 'Learn what to expect from a CLC evaluation and therapy visit.'
  },
  '/centres': {
    title: 'CLC Centres | Maharashtra Locations',
    description: 'Find CLC centre addresses, opening hours, phone numbers and directions.'
  },
  '/parents-corner': {
    title: 'Parents Corner | Child Learning Centre',
    description: 'Practical information for parents about pediatric therapy and child development.'
  },
  '/reviews': {
    title: 'CLC Reviews | Child Learning Centre',
    description: 'Information from families who visit CLC.'
  },
  '/careers': {
    title: 'Careers at CLC | Child Learning Centre',
    description: 'Send a career or learning enquiry to Child Learning Centre.'
  },
  '/centre-reviews': {
    title: 'Centre Reviews | Child Learning Centre',
    description: 'Centre review information from Child Learning Centre.'
  },
  '/contact': {
    title: 'Contact CLC | Book an Evaluation',
    description: 'Call, WhatsApp or send a booking enquiry to Child Learning Centre.'
  }
};

export default function useDocumentMeta(pathname) {
  useEffect(() => {
    const meta = routeMeta[pathname] || {
      title: 'Page Not Found | Child Learning Centre',
      description: 'Return to Child Learning Centre or contact CLC.'
    };
    document.title = meta.title;

    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement('meta');
      description.setAttribute('name', 'description');
      document.head.appendChild(description);
    }
    description.setAttribute('content', meta.description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    const canonicalPath = pathname === '/therapies'
      ? '/services'
      : pathname;
    canonical.setAttribute('href', `https://childlearningcentre.in${canonicalPath}`);
  }, [pathname]);
}
