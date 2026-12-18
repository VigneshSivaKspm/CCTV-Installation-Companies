export const EQUIPMENT_CONCEPTS = [
  {
    id: 'leo-vision-d2',
    name: 'LEO Vision D2',
    category: 'Dome Camera',
    specHighlight: '2 MP imaging concept',
    shortDescription:
      'Fictional compact indoor dome camera concept designed for clean reception and corridor framing.',
    image: '/images/cam-dome.webp',
    alt: 'LEO Vision D2 fictional dome camera demonstration concept',
    specs: {
      'Concept Classification': 'Fictional Demonstration Unit',
      'Imaging Category': '2 MP nominal concept',
      'Form Factor': 'Compact architectural dome',
      'Typical Placement': 'Indoor lobbies & covered thresholds',
      'Recorder Pairing': 'Compatible DVR or NVR (model-dependent)',
    },
    applications:
      'Demonstrates low-profile ceiling mounting for apartments, office lobbies and covered commercial entryways.',
    compatibilityNotes:
      'Actual installation requires verifying signal format (analog vs IP), ceiling mount backing and lighting conditions.',
  },
  {
    id: 'leo-vision-b4',
    name: 'LEO Vision B4',
    category: 'Bullet Camera',
    specHighlight: '4 MP imaging concept',
    shortDescription:
      'Fictional directional exterior bullet camera concept tailored for building approaches and gates.',
    image: '/images/cam-bullet.webp',
    alt: 'LEO Vision B4 fictional bullet camera demonstration concept',
    specs: {
      'Concept Classification': 'Fictional Demonstration Unit',
      'Imaging Category': '4 MP nominal concept',
      'Form Factor': 'Directional exterior bullet housing',
      'Typical Placement': 'Exterior walls, driveways & loading bays',
      'Recorder Pairing': 'Compatible 4 MP+ recording unit',
    },
    applications:
      'Illustrates visible directional deterrence along property driveways, commercial side gates and warehouse aprons.',
    compatibilityNotes:
      'Weather resistance, bracket load rating and boundary-respecting angle alignment must be verified during site assessment.',
  },
  {
    id: 'leo-vision-t5',
    name: 'LEO Vision T5',
    category: 'Turret Camera',
    specHighlight: '5 MP imaging concept',
    shortDescription:
      'Fictional compact turret camera concept combining flexible multi-axis positioning with clean soffit styling.',
    image: '/images/cam-turret.webp',
    alt: 'LEO Vision T5 fictional turret camera demonstration concept',
    specs: {
      'Concept Classification': 'Fictional Demonstration Unit',
      'Imaging Category': '5 MP nominal concept',
      'Form Factor': 'Multi-axis turret enclosure',
      'Typical Placement': 'Residential eaves & retail entries',
      'Recorder Pairing': 'Compatible 5 MP+ DVR/NVR concept',
    },
    applications:
      'Represents adaptable under-eave and wall-mount placements for retail storefronts and modern residences.',
    compatibilityNotes:
      'Lens focal length and infrared clearance from nearby walls should be assessed on site.',
  },
  {
    id: 'leo-vision-n8',
    name: 'LEO Vision N8',
    category: 'IP Camera',
    specHighlight: '8 MP imaging concept',
    shortDescription:
      'Fictional high-detail network camera concept suited for wide commercial and industrial spaces.',
    image: '/images/cam-outdoor-ip.webp',
    alt: 'LEO Vision N8 fictional 8 MP IP camera demonstration concept',
    specs: {
      'Concept Classification': 'Fictional Demonstration Unit',
      'Imaging Category': '8 MP nominal concept',
      'Form Factor': 'Network PoE camera concept',
      'Typical Placement': 'Large halls, campuses & commercial exteriors',
      'Recorder Pairing': 'Compatible NVR supporting 8 MP streams',
    },
    applications:
      'Demonstrates network-based video architecture for wide commercial forecourts and warehouse main aisles.',
    compatibilityNotes:
      'Requires verified network bandwidth, PoE power budget and appropriate NVR decoding capacity.',
  },
  {
    id: 'leo-vision-p4',
    name: 'LEO Vision P4',
    category: 'PTZ Camera',
    specHighlight: 'Pan-tilt-zoom concept',
    shortDescription:
      'Fictional pan-tilt-zoom camera concept for operator-assisted overview across large commercial grounds.',
    image: '/images/cam-ptz.webp',
    alt: 'LEO Vision P4 fictional PTZ camera demonstration concept',
    specs: {
      'Concept Classification': 'Fictional Demonstration Unit',
      'Imaging Category': 'Pan-tilt-zoom optical concept',
      'Form Factor': 'Suspended / pole-mounted speed dome',
      'Typical Placement': 'Industrial yards & large parking areas',
      'Recorder Pairing': 'Compatible NVR with PTZ control protocol',
    },
    applications:
      'Illustrates wide-area situational overview in logistics yards and multi-acre commercial facilities.',
    compatibilityNotes:
      'Requires structural mounting verification, dedicated power supply and configured privacy masks.',
  },
  {
    id: 'leo-record-d4',
    name: 'LEO Record D4',
    category: 'DVR',
    specHighlight: '4-channel recorder concept',
    shortDescription:
      'Fictional 4-channel digital video recorder concept for compact analog residential and shop setups.',
    image: '/images/rec-dvr.webp',
    alt: 'LEO Record D4 fictional 4-channel DVR demonstration concept',
    specs: {
      'Concept Classification': 'Fictional Demonstration Unit',
      'Channel Capacity': '4-channel analog concept',
      'Storage Architecture': 'Local surveillance-grade drive bay',
      'Typical Placement': 'Small residences & compact retail shops',
      'Access Control': 'Role-based authorised local login concept',
    },
    applications:
      'Demonstrates centralised local recording for entry-level 2-to-4 camera analog properties.',
    compatibilityNotes:
      'Camera video standard, cable length and retention period goals determine actual recorder specification.',
  },
  {
    id: 'leo-record-n8',
    name: 'LEO Record N8',
    category: 'NVR',
    specHighlight: '8-channel recorder concept',
    shortDescription:
      'Fictional 8-channel network video recorder concept designed for structured IP camera deployments.',
    image: '/images/rec-nvr.webp',
    alt: 'LEO Record N8 fictional 8-channel NVR demonstration concept',
    specs: {
      'Concept Classification': 'Fictional Demonstration Unit',
      'Channel Capacity': '8-channel IP network concept',
      'Storage Architecture': 'Multi-bay local storage concept',
      'Typical Placement': 'Offices, commercial buildings & warehouses',
      'Access Control': 'Encrypted & authorised local management concept',
    },
    applications:
      'Illustrates network-based recording architecture for multi-zone offices, clinics and commercial facilities.',
    compatibilityNotes:
      'Total incoming bitrate, PoE switching and retention policy must be matched during professional planning.',
  },
  {
    id: 'leo-entry-one',
    name: 'LEO Entry One',
    category: 'Video Doorbell',
    specHighlight: 'Video entry-monitoring concept',
    shortDescription:
      'Fictional smart video entry-monitoring concept built around consent-aware doorstep visibility.',
    image: '/images/cam-doorbell.webp',
    alt: 'LEO Entry One fictional video doorbell demonstration concept',
    specs: {
      'Concept Classification': 'Fictional Demonstration Unit',
      'System Type': 'Video entry-monitoring concept',
      'Form Factor': 'Slim architectural entrance unit',
      'Typical Placement': 'Residential doorways & office suite entries',
      'Privacy Focus': 'Threshold-only framing & visitor notice',
    },
    applications:
      'Showcases respectful visitor screening at private front doors and small office entrances.',
    compatibilityNotes:
      'Depends on existing bell power or battery maintenance, wireless coverage and local entrance privacy considerations.',
  },
];
