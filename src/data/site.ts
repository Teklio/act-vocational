/**
 * Single source of truth for all site content.
 * Update contact / bank details here and every page picks them up.
 */

export const site = {
  name: "ACT Vocational Rehabilitation Training Centre",
  shortName: "ACT Vocational Rehabilitation",
  tagline: "For mentally challenged & physically disabled",
  trust: "Abhayam Charitable Trust",
  trustReg: "155/2005",
  ocbNo: "2741/2024",
  rpwdNo: "SJD/3564/2025",
  founded: 2005,
  manager: "P. P. Eanu",
  address: [
    "Chirattakulam, Edathanattukara PO",
    "Alanallur Via, Palakkad – 678601",
    "Kerala, India",
  ],
  phones: [
    { label: "Office", display: "04924 266331", tel: "+914924266331" },
    { label: "Mobile", display: "88486 64014", tel: "+918848664014" },
    { label: "Mobile", display: "94476 22794", tel: "+919447622794" },
  ],
  whatsapp: "919447622794",
  email: "abhayamvtc@gmail.com",
  mapQuery:
    "ACT Vocational Rehabilitation Training Centre, Edathanattukara, Palakkad",
} as const;

/** Bank / UPI details for the Help page. */
export const bankAccounts = [
  {
    bank: "Kerala Bank",
    branch: "Alanallur Branch",
    accountNumber: "15201280120011",
    ifsc: "KSBK0001520",
  },
  {
    bank: "State Bank of India (SBI)",
    branch: "Edathanattukara Branch",
    accountNumber: "42850349438",
    ifsc: "SBIN0008610",
  },
] as const;

export const donation = {
  upiId: "actvocationaledk@sbi",
  gpay: "9447622794",
  upiPhone: "+91 88486 64014",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/help", label: "Help" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export const stats = [
  { value: 77, suffix: "", label: "Members supported" },
  { value: 25, suffix: "", label: "Vocational trainees" },
  { value: 20, suffix: "+", label: "Years of service" },
  { value: 100, suffix: "", label: "Approved capacity (OCB)" },
];

export type GalleryItem = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export const gallery: GalleryItem[] = [
  { src: "/gallery/act-01.jpg", width: 2000, height: 1500, alt: "Trainees and staff gathered at the centre with tricolour decorations", caption: "Celebration day at the centre" },
  { src: "/gallery/act-07.jpg", width: 2000, height: 1500, alt: "Group of trainees in maroon ACT shirts", caption: "Our trainees, our family" },
  { src: "/gallery/act-02.jpg", width: 2000, height: 1500, alt: "Trainees on an outing with the Pakal Veedu banner", caption: "A day out with the trainees" },
  { src: "/gallery/act-05.jpg", width: 1500, height: 2000, alt: "Collage of programmes and felicitations", caption: "Programmes & felicitations" },
  { src: "/gallery/act-03.jpg", width: 2000, height: 1500, alt: "Trainees and well-wishers at an outing", caption: "Together with well-wishers" },
  { src: "/gallery/act-04.jpg", width: 1500, height: 2000, alt: "Members and guests gathered in a hall", caption: "Meeting with supporters" },
  { src: "/gallery/act-06.jpg", width: 2000, height: 1500, alt: "A large group seated together at the centre", caption: "The ACT community" },
  { src: "/gallery/act-08.jpg", width: 2000, height: 1500, alt: "Trainees seated at a programme", caption: "Learning and celebrating" },
  { src: "/gallery/act-09.jpg", width: 2000, height: 2000, alt: "Guests honouring a portrait at the centre", caption: "Guests visiting the centre" },
];

export const programmes = [
  { icon: "stitch", title: "Crafts & Stitching", text: "Hands-on tailoring and craft work guided by our vocational trainer." },
  { icon: "embroidery", title: "Hand Embroidery", text: "Patient, creative embroidery work that builds focus and confidence." },
  { icon: "jewel", title: "Jewellery Making", text: "Designing and assembling ornaments that are sold to support the centre." },
  { icon: "mat", title: "Doormat Making", text: "Weaving durable doormats (chavitti) as a steady livelihood skill." },
  { icon: "soap", title: "Phenyl & Soap Powder", text: "Making household cleaning products, from preparation to packing." },
  { icon: "pickle", title: "Pickle Making", text: "Preparing home-style pickles under hygienic, supervised conditions." },
] as const;

export const recognitions = [
  { title: "Orphanage Control Board, Kerala", number: `OCB No. ${site.ocbNo}`, note: "Certificate of recognition valid 29/02/2024 – 28/02/2028 · approved for up to 100 members" },
  { title: "RPWD Act Registration", number: site.rpwdNo, note: "Directorate of Social Justice · valid 27/11/2025 – 26/11/2028 · intellectual & multiple disabilities" },
  { title: "Abhayam Charitable Trust", number: `Reg. No. ${site.trustReg}`, note: "Registered in 2005 · the trust that runs the centre" },
  { title: "FSSAI registered food unit", number: "ACT Snehasparsam", note: "Our food production unit is registered under the FSS Act, 2006" },
];
