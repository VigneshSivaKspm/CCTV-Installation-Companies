export const TECH_COMPARISON_ROWS = [
  {
    consideration: 'Video Transmission',
    analog: 'Compatible analog video system',
    ip: 'Network-based video system',
  },
  {
    consideration: 'Recording Equipment',
    analog: 'Compatible DVR concept',
    ip: 'Compatible NVR or network recording concept',
  },
  {
    consideration: 'Configuration',
    analog: 'Equipment-specific',
    ip: 'Network- and equipment-specific',
  },
  {
    consideration: 'Expansion',
    analog: 'Depends on system capacity',
    ip: 'Depends on system architecture',
  },
  {
    consideration: 'Image Characteristics',
    analog: 'Model-dependent',
    ip: 'Model-dependent',
  },
  {
    consideration: 'Professional Assessment',
    analog: 'Required',
    ip: 'Required',
  },
];

export const SUITABILITY_FACTORS = [
  'Property requirements',
  'Equipment compatibility',
  'Existing infrastructure',
  'Intended security objectives',
  'Cybersecurity considerations',
  'Appropriate professional assessment',
];

export const RESOLUTION_CONCEPTS = [
  {
    id: '2mp',
    label: '2 MP',
    title: '2 MP Camera Concept',
    nominalDetail: 'Standard Full HD (1920 × 1080 nominal)',
    image: '/images/env-corridor.webp',
    alt: 'Architectural corridor illustrating general 2 MP camera framing concept',
    summary:
      'Commonly explored for compact indoor rooms, small hallways and close-range entry checkpoints where broad activity awareness is sufficient.',
    gridScale: 'Standard Grid Density',
  },
  {
    id: '4mp',
    label: '4 MP',
    title: '4 MP Camera Concept',
    nominalDetail: 'Quad-class Detail (2560 × 1440 nominal)',
    image: '/images/env-office-reception.webp',
    alt: 'Empty office reception illustrating general 4 MP camera framing concept',
    summary:
      'Frequently considered for general residential driveways, office receptions and commercial lobbies balancing detail with storage demand.',
    gridScale: 'Balanced Detail Density',
  },
  {
    id: '5mp',
    label: '5 MP',
    title: '5 MP Camera Concept',
    nominalDetail: 'Enhanced Aspect Detail (2560 × 1920 nominal)',
    image: '/images/env-retail.webp',
    alt: 'Empty retail store interior illustrating general 5 MP camera framing concept',
    summary:
      'Often evaluated for taller vertical spaces, retail aisles and entrance foyers where extra vertical field clarity is helpful.',
    gridScale: 'High Vertical Density',
  },
  {
    id: '8mp',
    label: '8 MP',
    title: '8 MP Camera Concept',
    nominalDetail: '4K Ultra-class Detail (3840 × 2160 nominal)',
    image: '/images/env-warehouse.webp',
    alt: 'Empty warehouse interior illustrating general 8 MP camera framing concept',
    summary:
      'Explored for expansive wide-area environments such as warehouse interiors and large commercial concourses, paired with matching storage capacity.',
    gridScale: 'Ultra-Wide Detail Density',
  },
];

export const QUALITY_FACTORS = [
  'Lens characteristics',
  'Lighting',
  'Sensor performance',
  'Image processing',
  'Installation conditions',
  'Equipment configuration',
];
