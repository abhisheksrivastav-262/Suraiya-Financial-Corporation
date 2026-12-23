export const business = {
  name: "Suraiya Financial Corporation",
  address: "3rd Floor, Diwadkar Building, Shivaji Chowk, Near Station, Above Agarwal Eye Clinic, Kalyan West",
  phone: "9619221117",
  email: "suraiyafinancialcorporation@gmail.com",
  tagline: "Your Trust, Our Responsibility",
  founder: "Mohd Kaleem Khan",
};

export const callUrl = business.phone ? `tel:+91${business.phone}` : "/contact";
export const whatsappUrl = business.phone
  ? `https://wa.me/91${business.phone}?text=${encodeURIComponent("Hello Suraiya Financial Corporation, I would like to enquire about your services.")}`
  : "/contact";

export const offerings = [
  ["Health Insurance", "Explore health cover for medical and hospital expenses."],
  ["Personal Accident", "Explore protection against financial loss following an accident."],
  ["Advisor Licence", "Get guidance on advisor licensing requirements, eligibility and application steps."],
  ["Life Insurance", "Explore life cover to help protect your family's financial future."],
  ["NRI & HUF Policies", "Discuss policy options for NRIs and Hindu Undivided Families."],
  ["Term Insurance", "Explore term life protection and coverage options."],
  ["Mutual Funds", "Learn about mutual fund options, risks and investment goals."],
  ["Pension Plan", "Explore options for planning retirement income."],
  ["Marine Insurance", "Discuss cover for eligible goods and marine transit risks."],
  ["Fire Insurance", "Explore protection for property against eligible fire damage."],
  ["Motor Insurance", "Review motor insurance options for your vehicle."],
  ["Workmen Compensation", "Discuss employer cover for eligible workplace injuries."],
  ["Fixed Deposit", "Explore fixed deposit terms and savings options."],
  ["Health Insurance Portability", "Learn about options and conditions for transferring health cover."],
  ["Advisor Recruitment", "Explore health and life insurance advisor opportunities, training and next steps."],
] as const;
