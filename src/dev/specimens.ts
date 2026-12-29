// Keep samples local to the review page. The third field identifies the shared CSS class.
export const groups = [
  {
    name: 'Headings',
    samples: [
      ['Display', 'Right connections.\nReal roles.\nResults delivered.', 'type-display'],
      ['Heading XL', 'Relationships before transactions.', 'type-heading-xl'],
      ['Heading L', 'About Volum', 'type-heading-l'],
      ['Heading M', 'Transformation & Strategic Execution', 'type-heading-m'],
      ['Heading S', 'The same partner before and after closing.', 'type-heading-s'],
    ],
  },
  {
    name: 'Body',
    samples: [
      ['Hero description', 'Your partner in M&A deals and business change. We connect the right people, take real roles and stay until agreed results are delivered.', 'hero-description'],
      ['Body L', 'Three practices, one partner. Each can stand alone or connect with the others when a deal or change needs it.', 'type-body-l'],
      ['Body M', 'Volum Partners works with founders, owners and investors of European mid-market companies. We find the right deal partners and take key roles in M&A deals, integration and internal change. Across teams, countries and cultures, we stay until agreed results are delivered.', 'type-body-m'],
      ['Body S', 'We work through a network of experienced partners and bring together the right team for each engagement.', 'type-body-s'],
      ['Caption', 'Irina Rudenko, Founder & CEO', 'type-caption'],
    ],
  },
  {
    name: 'UI',
    samples: [
      ['Eyebrow', 'Synergy Orchestration', 'eyebrow'],
      ['Navigation', 'Practices    Why Volum    Partners    Volum Network    Contact', 'type-nav'],
      ['Button', "Let's connect", 'type-button'],
      ['Label', 'Before and during the deal', 'type-label'],
      ['Editorial label', 'Our mission', 'type-label type-editorial-label'],
      ['Micro', 'copy', 'type-micro'],
    ],
  },
  {
    name: 'Editorial',
    samples: [
      ['Quote', '“Irina knows the tech industry well and has brought several acquisition opportunities to TechMagic through her network. One of those connections led to an acquisition we completed. We’ve appreciated her insight and enjoyed working with her.”', 'type-quote'],
      ['Statement', 'We make 1+1 add up.', 'type-statement'],
      ['Tagline', 'We make 1+1 add up.', 'type-tagline'],
      ['Mission', 'We bring businesses, people and capital together to turn promised value into results.', 'type-mission'],
      ['Practice number', '01', 'type-number'],
      ['Section index', '(02)', 'type-label type-index'],
    ],
  },
] as const;
