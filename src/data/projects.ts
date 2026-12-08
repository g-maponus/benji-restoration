import type { ServiceTag } from "./services";

export interface ProjectImage {
  src: string;
  alt: string;
  kind: "before" | "after";
}

export interface Project {
  id: string;
  title: string;
  era: string;
  tags: ServiceTag[];
  scope: string[];
  description: string;
  /** Shown first on the homepage and at the top of /projects. */
  featured: boolean;
  thumbnail: string;
  /** A before and after shot taken from a similar angle, used for the comparison slider. */
  pair: { before: string; after: string } | null;
  images: ProjectImage[];
}

// Real completed projects. Client names and street addresses are deliberately left out.
// Photos: Dropbox "Gallery" export, converted from HEIC, resized to 1400px, metadata (incl. GPS) stripped.
export const projects: Project[] = [
  {
    "id": "victorian-1910",
    "title": "1910 Three-Story Victorian",
    "era": "1910 \u00b7 Victorian",
    "tags": [
      "historic-restoration"
    ],
    "scope": [
      "Siding & trim",
      "Porch",
      "Dormers & cupola",
      "Paint"
    ],
    "description": "An iconic three-story Victorian re-clad from top to bottom. Siding, trim and shingles were replaced throughout with custom-milled select cypress. The front porch gable, porch railings, third-story dormers and cupola were repaired. Every new board was primed on all six sides before a four-colour scheme went on.",
    "featured": true,
    "thumbnail": "/projects/victorian-1910/4.jpg",
    "pair": {
      "before": "/projects/victorian-1910/0.jpg",
      "after": "/projects/victorian-1910/4.jpg"
    },
    "images": [
      {
        "src": "/projects/victorian-1910/0.jpg",
        "alt": "1910 Three-Story Victorian, before",
        "kind": "before"
      },
      {
        "src": "/projects/victorian-1910/1.jpg",
        "alt": "1910 Three-Story Victorian, before",
        "kind": "before"
      },
      {
        "src": "/projects/victorian-1910/2.jpg",
        "alt": "1910 Three-Story Victorian, before",
        "kind": "before"
      },
      {
        "src": "/projects/victorian-1910/3.jpg",
        "alt": "1910 Three-Story Victorian, before",
        "kind": "before"
      },
      {
        "src": "/projects/victorian-1910/4.jpg",
        "alt": "1910 Three-Story Victorian, after",
        "kind": "after"
      },
      {
        "src": "/projects/victorian-1910/5.jpg",
        "alt": "1910 Three-Story Victorian, after",
        "kind": "after"
      },
      {
        "src": "/projects/victorian-1910/6.jpg",
        "alt": "1910 Three-Story Victorian, after",
        "kind": "after"
      },
      {
        "src": "/projects/victorian-1910/7.jpg",
        "alt": "1910 Three-Story Victorian, after",
        "kind": "after"
      }
    ]
  },
  {
    "id": "bungalow-1940s",
    "title": "1940s Bungalow, Inside and Out",
    "era": "1940s \u00b7 Mid-century bungalow",
    "tags": [
      "historic-restoration"
    ],
    "scope": [
      "Original siding restored",
      "Rafter tails",
      "Back porch",
      "Interior gut remodel",
      "Bedroom suite addition",
      "Bath"
    ],
    "description": "A whole-house project. Outside, 1980s fiberglass siding came off to return the house to its original Dutch lap siding, the open rake was rebuilt with curved rafter ends, and a back porch roof and patio were added, with a new roof, gutters and paint. Inside, the house was gutted and rebuilt with period-styled kitchen cabinets, a living room fireplace and reclaimed oak floors. A backyard primary suite was added, turning the old bedroom into a full bath with walk-in shower and soaking tub plus a large closet, with French doors onto a new patio.",
    "featured": true,
    "thumbnail": "/projects/bungalow-1940s/4.jpg",
    "pair": {
      "before": "/projects/bungalow-1940s/0.jpg",
      "after": "/projects/bungalow-1940s/4.jpg"
    },
    "images": [
      {
        "src": "/projects/bungalow-1940s/0.jpg",
        "alt": "1940s Bungalow, Inside and Out, before",
        "kind": "before"
      },
      {
        "src": "/projects/bungalow-1940s/1.jpg",
        "alt": "1940s Bungalow, Inside and Out, before",
        "kind": "before"
      },
      {
        "src": "/projects/bungalow-1940s/2.jpg",
        "alt": "1940s Bungalow, Inside and Out, before",
        "kind": "before"
      },
      {
        "src": "/projects/bungalow-1940s/3.jpg",
        "alt": "1940s Bungalow, Inside and Out, before",
        "kind": "before"
      },
      {
        "src": "/projects/bungalow-1940s/4.jpg",
        "alt": "1940s Bungalow, Inside and Out, after",
        "kind": "after"
      },
      {
        "src": "/projects/bungalow-1940s/5.jpg",
        "alt": "1940s Bungalow, Inside and Out, after",
        "kind": "after"
      },
      {
        "src": "/projects/bungalow-1940s/6.jpg",
        "alt": "1940s Bungalow, Inside and Out, after",
        "kind": "after"
      },
      {
        "src": "/projects/bungalow-1940s/7.jpg",
        "alt": "1940s Bungalow, Inside and Out, after",
        "kind": "after"
      },
      {
        "src": "/projects/bungalow-1940s/8.jpg",
        "alt": "1940s Bungalow, Inside and Out, after",
        "kind": "after"
      },
      {
        "src": "/projects/bungalow-1940s/9.jpg",
        "alt": "1940s Bungalow, Inside and Out, after",
        "kind": "after"
      },
      {
        "src": "/projects/bungalow-1940s/10.jpg",
        "alt": "1940s Bungalow, Inside and Out, after",
        "kind": "after"
      },
      {
        "src": "/projects/bungalow-1940s/11.jpg",
        "alt": "1940s Bungalow, Inside and Out, after",
        "kind": "after"
      },
      {
        "src": "/projects/bungalow-1940s/12.jpg",
        "alt": "1940s Bungalow, Inside and Out, after",
        "kind": "after"
      },
      {
        "src": "/projects/bungalow-1940s/13.jpg",
        "alt": "1940s Bungalow, Inside and Out, after",
        "kind": "after"
      },
      {
        "src": "/projects/bungalow-1940s/14.jpg",
        "alt": "1940s Bungalow, Inside and Out, after",
        "kind": "after"
      },
      {
        "src": "/projects/bungalow-1940s/15.jpg",
        "alt": "1940s Bungalow, Inside and Out, after",
        "kind": "after"
      }
    ]
  },
  {
    "id": "oldest-house-porch-1854",
    "title": "Porch for McKinney's Oldest House",
    "era": "1854 \u00b7 Oldest house in McKinney",
    "tags": [
      "historic-restoration"
    ],
    "scope": [
      "Concrete grade beam",
      "New framing",
      "Hardie columns",
      "TimberTech decking"
    ],
    "description": "A new porch for the oldest house in McKinney, built in 1854. It sits on a new concrete grade beam with new framing, Hardie columns and TimberTech boards, so it keeps the period look and holds up without constant upkeep.",
    "featured": true,
    "thumbnail": "/projects/oldest-house-porch-1854/4.jpg",
    "pair": {
      "before": "/projects/oldest-house-porch-1854/0.jpg",
      "after": "/projects/oldest-house-porch-1854/4.jpg"
    },
    "images": [
      {
        "src": "/projects/oldest-house-porch-1854/0.jpg",
        "alt": "Porch for McKinney's Oldest House, before",
        "kind": "before"
      },
      {
        "src": "/projects/oldest-house-porch-1854/1.jpg",
        "alt": "Porch for McKinney's Oldest House, before",
        "kind": "before"
      },
      {
        "src": "/projects/oldest-house-porch-1854/2.jpg",
        "alt": "Porch for McKinney's Oldest House, before",
        "kind": "before"
      },
      {
        "src": "/projects/oldest-house-porch-1854/3.jpg",
        "alt": "Porch for McKinney's Oldest House, before",
        "kind": "before"
      },
      {
        "src": "/projects/oldest-house-porch-1854/4.jpg",
        "alt": "Porch for McKinney's Oldest House, after",
        "kind": "after"
      },
      {
        "src": "/projects/oldest-house-porch-1854/5.jpg",
        "alt": "Porch for McKinney's Oldest House, after",
        "kind": "after"
      },
      {
        "src": "/projects/oldest-house-porch-1854/6.jpg",
        "alt": "Porch for McKinney's Oldest House, after",
        "kind": "after"
      },
      {
        "src": "/projects/oldest-house-porch-1854/7.jpg",
        "alt": "Porch for McKinney's Oldest House, after",
        "kind": "after"
      }
    ]
  },
  {
    "id": "lakefront-sunroom",
    "title": "Lakefront Sunroom",
    "era": "Addition",
    "tags": [
      "additions"
    ],
    "scope": [
      "Panoramic doors",
      "Stone fireplace",
      "Built-in TV",
      "Covered porch",
      "Grill station"
    ],
    "description": "A lakefront sunroom enclosed with expansive panoramic doors, a stone fireplace surround with built-in TV, a covered porch and an outdoor grill station.",
    "featured": true,
    "thumbnail": "/projects/lakefront-sunroom/3.jpg",
    "pair": {
      "before": "/projects/lakefront-sunroom/0.jpg",
      "after": "/projects/lakefront-sunroom/3.jpg"
    },
    "images": [
      {
        "src": "/projects/lakefront-sunroom/0.jpg",
        "alt": "Lakefront Sunroom, before",
        "kind": "before"
      },
      {
        "src": "/projects/lakefront-sunroom/1.jpg",
        "alt": "Lakefront Sunroom, before",
        "kind": "before"
      },
      {
        "src": "/projects/lakefront-sunroom/2.jpg",
        "alt": "Lakefront Sunroom, before",
        "kind": "before"
      },
      {
        "src": "/projects/lakefront-sunroom/3.jpg",
        "alt": "Lakefront Sunroom, after",
        "kind": "after"
      },
      {
        "src": "/projects/lakefront-sunroom/4.jpg",
        "alt": "Lakefront Sunroom, after",
        "kind": "after"
      },
      {
        "src": "/projects/lakefront-sunroom/5.jpg",
        "alt": "Lakefront Sunroom, after",
        "kind": "after"
      },
      {
        "src": "/projects/lakefront-sunroom/6.jpg",
        "alt": "Lakefront Sunroom, after",
        "kind": "after"
      },
      {
        "src": "/projects/lakefront-sunroom/7.jpg",
        "alt": "Lakefront Sunroom, after",
        "kind": "after"
      },
      {
        "src": "/projects/lakefront-sunroom/8.jpg",
        "alt": "Lakefront Sunroom, after",
        "kind": "after"
      },
      {
        "src": "/projects/lakefront-sunroom/9.jpg",
        "alt": "Lakefront Sunroom, after",
        "kind": "after"
      }
    ]
  },
  {
    "id": "garage-guest-house",
    "title": "Garage to Guest House",
    "era": "Remodel",
    "tags": [
      "interior-remodels"
    ],
    "scope": [
      "Kitchenette",
      "Laundry",
      "Game room",
      "Bedroom",
      "Full bath"
    ],
    "description": "A two-car garage turned into a one-bedroom guest house: kitchenette, laundry and game room downstairs, bedroom and full bath with walk-in shower upstairs.",
    "featured": true,
    "thumbnail": "/projects/garage-guest-house/3.jpg",
    "pair": {
      "before": "/projects/garage-guest-house/0.jpg",
      "after": "/projects/garage-guest-house/3.jpg"
    },
    "images": [
      {
        "src": "/projects/garage-guest-house/0.jpg",
        "alt": "Garage to Guest House, before",
        "kind": "before"
      },
      {
        "src": "/projects/garage-guest-house/1.jpg",
        "alt": "Garage to Guest House, before",
        "kind": "before"
      },
      {
        "src": "/projects/garage-guest-house/2.jpg",
        "alt": "Garage to Guest House, before",
        "kind": "before"
      },
      {
        "src": "/projects/garage-guest-house/3.jpg",
        "alt": "Garage to Guest House, after",
        "kind": "after"
      },
      {
        "src": "/projects/garage-guest-house/4.jpg",
        "alt": "Garage to Guest House, after",
        "kind": "after"
      },
      {
        "src": "/projects/garage-guest-house/5.jpg",
        "alt": "Garage to Guest House, after",
        "kind": "after"
      },
      {
        "src": "/projects/garage-guest-house/6.jpg",
        "alt": "Garage to Guest House, after",
        "kind": "after"
      },
      {
        "src": "/projects/garage-guest-house/7.jpg",
        "alt": "Garage to Guest House, after",
        "kind": "after"
      }
    ]
  },
  {
    "id": "carriage-house-1920s",
    "title": "1920s Carriage House",
    "era": "1920s \u00b7 Carriage house",
    "tags": [
      "historic-restoration"
    ],
    "scope": [
      "Siding & trim",
      "ZIP sheathing",
      "Metal flashing"
    ],
    "description": "The carriage house behind the Victorian, re-sided with custom-milled select cypress over new ZIP sheathing, with custom metal flashing to keep water out for the long term.",
    "featured": true,
    "thumbnail": "/projects/carriage-house-1920s/4.jpg",
    "pair": {
      "before": "/projects/carriage-house-1920s/0.jpg",
      "after": "/projects/carriage-house-1920s/4.jpg"
    },
    "images": [
      {
        "src": "/projects/carriage-house-1920s/0.jpg",
        "alt": "1920s Carriage House, before",
        "kind": "before"
      },
      {
        "src": "/projects/carriage-house-1920s/1.jpg",
        "alt": "1920s Carriage House, before",
        "kind": "before"
      },
      {
        "src": "/projects/carriage-house-1920s/2.jpg",
        "alt": "1920s Carriage House, before",
        "kind": "before"
      },
      {
        "src": "/projects/carriage-house-1920s/3.jpg",
        "alt": "1920s Carriage House, before",
        "kind": "before"
      },
      {
        "src": "/projects/carriage-house-1920s/4.jpg",
        "alt": "1920s Carriage House, after",
        "kind": "after"
      },
      {
        "src": "/projects/carriage-house-1920s/5.jpg",
        "alt": "1920s Carriage House, after",
        "kind": "after"
      },
      {
        "src": "/projects/carriage-house-1920s/6.jpg",
        "alt": "1920s Carriage House, after",
        "kind": "after"
      },
      {
        "src": "/projects/carriage-house-1920s/7.jpg",
        "alt": "1920s Carriage House, after",
        "kind": "after"
      },
      {
        "src": "/projects/carriage-house-1920s/8.jpg",
        "alt": "1920s Carriage House, after",
        "kind": "after"
      }
    ]
  },
  {
    "id": "cottage-porch-1875",
    "title": "1875 Cottage Porch and Ramp",
    "era": "1875 \u00b7 Historic cottage",
    "tags": [
      "historic-restoration"
    ],
    "scope": [
      "New framing",
      "TimberTech decking",
      "Hardie skirting",
      "Accessible ramp"
    ],
    "description": "Porch and ramp rebuilt on a historic 1875 cottage with new framing, TimberTech boards and Hardie skirting.",
    "featured": false,
    "thumbnail": "/projects/cottage-porch-1875/3.jpg",
    "pair": {
      "before": "/projects/cottage-porch-1875/0.jpg",
      "after": "/projects/cottage-porch-1875/3.jpg"
    },
    "images": [
      {
        "src": "/projects/cottage-porch-1875/0.jpg",
        "alt": "1875 Cottage Porch and Ramp, before",
        "kind": "before"
      },
      {
        "src": "/projects/cottage-porch-1875/1.jpg",
        "alt": "1875 Cottage Porch and Ramp, before",
        "kind": "before"
      },
      {
        "src": "/projects/cottage-porch-1875/2.jpg",
        "alt": "1875 Cottage Porch and Ramp, before",
        "kind": "before"
      },
      {
        "src": "/projects/cottage-porch-1875/3.jpg",
        "alt": "1875 Cottage Porch and Ramp, after",
        "kind": "after"
      },
      {
        "src": "/projects/cottage-porch-1875/4.jpg",
        "alt": "1875 Cottage Porch and Ramp, after",
        "kind": "after"
      },
      {
        "src": "/projects/cottage-porch-1875/5.jpg",
        "alt": "1875 Cottage Porch and Ramp, after",
        "kind": "after"
      },
      {
        "src": "/projects/cottage-porch-1875/6.jpg",
        "alt": "1875 Cottage Porch and Ramp, after",
        "kind": "after"
      },
      {
        "src": "/projects/cottage-porch-1875/7.jpg",
        "alt": "1875 Cottage Porch and Ramp, after",
        "kind": "after"
      }
    ]
  },
  {
    "id": "chapel-1905",
    "title": "1905 Chapel Steps and Ramp",
    "era": "1905 \u00b7 Historic church",
    "tags": [
      "historic-restoration"
    ],
    "scope": [
      "New framing",
      "Handrails",
      "TimberTech decking",
      "Accessible ramp"
    ],
    "description": "New steps, ramp and handrails for a 1905 church, framed new and finished in TimberTech so the entrance is safe and accessible without losing its character.",
    "featured": false,
    "thumbnail": "/projects/chapel-1905/3.jpg",
    "pair": {
      "before": "/projects/chapel-1905/0.jpg",
      "after": "/projects/chapel-1905/3.jpg"
    },
    "images": [
      {
        "src": "/projects/chapel-1905/0.jpg",
        "alt": "1905 Chapel Steps and Ramp, before",
        "kind": "before"
      },
      {
        "src": "/projects/chapel-1905/1.jpg",
        "alt": "1905 Chapel Steps and Ramp, before",
        "kind": "before"
      },
      {
        "src": "/projects/chapel-1905/2.jpg",
        "alt": "1905 Chapel Steps and Ramp, before",
        "kind": "before"
      },
      {
        "src": "/projects/chapel-1905/3.jpg",
        "alt": "1905 Chapel Steps and Ramp, after",
        "kind": "after"
      },
      {
        "src": "/projects/chapel-1905/4.jpg",
        "alt": "1905 Chapel Steps and Ramp, after",
        "kind": "after"
      },
      {
        "src": "/projects/chapel-1905/5.jpg",
        "alt": "1905 Chapel Steps and Ramp, after",
        "kind": "after"
      },
      {
        "src": "/projects/chapel-1905/6.jpg",
        "alt": "1905 Chapel Steps and Ramp, after",
        "kind": "after"
      },
      {
        "src": "/projects/chapel-1905/7.jpg",
        "alt": "1905 Chapel Steps and Ramp, after",
        "kind": "after"
      }
    ]
  },
  {
    "id": "victorian-cottage-1890",
    "title": "1890 Victorian Cottage, Porch and Bedroom",
    "era": "1890 \u00b7 Victorian",
    "tags": [
      "historic-restoration"
    ],
    "scope": [
      "Cypress siding & trim",
      "Insulation",
      "ZIP sheathing",
      "Victorian porch",
      "Bedroom bump-out",
      "Paint"
    ],
    "description": "Siding and trim replaced with custom-milled select cypress, with new insulation, ZIP sheathing and custom metal flashing behind it. New wood was primed on all six sides and painted in accent and base colours. The front porch got a Victorian makeover with new posts, brackets, railings with turned balusters and TimberTech boards, and the primary bedroom was extended with a sunroom bump-out under a standing-seam metal roof.",
    "featured": false,
    "thumbnail": "/projects/victorian-cottage-1890/3.jpg",
    "pair": {
      "before": "/projects/victorian-cottage-1890/0.jpg",
      "after": "/projects/victorian-cottage-1890/3.jpg"
    },
    "images": [
      {
        "src": "/projects/victorian-cottage-1890/0.jpg",
        "alt": "1890 Victorian Cottage, Porch and Bedroom, before",
        "kind": "before"
      },
      {
        "src": "/projects/victorian-cottage-1890/1.jpg",
        "alt": "1890 Victorian Cottage, Porch and Bedroom, before",
        "kind": "before"
      },
      {
        "src": "/projects/victorian-cottage-1890/2.jpg",
        "alt": "1890 Victorian Cottage, Porch and Bedroom, before",
        "kind": "before"
      },
      {
        "src": "/projects/victorian-cottage-1890/3.jpg",
        "alt": "1890 Victorian Cottage, Porch and Bedroom, after",
        "kind": "after"
      },
      {
        "src": "/projects/victorian-cottage-1890/4.jpg",
        "alt": "1890 Victorian Cottage, Porch and Bedroom, after",
        "kind": "after"
      },
      {
        "src": "/projects/victorian-cottage-1890/5.jpg",
        "alt": "1890 Victorian Cottage, Porch and Bedroom, after",
        "kind": "after"
      },
      {
        "src": "/projects/victorian-cottage-1890/6.jpg",
        "alt": "1890 Victorian Cottage, Porch and Bedroom, after",
        "kind": "after"
      },
      {
        "src": "/projects/victorian-cottage-1890/7.jpg",
        "alt": "1890 Victorian Cottage, Porch and Bedroom, after",
        "kind": "after"
      }
    ]
  },
  {
    "id": "porch-columns-1920",
    "title": "1920 Porch Columns",
    "era": "1920 \u00b7 Historic house",
    "tags": [
      "historic-restoration"
    ],
    "scope": [
      "Rebuilt columns"
    ],
    "description": "Failing porch columns on a 1920 house rebuilt to match the originals.",
    "featured": false,
    "thumbnail": "/projects/porch-columns-1920/3.jpg",
    "pair": {
      "before": "/projects/porch-columns-1920/0.jpg",
      "after": "/projects/porch-columns-1920/3.jpg"
    },
    "images": [
      {
        "src": "/projects/porch-columns-1920/0.jpg",
        "alt": "1920 Porch Columns, before",
        "kind": "before"
      },
      {
        "src": "/projects/porch-columns-1920/1.jpg",
        "alt": "1920 Porch Columns, before",
        "kind": "before"
      },
      {
        "src": "/projects/porch-columns-1920/2.jpg",
        "alt": "1920 Porch Columns, before",
        "kind": "before"
      },
      {
        "src": "/projects/porch-columns-1920/3.jpg",
        "alt": "1920 Porch Columns, after",
        "kind": "after"
      },
      {
        "src": "/projects/porch-columns-1920/4.jpg",
        "alt": "1920 Porch Columns, after",
        "kind": "after"
      },
      {
        "src": "/projects/porch-columns-1920/5.jpg",
        "alt": "1920 Porch Columns, after",
        "kind": "after"
      },
      {
        "src": "/projects/porch-columns-1920/6.jpg",
        "alt": "1920 Porch Columns, after",
        "kind": "after"
      },
      {
        "src": "/projects/porch-columns-1920/7.jpg",
        "alt": "1920 Porch Columns, after",
        "kind": "after"
      }
    ]
  },
  {
    "id": "three-story-deck",
    "title": "Three-Story Outdoor Living",
    "era": "Deck",
    "tags": [
      "historic-restoration"
    ],
    "scope": [
      "Metal frame",
      "Stamped concrete",
      "Outdoor kitchen",
      "Rooftop terrace"
    ],
    "description": "A three-story metal-frame structure: stamped concrete with an outdoor bar and kitchen on the ground floor, a first-floor patio and a rooftop terrace.",
    "featured": false,
    "thumbnail": "/projects/three-story-deck/3.jpg",
    "pair": {
      "before": "/projects/three-story-deck/0.jpg",
      "after": "/projects/three-story-deck/3.jpg"
    },
    "images": [
      {
        "src": "/projects/three-story-deck/0.jpg",
        "alt": "Three-Story Outdoor Living, before",
        "kind": "before"
      },
      {
        "src": "/projects/three-story-deck/1.jpg",
        "alt": "Three-Story Outdoor Living, before",
        "kind": "before"
      },
      {
        "src": "/projects/three-story-deck/2.jpg",
        "alt": "Three-Story Outdoor Living, before",
        "kind": "before"
      },
      {
        "src": "/projects/three-story-deck/3.jpg",
        "alt": "Three-Story Outdoor Living, after",
        "kind": "after"
      },
      {
        "src": "/projects/three-story-deck/4.jpg",
        "alt": "Three-Story Outdoor Living, after",
        "kind": "after"
      },
      {
        "src": "/projects/three-story-deck/5.jpg",
        "alt": "Three-Story Outdoor Living, after",
        "kind": "after"
      },
      {
        "src": "/projects/three-story-deck/6.jpg",
        "alt": "Three-Story Outdoor Living, after",
        "kind": "after"
      },
      {
        "src": "/projects/three-story-deck/7.jpg",
        "alt": "Three-Story Outdoor Living, after",
        "kind": "after"
      }
    ]
  },
  {
    "id": "deck-rebuild",
    "title": "Deck Rebuild",
    "era": "Deck",
    "tags": [
      "historic-restoration"
    ],
    "scope": [
      "New framing",
      "Composite decking"
    ],
    "description": "Deck rebuilt on new framing with composite boards.",
    "featured": false,
    "thumbnail": "/projects/deck-rebuild/3.jpg",
    "pair": {
      "before": "/projects/deck-rebuild/0.jpg",
      "after": "/projects/deck-rebuild/3.jpg"
    },
    "images": [
      {
        "src": "/projects/deck-rebuild/0.jpg",
        "alt": "Deck Rebuild, before",
        "kind": "before"
      },
      {
        "src": "/projects/deck-rebuild/1.jpg",
        "alt": "Deck Rebuild, before",
        "kind": "before"
      },
      {
        "src": "/projects/deck-rebuild/2.jpg",
        "alt": "Deck Rebuild, before",
        "kind": "before"
      },
      {
        "src": "/projects/deck-rebuild/3.jpg",
        "alt": "Deck Rebuild, after",
        "kind": "after"
      },
      {
        "src": "/projects/deck-rebuild/4.jpg",
        "alt": "Deck Rebuild, after",
        "kind": "after"
      },
      {
        "src": "/projects/deck-rebuild/5.jpg",
        "alt": "Deck Rebuild, after",
        "kind": "after"
      },
      {
        "src": "/projects/deck-rebuild/6.jpg",
        "alt": "Deck Rebuild, after",
        "kind": "after"
      },
      {
        "src": "/projects/deck-rebuild/7.jpg",
        "alt": "Deck Rebuild, after",
        "kind": "after"
      }
    ]
  },
  {
    "id": "vaulted-den",
    "title": "1,000 sq ft Vaulted Den",
    "era": "Addition",
    "tags": [
      "additions"
    ],
    "scope": [
      "Vaulted ceiling",
      "Tiered porch",
      "Cedar posts & beams",
      "Matched brick"
    ],
    "description": "A 1,000 sq ft den with a high vaulted ceiling and a tiered porch under cedar posts and beams. Brick and eaves were matched to the existing house so the addition looks original.",
    "featured": false,
    "thumbnail": "/projects/vaulted-den/3.jpg",
    "pair": {
      "before": "/projects/vaulted-den/0.jpg",
      "after": "/projects/vaulted-den/3.jpg"
    },
    "images": [
      {
        "src": "/projects/vaulted-den/0.jpg",
        "alt": "1,000 sq ft Vaulted Den, before",
        "kind": "before"
      },
      {
        "src": "/projects/vaulted-den/1.jpg",
        "alt": "1,000 sq ft Vaulted Den, before",
        "kind": "before"
      },
      {
        "src": "/projects/vaulted-den/2.jpg",
        "alt": "1,000 sq ft Vaulted Den, before",
        "kind": "before"
      },
      {
        "src": "/projects/vaulted-den/3.jpg",
        "alt": "1,000 sq ft Vaulted Den, after",
        "kind": "after"
      },
      {
        "src": "/projects/vaulted-den/4.jpg",
        "alt": "1,000 sq ft Vaulted Den, after",
        "kind": "after"
      },
      {
        "src": "/projects/vaulted-den/5.jpg",
        "alt": "1,000 sq ft Vaulted Den, after",
        "kind": "after"
      },
      {
        "src": "/projects/vaulted-den/6.jpg",
        "alt": "1,000 sq ft Vaulted Den, after",
        "kind": "after"
      },
      {
        "src": "/projects/vaulted-den/7.jpg",
        "alt": "1,000 sq ft Vaulted Den, after",
        "kind": "after"
      }
    ]
  },
  {
    "id": "second-story-bedroom",
    "title": "Second-Story Bedroom Suite",
    "era": "Addition",
    "tags": [
      "additions"
    ],
    "scope": [
      "Bedroom",
      "Full bath",
      "Porch over pool"
    ],
    "description": "A second-story bedroom addition with a full bath (converted from a half bath, with a walk-in shower) and a remodeled upstairs porch overlooking the pool.",
    "featured": false,
    "thumbnail": "/projects/second-story-bedroom/3.jpg",
    "pair": {
      "before": "/projects/second-story-bedroom/0.jpg",
      "after": "/projects/second-story-bedroom/3.jpg"
    },
    "images": [
      {
        "src": "/projects/second-story-bedroom/0.jpg",
        "alt": "Second-Story Bedroom Suite, before",
        "kind": "before"
      },
      {
        "src": "/projects/second-story-bedroom/1.jpg",
        "alt": "Second-Story Bedroom Suite, before",
        "kind": "before"
      },
      {
        "src": "/projects/second-story-bedroom/2.jpg",
        "alt": "Second-Story Bedroom Suite, before",
        "kind": "before"
      },
      {
        "src": "/projects/second-story-bedroom/3.jpg",
        "alt": "Second-Story Bedroom Suite, after",
        "kind": "after"
      },
      {
        "src": "/projects/second-story-bedroom/4.jpg",
        "alt": "Second-Story Bedroom Suite, after",
        "kind": "after"
      },
      {
        "src": "/projects/second-story-bedroom/5.jpg",
        "alt": "Second-Story Bedroom Suite, after",
        "kind": "after"
      },
      {
        "src": "/projects/second-story-bedroom/6.jpg",
        "alt": "Second-Story Bedroom Suite, after",
        "kind": "after"
      },
      {
        "src": "/projects/second-story-bedroom/7.jpg",
        "alt": "Second-Story Bedroom Suite, after",
        "kind": "after"
      }
    ]
  },
  {
    "id": "primary-bath-dressing-room",
    "title": "Primary Bath and Dressing Room",
    "era": "Bathroom",
    "tags": [
      "interior-remodels"
    ],
    "scope": [
      "Walk-in shower",
      "Soaking tub",
      "Dressing room"
    ],
    "description": "Primary bath remodel with a new walk-in shower, soaking tub and dressing room.",
    "featured": false,
    "thumbnail": "/projects/primary-bath-dressing-room/0.jpg",
    "pair": null,
    "images": [
      {
        "src": "/projects/primary-bath-dressing-room/0.jpg",
        "alt": "Primary Bath and Dressing Room, after",
        "kind": "after"
      },
      {
        "src": "/projects/primary-bath-dressing-room/1.jpg",
        "alt": "Primary Bath and Dressing Room, after",
        "kind": "after"
      },
      {
        "src": "/projects/primary-bath-dressing-room/2.jpg",
        "alt": "Primary Bath and Dressing Room, after",
        "kind": "after"
      },
      {
        "src": "/projects/primary-bath-dressing-room/3.jpg",
        "alt": "Primary Bath and Dressing Room, after",
        "kind": "after"
      },
      {
        "src": "/projects/primary-bath-dressing-room/4.jpg",
        "alt": "Primary Bath and Dressing Room, after",
        "kind": "after"
      }
    ]
  },
  {
    "id": "breezeway-playroom",
    "title": "Breezeway to Playroom",
    "era": "Remodel",
    "tags": [
      "interior-remodels"
    ],
    "scope": [
      "Enclosed breezeway",
      "Oak staircase",
      "Matching railings"
    ],
    "description": "The enclosed breezeway between house and garage became a playroom, with a new oak staircase and railings built to match the main house. The same home got a primary bath remodel with a new tub/shower and custom vanity.",
    "featured": false,
    "thumbnail": "/projects/breezeway-playroom/3.jpg",
    "pair": {
      "before": "/projects/breezeway-playroom/0.jpg",
      "after": "/projects/breezeway-playroom/3.jpg"
    },
    "images": [
      {
        "src": "/projects/breezeway-playroom/0.jpg",
        "alt": "Breezeway to Playroom, before",
        "kind": "before"
      },
      {
        "src": "/projects/breezeway-playroom/1.jpg",
        "alt": "Breezeway to Playroom, before",
        "kind": "before"
      },
      {
        "src": "/projects/breezeway-playroom/2.jpg",
        "alt": "Breezeway to Playroom, before",
        "kind": "before"
      },
      {
        "src": "/projects/breezeway-playroom/3.jpg",
        "alt": "Breezeway to Playroom, after",
        "kind": "after"
      },
      {
        "src": "/projects/breezeway-playroom/4.jpg",
        "alt": "Breezeway to Playroom, after",
        "kind": "after"
      },
      {
        "src": "/projects/breezeway-playroom/5.jpg",
        "alt": "Breezeway to Playroom, after",
        "kind": "after"
      },
      {
        "src": "/projects/breezeway-playroom/6.jpg",
        "alt": "Breezeway to Playroom, after",
        "kind": "after"
      },
      {
        "src": "/projects/breezeway-playroom/7.jpg",
        "alt": "Breezeway to Playroom, after",
        "kind": "after"
      }
    ]
  },
  {
    "id": "home-office",
    "title": "Home Office from Open Plan",
    "era": "Remodel",
    "tags": [
      "interior-remodels"
    ],
    "scope": [
      "Home office",
      "Hand-scraped floors refinished"
    ],
    "description": "A home office carved out of an open-plan living area, with the hand-scraped hardwood floors refinished across the whole first floor.",
    "featured": false,
    "thumbnail": "/projects/home-office/3.jpg",
    "pair": {
      "before": "/projects/home-office/0.jpg",
      "after": "/projects/home-office/3.jpg"
    },
    "images": [
      {
        "src": "/projects/home-office/0.jpg",
        "alt": "Home Office from Open Plan, before",
        "kind": "before"
      },
      {
        "src": "/projects/home-office/1.jpg",
        "alt": "Home Office from Open Plan, before",
        "kind": "before"
      },
      {
        "src": "/projects/home-office/2.jpg",
        "alt": "Home Office from Open Plan, before",
        "kind": "before"
      },
      {
        "src": "/projects/home-office/3.jpg",
        "alt": "Home Office from Open Plan, after",
        "kind": "after"
      },
      {
        "src": "/projects/home-office/4.jpg",
        "alt": "Home Office from Open Plan, after",
        "kind": "after"
      },
      {
        "src": "/projects/home-office/5.jpg",
        "alt": "Home Office from Open Plan, after",
        "kind": "after"
      },
      {
        "src": "/projects/home-office/6.jpg",
        "alt": "Home Office from Open Plan, after",
        "kind": "after"
      },
      {
        "src": "/projects/home-office/7.jpg",
        "alt": "Home Office from Open Plan, after",
        "kind": "after"
      }
    ]
  },
  {
    "id": "bath-remodel-tub-shower",
    "title": "Primary Bath Remodel",
    "era": "Bathroom",
    "tags": [
      "interior-remodels"
    ],
    "scope": [
      "Tub & surround",
      "Shower",
      "Vanity"
    ],
    "description": "Primary bath remodel with a new tub and surround, shower and vanity.",
    "featured": false,
    "thumbnail": "/projects/bath-remodel-tub-shower/1.jpg",
    "pair": {
      "before": "/projects/bath-remodel-tub-shower/0.jpg",
      "after": "/projects/bath-remodel-tub-shower/1.jpg"
    },
    "images": [
      {
        "src": "/projects/bath-remodel-tub-shower/0.jpg",
        "alt": "Primary Bath Remodel, before",
        "kind": "before"
      },
      {
        "src": "/projects/bath-remodel-tub-shower/1.jpg",
        "alt": "Primary Bath Remodel, after",
        "kind": "after"
      },
      {
        "src": "/projects/bath-remodel-tub-shower/2.jpg",
        "alt": "Primary Bath Remodel, after",
        "kind": "after"
      },
      {
        "src": "/projects/bath-remodel-tub-shower/3.jpg",
        "alt": "Primary Bath Remodel, after",
        "kind": "after"
      },
      {
        "src": "/projects/bath-remodel-tub-shower/4.jpg",
        "alt": "Primary Bath Remodel, after",
        "kind": "after"
      }
    ]
  },
  {
    "id": "soaking-tub-bath",
    "title": "Soaking Tub Bath",
    "era": "Bathroom",
    "tags": [
      "interior-remodels"
    ],
    "scope": [
      "Soaking tub/shower combo"
    ],
    "description": "Primary bath remodel built around a new soaking tub and shower combination.",
    "featured": false,
    "thumbnail": "/projects/soaking-tub-bath/2.jpg",
    "pair": {
      "before": "/projects/soaking-tub-bath/0.jpg",
      "after": "/projects/soaking-tub-bath/2.jpg"
    },
    "images": [
      {
        "src": "/projects/soaking-tub-bath/0.jpg",
        "alt": "Soaking Tub Bath, before",
        "kind": "before"
      },
      {
        "src": "/projects/soaking-tub-bath/1.jpg",
        "alt": "Soaking Tub Bath, before",
        "kind": "before"
      },
      {
        "src": "/projects/soaking-tub-bath/2.jpg",
        "alt": "Soaking Tub Bath, after",
        "kind": "after"
      },
      {
        "src": "/projects/soaking-tub-bath/3.jpg",
        "alt": "Soaking Tub Bath, after",
        "kind": "after"
      },
      {
        "src": "/projects/soaking-tub-bath/4.jpg",
        "alt": "Soaking Tub Bath, after",
        "kind": "after"
      }
    ]
  }
];
