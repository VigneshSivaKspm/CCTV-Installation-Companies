export const CAMERA_SYSTEMS = [
  {
    id: 'dome',
    name: 'Dome CCTV Cameras',
    shortName: 'Dome',
    image: '/images/cam-dome.webp',
    alt: 'Dome CCTV security camera concept mounted on ceiling',
    environment: 'Indoor & Covered Commercial Spaces',
    description:
      'Compact camera concepts commonly associated with appropriate indoor and covered commercial environments.',
    illustrativeApplication:
      'Reception lobbies, elevator foyers, covered residential porches and shared commercial hallways.',
    assessmentConsiderations: [
      'Ceiling height and mounting surface material',
      'Ambient interior lighting and glare control',
      'Protective housing requirements for high-traffic corridors',
    ],
  },
  {
    id: 'bullet',
    name: 'Bullet CCTV Cameras',
    shortName: 'Bullet',
    image: '/images/cam-bullet.webp',
    alt: 'Directional bullet CCTV camera concept on exterior wall',
    environment: 'Exterior Approaches & Driveways',
    description:
      'Directional camera concepts used in suitable residential and commercial settings.',
    illustrativeApplication:
      'Building perimeters, driveway gates, warehouse loading bays and clearly visible deterrent entry points.',
    assessmentConsiderations: [
      'Weather exposure and mounting bracket orientation',
      'Appropriate field-of-view boundaries excluding neighbouring properties',
      'Conduit protection for exterior cabling runs',
    ],
  },
  {
    id: 'turret',
    name: 'Turret Cameras',
    shortName: 'Turret',
    image: '/images/cam-turret.webp',
    alt: 'Compact turret CCTV camera hardware concept',
    environment: 'Versatile Residential & Commercial',
    description:
      'Compact surveillance equipment concepts offering flexible installation possibilities.',
    illustrativeApplication:
      'Under-eave residential installations, retail entrances and compact office corridors where clean aesthetics matter.',
    assessmentConsiderations: [
      'Ball-and-socket angle flexibility for wall or ceiling soffits',
      'Infrared reflection clearance near adjacent walls',
      'Compatible analog or IP recorder matching',
    ],
  },
  {
    id: 'ptz',
    name: 'PTZ Cameras',
    shortName: 'PTZ',
    image: '/images/cam-ptz.webp',
    alt: 'Pan-tilt-zoom PTZ security camera mounted on commercial structure',
    environment: 'Large Open Commercial & Industrial Grounds',
    description:
      'Camera concepts featuring pan, tilt and zoom functionality where supported by actual equipment.',
    illustrativeApplication:
      'Large commercial parking lots, expansive warehouse yards and multi-bay logistics aprons managed by authorised operators.',
    assessmentConsiderations: [
      'Structural pole or corner mount stability and power requirements',
      'Defined privacy masking zones around neighbouring spaces',
      'Compatible controller or NVR PTZ protocol support',
    ],
  },
  {
    id: 'indoor-ip',
    name: 'Indoor IP Cameras',
    shortName: 'Indoor IP',
    image: '/images/cam-indoor-ip.webp',
    alt: 'Modern indoor network IP camera mounted in clean office space',
    environment: 'Networked Commercial & Office Interiors',
    description:
      'Network-based cameras designed for appropriate indoor security applications.',
    illustrativeApplication:
      'Shared office lobbies, retail point-of-sale counters and server room access corridors.',
    assessmentConsiderations: [
      'Structured Ethernet cabling and Power-over-Ethernet (PoE) switch capacity',
      'Network segmentation and authorised credential management',
      'NVR bandwidth and storage allocation',
    ],
  },
  {
    id: 'outdoor-ip',
    name: 'Outdoor IP Cameras',
    shortName: 'Outdoor IP',
    image: '/images/cam-outdoor-ip.webp',
    alt: 'Weather-ready outdoor IP security camera on building exterior',
    environment: 'Exterior Building & Industrial Perimeters',
    description:
      'Camera concepts intended for suitable external environments, subject to verified equipment specifications.',
    illustrativeApplication:
      'Commercial building exteriors, gatehouses, institutional campuses and warehouse exterior approaches.',
    assessmentConsiderations: [
      'Environmental ingress protection rating suited to local climate',
      'Night-time architectural illumination conditions',
      'Surge protection and sealed outdoor junction boxes',
    ],
  },
  {
    id: 'wireless',
    name: 'Wireless Camera Concepts',
    shortName: 'Wireless',
    image: '/images/cam-wireless.webp',
    alt: 'Compact wireless security camera concept on modern shelf',
    environment: 'Selective Residential & Small Office Areas',
    description:
      'Illustrative cameras using supported wireless connectivity arrangements.',
    illustrativeApplication:
      'Finished residential interiors or small studios where structural cabling alterations are impractical.',
    assessmentConsiderations: [
      'Local wireless signal strength, wall attenuation and interference',
      'Dedicated power outlet availability or battery servicing schedule',
      'Encrypted wireless network configuration and password hygiene',
    ],
  },
  {
    id: 'doorbell',
    name: 'Video Doorbells',
    shortName: 'Doorbells',
    image: '/images/cam-doorbell.webp',
    alt: 'Modern video doorbell entry-monitoring hardware at front door',
    environment: 'Residential & Small Office Entrances',
    description:
      'Entry-monitoring concepts that should respect visitors’ privacy and applicable requirements.',
    illustrativeApplication:
      'Front door visitor verification, apartment entryways and small office reception doors.',
    assessmentConsiderations: [
      'Appropriate framing limited to the immediate entrance threshold',
      'Clear visitor awareness and responsible audio/notice considerations',
      'Existing chime wiring or stable entrance connectivity',
    ],
  },
];
