import { ConnectorStandard, OperationalStatus, SourceProvider } from '@prisma/client';

export interface ConnectorSeed {
  standard: ConnectorStandard;
  maxKw: number;
  operationalStatus: OperationalStatus;
  confidenceScore: number;
}

export interface UnitSeed {
  modelName: string;
  manufacturer: string;
  totalRatedKw: number;
  connectors: ConnectorSeed[];
}

export interface SiteSeed {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  accessType: string;
  units: UnitSeed[];
}

export interface VahanDemandSeed {
  ev2wCount: number;
  ev3wCount: number;
  ev4wCount: number;
  commercialEvCount: number;
  publicChargingRatio: number;
}

export interface DistrictSeed {
  name: string;
  state: string;
  vahan: VahanDemandSeed;
  sites: SiteSeed[];
}

export const TOP_50_INDIAN_HUBS: DistrictSeed[] = [
  // ==========================================
  // KARNATAKA
  // ==========================================
  {
    name: 'Bengaluru Urban',
    state: 'Karnataka',
    vahan: { ev2wCount: 145000, ev3wCount: 12000, ev4wCount: 22000, commercialEvCount: 1800, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Indiranagar Fast EV Hub - 100ft Road',
        address: '100 Feet Rd, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038',
        latitude: 12.9719,
        longitude: 77.6412,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Delta Ultra-Fast City Kiosk',
            manufacturer: 'Delta Electronics',
            totalRatedKw: 120,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.95 },
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.95 },
            ],
          },
          {
            modelName: 'ABB Terra DC Multi-Standard',
            manufacturer: 'ABB',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 30, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.85 },
              { standard: ConnectorStandard.BHARAT_DC001, maxKw: 15, operationalStatus: OperationalStatus.UNKNOWN, confidenceScore: 0.40 },
            ],
          },
        ],
      },
      {
        name: 'Koramangala Commercial Charging Hub',
        address: '80 Feet Rd, 4th Block, Koramangala, Bengaluru, Karnataka 560034',
        latitude: 12.9352,
        longitude: 77.6245,
        accessType: 'COMMERCIAL',
        units: [
          {
            modelName: 'Exicom Harmony 150 Dual Gun',
            manufacturer: 'Exicom',
            totalRatedKw: 150,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.90 },
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.UNKNOWN, confidenceScore: 0.45 },
            ],
          },
        ],
      },
      {
        name: 'Whitefield Tech Corridor Fast Hub',
        address: 'ITPB Main Road, Whitefield, Bengaluru, Karnataka 560066',
        latitude: 12.9850,
        longitude: 77.7315,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Servotech DC Heavy Fast Kiosk',
            manufacturer: 'Servotech',
            totalRatedKw: 120,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.92 },
              { standard: ConnectorStandard.TYPE_2, maxKw: 22, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.88 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Mysuru',
    state: 'Karnataka',
    vahan: { ev2wCount: 18000, ev3wCount: 2800, ev4wCount: 1600, commercialEvCount: 120, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Mysuru Palace Heritage EV Plaza',
        address: 'Sayyaji Rao Rd, Agrahara, Chamrajpura, Mysuru, Karnataka 570001',
        latitude: 12.3052,
        longitude: 76.6552,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'BESCOM Fast DC Hub',
            manufacturer: 'Delta Electronics',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 30, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.90 },
              { standard: ConnectorStandard.BHARAT_DC001, maxKw: 15, operationalStatus: OperationalStatus.UNAVAILABLE, confidenceScore: 0.80 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Tumakuru',
    state: 'Karnataka',
    vahan: { ev2wCount: 9500, ev3wCount: 1400, ev4wCount: 650, commercialEvCount: 45, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Tumakuru NH-48 Highway Fast Plaza',
        address: 'NH-48 Bypass, Kyatsandra, Tumakuru, Karnataka 572104',
        latitude: 13.3150,
        longitude: 77.1250,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Jio-bp Pulse Highway Kiosk',
            manufacturer: 'Exicom',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.95 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Mangaluru',
    state: 'Karnataka',
    vahan: { ev2wCount: 14000, ev3wCount: 1900, ev4wCount: 1200, commercialEvCount: 90, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Mangaluru Coastal Port EV Hub',
        address: 'KSRTC Bus Stand Road, Bejai, Mangaluru, Karnataka 575004',
        latitude: 12.8797,
        longitude: 74.8465,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Tata Power Coastal DC Kiosk',
            manufacturer: 'Tata Power',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 30, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.88 },
              { standard: ConnectorStandard.TYPE_2, maxKw: 22, operationalStatus: OperationalStatus.UNKNOWN, confidenceScore: 0.50 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Hubballi-Dharwad',
    state: 'Karnataka',
    vahan: { ev2wCount: 12500, ev3wCount: 2200, ev4wCount: 980, commercialEvCount: 85, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Hubballi Commercial Central Station',
        address: 'PB Road, Vidyanagar, Hubballi, Karnataka 580021',
        latitude: 15.3647,
        longitude: 75.1240,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Statiq North Karnataka Hub',
            manufacturer: 'Delta Electronics',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.91 },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================
  // MAHARASHTRA
  // ==========================================
  {
    name: 'Mumbai',
    state: 'Maharashtra',
    vahan: { ev2wCount: 85000, ev3wCount: 9500, ev4wCount: 34000, commercialEvCount: 2200, publicChargingRatio: 0.25 },
    sites: [
      {
        name: 'Bandra-Kurla Complex Green Energy Plaza',
        address: 'G Block BKC, Bandra East, Mumbai, Maharashtra 400051',
        latitude: 19.0657,
        longitude: 72.8687,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'ABB Heavy DC Supercharger',
            manufacturer: 'ABB',
            totalRatedKw: 180,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 90, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.98 },
              { standard: ConnectorStandard.CCS2, maxKw: 90, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.98 },
            ],
          },
          {
            modelName: 'Jio-bp Multi-Standard Hub',
            manufacturer: 'Exicom',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 30, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.92 },
              { standard: ConnectorStandard.BHARAT_DC001, maxKw: 15, operationalStatus: OperationalStatus.UNKNOWN, confidenceScore: 0.40 },
            ],
          },
        ],
      },
      {
        name: 'Lower Parel Commercial EV Hub',
        address: 'Senapati Bapat Marg, Lower Parel, Mumbai, Maharashtra 400013',
        latitude: 18.9950,
        longitude: 72.8250,
        accessType: 'COMMERCIAL',
        units: [
          {
            modelName: 'Tata Power EZ Charge Kiosk',
            manufacturer: 'Tata Power',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.94 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Mumbai Suburban',
    state: 'Maharashtra',
    vahan: { ev2wCount: 92000, ev3wCount: 14000, ev4wCount: 28000, commercialEvCount: 1900, publicChargingRatio: 0.22 },
    sites: [
      {
        name: 'Andheri Metro EV Plaza',
        address: 'Andheri-Kurla Road, Chakala, Andheri East, Mumbai, Maharashtra 400093',
        latitude: 19.1136,
        longitude: 72.8697,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Statiq Metro Dual Gun',
            manufacturer: 'Servotech',
            totalRatedKw: 120,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.92 },
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.UNKNOWN, confidenceScore: 0.50 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Pune',
    state: 'Maharashtra',
    vahan: { ev2wCount: 110000, ev3wCount: 8800, ev4wCount: 19500, commercialEvCount: 1400, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Kharadi EON IT Park EV Plaza',
        address: 'EON Free Zone, Kharadi, Pune, Maharashtra 411014',
        latitude: 18.5514,
        longitude: 73.9515,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Exicom High Speed Dual',
            manufacturer: 'Exicom',
            totalRatedKw: 120,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.94 },
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.94 },
            ],
          },
        ],
      },
      {
        name: 'Shivajinagar Central Charging Point',
        address: 'FC Road, Shivajinagar, Pune, Maharashtra 411005',
        latitude: 18.5284,
        longitude: 73.8441,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Delta City Fast 60',
            manufacturer: 'Delta Electronics',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 30, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.89 },
              { standard: ConnectorStandard.TYPE_2, maxKw: 22, operationalStatus: OperationalStatus.UNAVAILABLE, confidenceScore: 0.85 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Thane',
    state: 'Maharashtra',
    vahan: { ev2wCount: 48000, ev3wCount: 6500, ev4wCount: 11000, commercialEvCount: 750, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Thane West Highway Hub',
        address: 'Eastern Express Highway, Ghodbunder Rd, Thane, Maharashtra 400607',
        latitude: 19.2183,
        longitude: 72.9781,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Tata Power EEH Kiosk',
            manufacturer: 'Tata Power',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.92 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Nagpur',
    state: 'Maharashtra',
    vahan: { ev2wCount: 38000, ev3wCount: 5200, ev4wCount: 4200, commercialEvCount: 380, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Nagpur Zero Mile EV Hub',
        address: 'Civil Lines, Wardha Road, Nagpur, Maharashtra 440001',
        latitude: 21.1458,
        longitude: 79.0882,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'MSEDCL Central Fast Charger',
            manufacturer: 'Servotech',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.90 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Nashik',
    state: 'Maharashtra',
    vahan: { ev2wCount: 26000, ev3wCount: 3400, ev4wCount: 2900, commercialEvCount: 190, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Nashik Mumbai-Agra Highway Hub',
        address: 'Mumbai Naka, NH-848, Nashik, Maharashtra 422001',
        latitude: 19.9975,
        longitude: 73.7898,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Zeon Highway Fast DC',
            manufacturer: 'Zeon',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.93 },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================
  // DELHI NCR
  // ==========================================
  {
    name: 'New Delhi',
    state: 'Delhi',
    vahan: { ev2wCount: 65000, ev3wCount: 28000, ev4wCount: 18000, commercialEvCount: 2400, publicChargingRatio: 0.25 },
    sites: [
      {
        name: 'Connaught Place Palika EV Plaza',
        address: 'Palika Underground Parking, Connaught Place, New Delhi 110001',
        latitude: 28.6315,
        longitude: 77.2167,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'NDMC EV Superhub Kiosk',
            manufacturer: 'Delta Electronics',
            totalRatedKw: 150,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.97 },
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.97 },
              { standard: ConnectorStandard.TYPE_2, maxKw: 22, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.95 },
            ],
          },
        ],
      },
      {
        name: 'Barakhamba Road Commercial Station',
        address: 'Barakhamba Road, Mandi House, New Delhi 110001',
        latitude: 28.6270,
        longitude: 77.2280,
        accessType: 'COMMERCIAL',
        units: [
          {
            modelName: 'Tata Power Metro DC Hub',
            manufacturer: 'Tata Power',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 30, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.91 },
              { standard: ConnectorStandard.BHARAT_DC001, maxKw: 15, operationalStatus: OperationalStatus.UNKNOWN, confidenceScore: 0.40 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'South Delhi',
    state: 'Delhi',
    vahan: { ev2wCount: 52000, ev3wCount: 16000, ev4wCount: 24000, commercialEvCount: 1600, publicChargingRatio: 0.22 },
    sites: [
      {
        name: 'Nehru Place Corporate EV Plaza',
        address: 'Financial Center, Nehru Place, New Delhi 110019',
        latitude: 28.5494,
        longitude: 77.2528,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Statiq South Delhi Hub',
            manufacturer: 'Exicom',
            totalRatedKw: 120,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.94 },
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.94 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Gurugram',
    state: 'Haryana',
    vahan: { ev2wCount: 38000, ev3wCount: 9200, ev4wCount: 16500, commercialEvCount: 1100, publicChargingRatio: 0.22 },
    sites: [
      {
        name: 'DLF Cyber City Fast Hub',
        address: 'Building 10, DLF Phase 2, Gurugram, Haryana 122002',
        latitude: 28.4950,
        longitude: 77.0895,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Alektrify Multi-Gun Kiosk',
            manufacturer: 'ABB',
            totalRatedKw: 180,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 90, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.98 },
              { standard: ConnectorStandard.CCS2, maxKw: 90, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.98 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Gautam Buddha Nagar',
    state: 'Uttar Pradesh',
    vahan: { ev2wCount: 32000, ev3wCount: 11000, ev4wCount: 12500, commercialEvCount: 950, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Noida Sector 18 Commercial Hub',
        address: 'Atta Market, Sector 18, Noida, Uttar Pradesh 201301',
        latitude: 28.5708,
        longitude: 77.3261,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Exicom Dual High Power',
            manufacturer: 'Exicom',
            totalRatedKw: 120,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.92 },
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.UNKNOWN, confidenceScore: 0.45 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Faridabad',
    state: 'Haryana',
    vahan: { ev2wCount: 21000, ev3wCount: 7800, ev4wCount: 5200, commercialEvCount: 420, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Faridabad Industrial Area Hub',
        address: 'Mathura Road, Sector 15A, Faridabad, Haryana 121007',
        latitude: 28.4089,
        longitude: 77.3178,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Servotech Fast Kiosk',
            manufacturer: 'Servotech',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.89 },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================
  // TAMIL NADU
  // ==========================================
  {
    name: 'Chennai',
    state: 'Tamil Nadu',
    vahan: { ev2wCount: 72000, ev3wCount: 8500, ev4wCount: 14000, commercialEvCount: 1200, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'OMR IT Expressway Fast EV Hub',
        address: 'Old Mahabalipuram Rd, Thoraipakkam, Chennai, Tamil Nadu 600097',
        latitude: 12.9416,
        longitude: 80.2362,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Zeon Superfast Dual',
            manufacturer: 'Zeon',
            totalRatedKw: 120,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.96 },
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.96 },
            ],
          },
        ],
      },
      {
        name: 'T. Nagar Commercial EV Plaza',
        address: 'Gopathi Narayanaswami Chetty Rd, T. Nagar, Chennai, Tamil Nadu 600017',
        latitude: 13.0418,
        longitude: 80.2341,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Tata Power Chennai Central',
            manufacturer: 'Tata Power',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.90 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Coimbatore',
    state: 'Tamil Nadu',
    vahan: { ev2wCount: 34000, ev3wCount: 4200, ev4wCount: 4800, commercialEvCount: 380, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Coimbatore Avinashi Road Hub',
        address: 'Avinashi Rd, Peelamedu, Coimbatore, Tamil Nadu 641004',
        latitude: 11.0267,
        longitude: 77.0133,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Zeon Peelamedu Kiosk',
            manufacturer: 'Zeon',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.94 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Madurai',
    state: 'Tamil Nadu',
    vahan: { ev2wCount: 22000, ev3wCount: 3800, ev4wCount: 2400, commercialEvCount: 190, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Madurai Ring Road EV Station',
        address: 'Ring Road Junction, Mattuthavani, Madurai, Tamil Nadu 625007',
        latitude: 9.9483,
        longitude: 78.1582,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'TANGEDCO Fast DC',
            manufacturer: 'Delta Electronics',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 30, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.88 },
              { standard: ConnectorStandard.BHARAT_DC001, maxKw: 15, operationalStatus: OperationalStatus.UNKNOWN, confidenceScore: 0.45 },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================
  // TELANGANA & ANDHRA PRADESH
  // ==========================================
  {
    name: 'Hyderabad',
    state: 'Telangana',
    vahan: { ev2wCount: 88000, ev3wCount: 9800, ev4wCount: 17500, commercialEvCount: 1350, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'HITEC City Cyber Towers EV Hub',
        address: 'Cyber Towers Rd, HITEC City, Hyderabad, Telangana 500081',
        latitude: 17.4504,
        longitude: 78.3808,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'TSSPDCL HITEC Supercharger',
            manufacturer: 'ABB',
            totalRatedKw: 150,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.97 },
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.97 },
            ],
          },
        ],
      },
      {
        name: 'Gachibowli Financial District Plaza',
        address: 'Financial District, Nanakramguda, Hyderabad, Telangana 500032',
        latitude: 17.4156,
        longitude: 78.3427,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Tata Power Financial Kiosk',
            manufacturer: 'Tata Power',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.93 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Visakhapatnam',
    state: 'Andhra Pradesh',
    vahan: { ev2wCount: 28000, ev3wCount: 4100, ev4wCount: 3200, commercialEvCount: 280, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Vizag Beach Road EV Point',
        address: 'RK Beach Rd, Pandurangapuram, Visakhapatnam, Andhra Pradesh 530002',
        latitude: 17.7100,
        longitude: 83.3150,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'APEPDCL Beach Kiosk',
            manufacturer: 'Exicom',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.91 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Vijayawada',
    state: 'Andhra Pradesh',
    vahan: { ev2wCount: 24000, ev3wCount: 3500, ev4wCount: 2600, commercialEvCount: 210, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Vijayawada Highway Crossing Hub',
        address: 'MG Road, Labbipet, Vijayawada, Andhra Pradesh 520010',
        latitude: 16.5062,
        longitude: 80.6480,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Statiq Highway Fast 60',
            manufacturer: 'Delta Electronics',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.90 },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================
  // GUJARAT
  // ==========================================
  {
    name: 'Ahmedabad',
    state: 'Gujarat',
    vahan: { ev2wCount: 78000, ev3wCount: 6800, ev4wCount: 14200, commercialEvCount: 1150, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'SG Highway Corporate EV Hub',
        address: 'Sarkhej - Gandhinagar Hwy, Bodakdev, Ahmedabad, Gujarat 380054',
        latitude: 23.0480,
        longitude: 72.5090,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Torrent Power SG Hub',
            manufacturer: 'ABB',
            totalRatedKw: 120,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.95 },
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.95 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Surat',
    state: 'Gujarat',
    vahan: { ev2wCount: 62000, ev3wCount: 5400, ev4wCount: 9800, commercialEvCount: 820, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Surat Diamond Bourse EV Station',
        address: 'DREAM City, Khajod, Surat, Gujarat 395007',
        latitude: 21.1340,
        longitude: 72.7750,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Exicom Diamond DC Kiosk',
            manufacturer: 'Exicom',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.92 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Vadodara',
    state: 'Gujarat',
    vahan: { ev2wCount: 29000, ev3wCount: 3100, ev4wCount: 3600, commercialEvCount: 240, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Vadodara Alkapuri Plaza',
        address: 'RC Dutt Rd, Alkapuri, Vadodara, Gujarat 390007',
        latitude: 22.3100,
        longitude: 73.1810,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Tata Power Alkapuri',
            manufacturer: 'Tata Power',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 30, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.89 },
              { standard: ConnectorStandard.TYPE_2, maxKw: 22, operationalStatus: OperationalStatus.UNKNOWN, confidenceScore: 0.45 },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================
  // RAJASTHAN
  // ==========================================
  {
    name: 'Jaipur',
    state: 'Rajasthan',
    vahan: { ev2wCount: 45000, ev3wCount: 7200, ev4wCount: 5600, commercialEvCount: 480, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Jaipur Malviya Nagar EV Hub',
        address: 'Gaurav Tower Marg, Malviya Nagar, Jaipur, Rajasthan 302017',
        latitude: 26.8530,
        longitude: 75.8050,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'JVVNL Pink City Kiosk',
            manufacturer: 'Servotech',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.93 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Jodhpur',
    state: 'Rajasthan',
    vahan: { ev2wCount: 18000, ev3wCount: 2900, ev4wCount: 1800, commercialEvCount: 140, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Jodhpur Paota Heritage Hub',
        address: 'Mandore Road, Paota, Jodhpur, Rajasthan 342006',
        latitude: 26.3020,
        longitude: 73.0450,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Delta Sun City 60',
            manufacturer: 'Delta Electronics',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.88 },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================
  // UTTAR PRADESH
  // ==========================================
  {
    name: 'Lucknow',
    state: 'Uttar Pradesh',
    vahan: { ev2wCount: 39000, ev3wCount: 19000, ev4wCount: 6200, commercialEvCount: 650, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Gomti Nagar Commercial EV Hub',
        address: 'Vipin Khand, Gomti Nagar, Lucknow, Uttar Pradesh 226010',
        latitude: 26.8500,
        longitude: 80.9900,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'UPPCL Gomti Dual Charger',
            manufacturer: 'Servotech',
            totalRatedKw: 120,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.94 },
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.UNKNOWN, confidenceScore: 0.50 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Kanpur Nagar',
    state: 'Uttar Pradesh',
    vahan: { ev2wCount: 28000, ev3wCount: 15000, ev4wCount: 3400, commercialEvCount: 420, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Kanpur Mall Road EV Plaza',
        address: 'The Mall, Parade, Kanpur, Uttar Pradesh 208001',
        latitude: 26.4700,
        longitude: 80.3500,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Exicom Kanpur Fast',
            manufacturer: 'Exicom',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.90 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Varanasi',
    state: 'Uttar Pradesh',
    vahan: { ev2wCount: 22000, ev3wCount: 16500, ev4wCount: 2800, commercialEvCount: 350, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Varanasi Cantt EV Transit Point',
        address: 'Station Road, Cantt, Varanasi, Uttar Pradesh 221002',
        latitude: 25.3300,
        longitude: 82.9800,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Tata Power Kashi DC',
            manufacturer: 'Tata Power',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.91 },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================
  // MADHYA PRADESH
  // ==========================================
  {
    name: 'Indore',
    state: 'Madhya Pradesh',
    vahan: { ev2wCount: 48000, ev3wCount: 8900, ev4wCount: 5800, commercialEvCount: 520, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Indore Vijay Nagar Clean Energy Hub',
        address: 'AB Road, Vijay Nagar, Indore, Madhya Pradesh 452010',
        latitude: 22.7533,
        longitude: 75.8937,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'MPPKVVCL Smart City Fast DC',
            manufacturer: 'Delta Electronics',
            totalRatedKw: 120,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.96 },
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.96 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Bhopal',
    state: 'Madhya Pradesh',
    vahan: { ev2wCount: 31000, ev3wCount: 5400, ev4wCount: 3600, commercialEvCount: 290, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Bhopal MP Nagar EV Plaza',
        address: 'Zone-1, Maharana Pratap Nagar, Bhopal, Madhya Pradesh 462011',
        latitude: 23.2330,
        longitude: 77.4330,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'Statiq Bhopal Central',
            manufacturer: 'Exicom',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.91 },
            ],
          },
        ],
      },
    ],
  },

  // ==========================================
  // WEST BENGAL, ODISHA, BIHAR, KERALA, PUNJAB
  // ==========================================
  {
    name: 'Kolkata',
    state: 'West Bengal',
    vahan: { ev2wCount: 36000, ev3wCount: 14000, ev4wCount: 8200, commercialEvCount: 980, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Salt Lake Sector V Tech Hub',
        address: 'Block EP & GP, Sector V, Bidhannagar, Kolkata, West Bengal 700091',
        latitude: 22.5800,
        longitude: 88.4300,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'CESC Green Fast Kiosk',
            manufacturer: 'Tata Power',
            totalRatedKw: 120,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.94 },
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.94 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Bhubaneswar',
    state: 'Odisha',
    vahan: { ev2wCount: 25000, ev3wCount: 3900, ev4wCount: 3100, commercialEvCount: 260, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Bhubaneswar Patia Tech Corridor Hub',
        address: 'KIIT Square, Patia, Bhubaneswar, Odisha 751024',
        latitude: 20.3550,
        longitude: 85.8180,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'TPCODL Smart DC Kiosk',
            manufacturer: 'Delta Electronics',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.92 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Patna',
    state: 'Bihar',
    vahan: { ev2wCount: 22000, ev3wCount: 18500, ev4wCount: 2400, commercialEvCount: 380, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Patna Bailey Road Commercial Plaza',
        address: 'Jawaharlal Nehru Marg, Bailey Rd, Patna, Bihar 800001',
        latitude: 25.6100,
        longitude: 85.1200,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'BSPHCL Capital Fast Hub',
            manufacturer: 'Servotech',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 30, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.87 },
              { standard: ConnectorStandard.BHARAT_DC001, maxKw: 15, operationalStatus: OperationalStatus.UNKNOWN, confidenceScore: 0.40 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Kochi',
    state: 'Kerala',
    vahan: { ev2wCount: 32000, ev3wCount: 3600, ev4wCount: 7800, commercialEvCount: 420, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Kochi Metro Edappally EV Hub',
        address: 'Lulu Mall Junction, Edappally, Kochi, Kerala 682024',
        latitude: 10.0270,
        longitude: 76.3080,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'KSEB Metro Superfast',
            manufacturer: 'ABB',
            totalRatedKw: 120,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.96 },
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.96 },
            ],
          },
        ],
      },
    ],
  },
  {
    name: 'Chandigarh',
    state: 'Chandigarh',
    vahan: { ev2wCount: 22000, ev3wCount: 2800, ev4wCount: 4800, commercialEvCount: 310, publicChargingRatio: 0.20 },
    sites: [
      {
        name: 'Chandigarh Sector 17 Central Plaza',
        address: 'Sector 17 Commercial Complex, Chandigarh 160017',
        latitude: 30.7398,
        longitude: 76.7827,
        accessType: 'PUBLIC',
        units: [
          {
            modelName: 'CREST Solar EV Fast Kiosk',
            manufacturer: 'Exicom',
            totalRatedKw: 60,
            connectors: [
              { standard: ConnectorStandard.CCS2, maxKw: 60, operationalStatus: OperationalStatus.OPERATIONAL, confidenceScore: 0.95 },
            ],
          },
        ],
      },
    ],
  },
];
