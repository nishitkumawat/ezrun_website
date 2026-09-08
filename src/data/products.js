import {
  Sun,
  Droplets,
  Zap,
  ShieldCheck,
  Wifi,
  Globe,
  Smartphone,
  Key,
  RotateCcw,
  Clock,
  BatteryCharging,
  Calendar,
  Watch,
  PlayCircle,
  Layout,
  Timer,
  Sprout,
  Factory,
  Settings,
  Layers,
  CircuitBoard,
} from "lucide-react";

export const products = [
  {
    id: "solar",
    isActive: false,
    hero: {
      badgeText: "Maximum Energy Yield",
      badgeIcon: Zap,
      titlePrimary: "AI Based Solar",
      titleSecondary: "Monitoring & Washing",
      descriptionDesktop:
        "This is our advanced solar monitoring system which helps you track all the information about your solar panels. Maximize your investment with real-time tracking and automated maintenance.",
      descriptionMobile:
        "Maximize your investment with real-time tracking and automated maintenance.",
      priceAmount: "₹ 3500",
      priceSuffix: "+ Taxes",
      priceNote: "(Negotiable for bulk orders)",
      priceBadge: "",
      image: "/assets/solar3.jpeg",
      whatsappMsg:
        "I am interested in the AI Based Solar monitoring and washing system. Please provide more details.",
      buttons: [
        { type: "inquiry", text: "Send Inquiry" },
        {
          type: "app_demo",
          text: "App Demo",
          link: "/app-demo/solar-monitoring",
        },
      ],
    },
    sections: [
      {
        type: "text_cards",
        title: "How it Works?",
        subtitle:
          "Advanced dust detection algorithms coupled with precision cleaning hardware.",
        items: [
          {
            icon: Droplets,
            title: "Autowash Feature",
            desc: "The system automatically detects dust accumulation on your solar panels. When detected, it will automatically turn on your cleaning mechanism. If you don't have a cleaning mechanism installed, it will send an instant alert to your device so you can clean the solar panels yourself and maintain peak efficiency.",
          },
          {
            icon: Sun,
            title: "Smart Monitoring",
            desc: "Track production metrics, voltage fluctuations, and maintenance history. Our AI analyzes performance data to provide deep insights into your energy generation and system health, accessible from anywhere via our unified app.",
          },
        ],
      },
      {
        type: "modes",
        title: "Setup & Connectivity",
        items: [
          {
            icon: Wifi,
            title: "For Offline Mode",
            desc: "In this mode you don't need any internet connection at the place of solar installation, but you must be within a 100m range. Just turn on your WiFi and connect to the solar hotspot using the ID and password provided in the box. Open the app to see all details. Autowash also works flawlessly in offline mode.",
          },
          {
            icon: Globe,
            title: "For Online Mode",
            desc: "Connect to the solar device via WiFi, enter your home WiFi SSID and password, and specify your solar location. Once connected, you can monitor and trigger washing from any point in the world. Autowash is slightly more accurate in this mode due to cloud-based AI detection.",
          },
        ],
      },
      {
        type: "gallery_grid",
        title: "Smart Washing Interface",
        icon: Layout,
        images: [
          "/assets/wash_1.jpeg",
          "/assets/wash2.jpeg",
          "/assets/wash_3.jpeg",
        ],
      },
    ],
    cta: {
      title: "Ready to boost your solar output?",
      desc: "Join hundreds of happy customers using EzRun to keep their solar panels clean and efficient.",
      buttonText: "Contact for Bulk Orders",
    },
  },
    {
    id: "solar-wash-controller",
    isActive: true,
    hero: {
      badgeText: "Boost Solar Efficiency",
      badgeIcon: Zap,
      titlePrimary: "Smart",
      titleSecondary: "Solar Panel Wash Controller",
      descriptionDesktop:
        "Automatic solar panel cleaning system designed to improve your solar efficiency and reduce manual effort. Our state-of-the-art automation ensures your solar panels remain spotlessly clean for maximum generation.",
      descriptionMobile:
        "Automatic solar panel cleaning to maximize efficiency with zero manual effort.",
      priceAmount: "₹1,699",
      priceSuffix: "/ unit",
      priceNote: "* Price negotiable for bulk orders",
      priceBadge: "Bulk Discounts Available",
      image: "/assets/solar3.jpeg",
      whatsappMsg:
        "I am interested in the Smart Solar Panel Wash Controller. Please provide more details.",
      buttons: [
        { type: "inquiry", text: "Send Inquiry" },
        {
          type: "manual",
          text: "Details",
          link: "/product/solar-wash-controller/manual",
        },
        // { type: "setup", text: "Setup Guide", link: "/setup" },
        { type: "app_demo", text: "Live App Demo", link: "/app-demo/solar" },
      ],
    },
    sections: [
      {
        type: "bullets_grid",
        title: "Cleaning Options",
        items: [
          {
            icon: Calendar,
            title: "Scheduled Cleaning",
            desc: "Ideal for regular, fixed cleaning routines.",
            bullets: [
              "Choose which days to clean",
              "Set start time",
              "Set cleaning duration",
            ],
          },
          {
            icon: Watch,
            title: "Interval Cleaning",
            desc: "Best for dusty or industrial areas.",
            bullets: [
              "Every 12 hours",
              "Every 24 hours",
              "Custom time interval",
            ],
          },
          {
            icon: PlayCircle,
            title: "Manual Cleaning",
            desc: "Useful for emergency or extra cleaning.",
            bullets: [
              "Start/Stop anytime from mobile",
              "Doesn't disturb schedules",
              "Works without internet",
            ],
          },
        ],
      },
      {
        type: "gallery_grid",
        title: "Smart Washing Interface",
        icon: Layout,
        images: [
          "/assets/wash_1.jpeg",
          "/assets/wash2.jpeg",
          "/assets/wash_3.jpeg",
        ],
      },
      {
        type: "features_grid",
        title: "Why You Need This?",
        items: [
          {
            icon: Droplets,
            title: "Auto Cleaning",
            desc: "Automatically cleans solar panels at the right time.",
          },
          {
            icon: Clock,
            title: "Saves Time",
            desc: "Reduces manual effort and cleaning time.",
          },
          {
            icon: Zap,
            title: "Improves Power",
            desc: "Increases electricity generation by keeping panels clean.",
          },
          {
            icon: Wifi,
            title: "Offline Capable",
            desc: "Works perfectly even without internet connection.",
          },
          {
            icon: BatteryCharging,
            title: "Power Safe",
            desc: "Remembers settings even after power cuts.",
          },
        ],
      },
    ],
    cta: {
      title: "Bulk Orders & Custom Needs",
      desc: "Special pricing for bulk orders. Suitable for large solar installations with custom cleaning schedules available.",
      buttonText: "Contact for Bulk Orders",
    },
  },
  {
    id: "shutter",
    isActive: true,
    hero: {
      badgeText: "Best in Class Security",
      badgeIcon: ShieldCheck,
      titlePrimary: "Advanced",
      titleSecondary: "Shutter Controller",
      descriptionDesktop:
        "Secure, robust, and smart automation for your industrial and residential shutters. Experience the perfect blend of physical security and mobile convenience.",
      descriptionMobile:
        "Secure & smart mobile automation for your rolling shutters.",
      priceAmount: "₹2,999",
      priceSuffix: "+ Taxes",
      priceNote: "* Complete set with access points included.",
      priceBadge: "Standard Device",
      image: "/assets/shutter.png",
      whatsappMsg:
        "I am interested in the Advanced Shutter Controller. Please provide more details.",
      buttons: [
        { type: "inquiry", text: "Send Inquiry" },
        { type: "manual", text: "Manual", link: null },
        { type: "app_demo", text: "Live App Demo", link: "/app-demo/shutter" },
      ],
    },
    sections: [
      {
        type: "bullets_grid",
        title: "Technical Specifications",
        items: [
          {
            icon: Wifi,
            title: "Connectivity",
            bullets: [
              "2.4GHz WiFi Support",
              "Access Point: 'Shutter_AP'",
              "Config IP: 192.168.4.1",
              "16-character Unique Device ID",
            ],
          },
          {
            icon: Key,
            title: "Keypad Controls",
            bullets: [
              "A: Open Shutter",
              "B: Stop",
              "C: Close Shutter",
              "#: Start Password Entry",
              "*: Confirm Entry",
            ],
          },
          {
            icon: RotateCcw,
            title: "Maintenance",
            bullets: [
              "5s Hold 'D' for Factory Reset",
              "Over-the-air updates support",
              "Status LED Indicators",
              "Industrial Grade Build",
            ],
          },
        ],
      },
      {
        type: "features_grid",
        title: "Why Choose EzRun?",
        items: [
          {
            icon: Smartphone,
            title: "Dual Control",
            desc: "Operate via Android app or physical keypad.",
          },
          {
            icon: Wifi,
            title: "WiFi Enabled",
            desc: "Remote operation via 2.4GHz WiFi network.",
          },
          {
            icon: Key,
            title: "PIN Security",
            desc: "Secure password protection for manual operation.",
          },
          {
            icon: ShieldCheck,
            title: "1-Year Warranty",
            desc: "Industrial grade reliability with full support.",
          },
          {
            icon: RotateCcw,
            title: "Easy Reset",
            desc: "Quick reconfiguration and device reset options.",
          },
        ],
      },
      {
        type: "overview_split",
        title: "Product Overview",
        icon: Layout,
        leftImage: "/assets/motor_box.png",
        rightImage: "/assets/motor.jpeg",
      },
    ],
    cta: {
      title: "Secure your industrial premises today",
      desc: "Join hundreds of industrial and residential users who trust EzRun for their rolling shutter security.",
      buttonText: "Contact for Bulk Orders",
    },
  },
  {
    id: "multi-station-timer",
    isActive: true,
    hero: {
      badgeText: "Smart Irrigation Control",
      badgeIcon: Timer,
      titlePrimary: "Multi-Station",
      titleSecondary: "Timer Controller",
      descriptionDesktop:
        "The Ezrun Multi-Station Timer Controller is a reliable and versatile automatic irrigation controller designed for residential, commercial, agricultural, and landscape irrigation systems. With the ability to independently control multiple irrigation stations, it provides flexible scheduling and efficient irrigation management.",
      descriptionMobile:
        "Versatile automatic irrigation controller with multi-station scheduling for lawns, farms, and landscapes.",
      priceAmount: "Contact Us",
      priceSuffix: "",
      priceNote: "* Price varies based on station count & configuration",
      priceBadge: "Bulk Discounts Available",
      image: "/assets/multi3.png",
      whatsappMsg:
        "I am interested in the Ezrun Multi-Station Timer Controller. Please provide more details.",
      buttons: [
        { type: "inquiry", text: "Send Inquiry" },
        {
          type: "manual",
          text: "Details",
          link: null,
        },
      ],
    },
    sections: [
      {
        type: "text_cards",
        title: "How it Works?",
        subtitle:
          "Precision irrigation scheduling and multi-zone control for optimal water management.",
        items: [
          {
            icon: Timer,
            title: "Automated Scheduling",
            desc: "Create customized watering schedules for different irrigation zones, ensuring that each area receives the required amount of water at the right time. The controller supports multiple independent programs with flexible start times, run durations, and day-of-week selections.",
          },
          {
            icon: Layers,
            title: "Multi-Zone Control",
            desc: "Independently control multiple irrigation stations from a single unit. Each station can be programmed with its own schedule, duration, and frequency — perfect for managing diverse landscapes with varying water requirements across different soil types and plant species.",
          },
        ],
      },
      {
        type: "bullets_grid",
        title: "Applications",
        items: [
          {
            icon: Sprout,
            title: "Residential & Landscaping",
            desc: "Ideal for homes, gardens, and commercial landscapes.",
            bullets: [
              "Residential Lawn Irrigation",
              "Garden & Landscape Irrigation",
              "Villas & Farmhouses",
              "Parks & Recreation Areas",
              "Hotel & Resort Landscaping",
            ],
          },
          {
            icon: Factory,
            title: "Agricultural & Commercial",
            desc: "Built for large-scale farming and commercial use.",
            bullets: [
              "Farm & Agricultural Irrigation",
              "Nursery & Greenhouse Irrigation",
              "Commercial Landscaping",
              "Sports Turf Irrigation",
              "Agricultural Water Management",
            ],
          },
          {
            icon: Settings,
            title: "Irrigation Systems",
            desc: "Compatible with all major irrigation system types.",
            bullets: [
              "Drip Irrigation Systems",
              "Automatic Sprinkler Systems",
              "Multi-Zone Irrigation Systems",
              "Solenoid Valve Systems",
              "Water-Efficient Irrigation Projects",
            ],
          },
        ],
      },
      {
        type: "features_grid",
        title: "Key Features",
        items: [
          {
            icon: Timer,
            title: "Multi-Station",
            desc: "Independently control multiple irrigation zones.",
          },
          {
            icon: Calendar,
            title: "Flexible Scheduling",
            desc: "Customizable programs with day and time selection.",
          },
          {
            icon: Droplets,
            title: "Water Efficient",
            desc: "Reduce water wastage with precise scheduling.",
          },
          {
            icon: CircuitBoard,
            title: "LCD Display",
            desc: "16x2 LCD display with 4-button navigation.",
          },
          {
            icon: ShieldCheck,
            title: "Reliable Build",
            desc: "DIN rail mountable with industrial-grade durability.",
          },
        ],
      },
      {
        type: "overview_split",
        title: "Product Overview",
        icon: Layout,
        leftImage: "/assets/multi_station_timer_1.jpg",
        rightImage: "/assets/multi_station_timer_2.jpg",
      },
    ],
    cta: {
      title: "Upgrade your irrigation system today",
      desc: "Join hundreds of farms, gardens, and commercial landscapes using Ezrun for smart, efficient, and automated irrigation control.",
      buttonText: "Contact for Bulk Orders",
    },
  },

];
