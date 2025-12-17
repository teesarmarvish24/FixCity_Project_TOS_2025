export const generateSeedData = () => [
  {
    id: 1,
    title: "Pothole",
    description: "Deep pothole causing accidents.",
    location: "Surulere, Lagos",
    status: "Open",
    priority: "High",
    estimatedCost: "₦85,000",
    verificationCount: 15,
    isSecurityThreat: false,
    pledgedAmount: 15000
  },
  {
    id: 2,
    title: "Street Light",
    description: "Dark street creating security risk.",
    location: "Victoria Island",
    status: "Pending",
    priority: "Critical",
    estimatedCost: "₦45,000",
    verificationCount: 8,
    isSecurityThreat: true,
    pledgedAmount: 5000
  }
];