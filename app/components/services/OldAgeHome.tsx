
// import { getServiceFaqs } from "@/lib/faq";
// import ServiceDesign, { ServiceData } from "./servicedetailspage/ServiceDesign";

// import {
//     nriElderCareBanner,
//     nriElderCareImage,
//     nri1,
//     nri2,
//     nri3,
//     nri4,
//     nri5,
//     nri6,
//     nri7,
//     nri8,
//     imgWhyChoose,
//     tick,
//     imgStepIcon1,
//     imgStepIcon2,
//     imgStepIcon3,
//     imgStepIcon4,
//     imgCtaBanner,
// } from "@/lib/assets";

// export const oldAgeHomeData: ServiceData = {
//     hero: {
//         badge: "Comfortable & Caring Residential Living",
//         title: "Paid Old Age Home Services",
//         description:
//             "A safe, comfortable and caring residential environment for senior citizens. Enjoy accommodation, daily meals, housekeeping and essential maintenance with dedicated support.",
//         image: nriElderCareBanner,
//         imageAlt: "Comfortable old age home accommodation",
//         button: "Book Now",
//     },

//     introduction: {
//         title: "A Comfortable Home for Your Golden Years",
//         description:
//             "Finding the right place for elderly parents and loved ones is important. CuroAid provides paid old age home accommodation with food, room maintenance, housekeeping and daily living support. We aim to create a comfortable environment where senior citizens can enjoy their everyday lives with care, dignity and peace of mind.",
//         image: nriElderCareImage,
//         imageAlt: "Senior citizens enjoying comfortable residential care",
//         button: "Book Old Age Home",
//     },

//     services: {
//         badge: "OUR FACILITIES",
//         title: "Old Age Home Facilities & Services",
//         description:
//             "We take care of essential daily living needs so senior citizens can enjoy a comfortable and well-maintained residential environment.",
//         items: [
//             {
//                 title: "Comfortable Accommodation",
//                 description:
//                     "Well-maintained residential rooms designed to provide senior citizens with a comfortable and peaceful living environment.",
//                 image: nri1,
//                 imageAlt: "Comfortable old age home accommodation",
//             },
//             {
//                 title: "Daily Food & Meals",
//                 description:
//                     "Daily food and meal arrangements are managed by CuroAid, with attention to residents' dietary requirements.",
//                 image: nri2,
//                 imageAlt: "Daily meals for old age home residents",
//             },
//             {
//                 title: "Room Maintenance",
//                 description:
//                     "Regular room cleaning, housekeeping and maintenance to ensure a clean and comfortable living space.",
//                 image: nri3,
//                 imageAlt: "Clean and maintained residential rooms",
//             },
//             {
//                 title: "Daily Living Assistance",
//                 description:
//                     "Support with everyday activities and personal care based on each resident's individual requirements.",
//                 image: nri4,
//                 imageAlt: "Daily assistance for senior citizens",
//             },
//             {
//                 title: "Healthcare Coordination",
//                 description:
//                     "Assistance in coordinating doctor consultations, healthcare visits and medical support whenever required.",
//                 image: nri5,
//                 imageAlt: "Healthcare coordination for senior citizens",
//             },
//             {
//                 title: "Nursing Care Support",
//                 description:
//                     "Nursing support can be arranged based on residents' healthcare requirements and service availability.",
//                 image: nri6,
//                 imageAlt: "Nursing support for elderly residents",
//             },
//             {
//                 title: "Safety & Well-being",
//                 description:
//                     "A supportive residential environment with attention to residents' comfort, safety and everyday well-being.",
//                 image: nri7,
//                 imageAlt: "Safe residential environment for elderly people",
//             },
//             {
//                 title: "Recreational Activities",
//                 description:
//                     "Opportunities for social interaction, relaxation and enjoyable activities to encourage an active lifestyle.",
//                 image: nri8,
//                 imageAlt: "Recreational activities for senior citizens",
//             },
//         ],
//     },

//     whyChoose: {
//         badge: "WHY CHOOSE US",
//         title: "Why Choose CuroAid Old Age Home?",
//         description: (
//             <>
//                 Choosing an old age home is an important decision for every family.
//                 CuroAid focuses on providing a comfortable residential experience
//                 with{" "}
//                 <strong className="font-semibold text-black">
//                     accommodation, daily food, housekeeping, maintenance and dedicated
//                     support for senior citizens.
//                 </strong>
//             </>
//         ),
//         image: imgWhyChoose,
//         imageAlt: "Comfortable old age home facilities",

//         items: [
//             {
//                 title: "Comfortable Accommodation",
//                 description:
//                     "A peaceful residential environment designed for comfortable senior living.",
//                 icon: tick,
//             },
//             {
//                 title: "Food Included",
//                 description:
//                     "Daily food and meal arrangements are managed as part of the residential service.",
//                 icon: tick,
//             },
//             {
//                 title: "Maintenance & Housekeeping",
//                 description:
//                     "Regular cleaning, room upkeep and general facility maintenance are taken care of.",
//                 icon: tick,
//             },
//             {
//                 title: "Daily Care & Assistance",
//                 description:
//                     "Support with everyday activities based on individual care requirements.",
//                 icon: tick,
//             },
//             {
//                 title: "Healthcare Coordination",
//                 description:
//                     "Help coordinating doctor consultations and additional healthcare services when needed.",
//                 icon: tick,
//             },
//             {
//                 title: "Family Peace of Mind",
//                 description:
//                     "A supportive living arrangement where families can feel more confident about their loved ones' daily needs.",
//                 icon: tick,
//             },
//         ],
//     },

//     booking: {
//         badge: "HOW TO JOIN",
//         title: "How to Book an Old Age Home",
//         description:
//             "Finding a comfortable residential space for your loved ones is simple with CuroAid.",
//         image: nriElderCareBanner,
//         imageAlt: "Old age home booking process",
//         button: "Book Old Age Home",

//         steps: [
//             {
//                 num: "01",
//                 title: "Contact Our Team",
//                 description:
//                     "Get in touch with us and share your requirements for old age home accommodation.",
//                 icon: imgStepIcon1,
//             },
//             {
//                 num: "02",
//                 title: "Share Resident Details",
//                 description:
//                     "Provide the senior citizen's age, health condition, daily care requirements and preferred location.",
//                 icon: imgStepIcon2,
//             },
//             {
//                 num: "03",
//                 title: "Discuss Fees & Facilities",
//                 description:
//                     "Understand the accommodation, food, maintenance, facilities and applicable monthly charges.",
//                 icon: imgStepIcon3,
//             },
//             {
//                 num: "04",
//                 title: "Confirm Your Booking",
//                 description:
//                     "Complete the booking process and arrange a comfortable stay for your loved one.",
//                 icon: imgStepIcon4,
//             },
//         ],
//     },

//     cta: {
//         title: "Looking for a Comfortable Home for Your Loved Ones?",
//         description:
//             "Give your parents and elderly family members a comfortable place to stay with accommodation, daily food, housekeeping and maintenance managed by CuroAid.",
//         image: imgCtaBanner,
//         imageAlt: "Comfortable old age home for senior citizens",
//         button: "Book Old Age Home",
//     },

//     faq: {
//         badge: "FAQ",
//         title: "Frequently Asked Questions",
//         items: [
//             {
//                 question: "What is an old age home?",
//                 answer:
//                     "An old age home is a residential facility where senior citizens can stay and receive accommodation, meals, daily living assistance and other support services.",
//             },
//             {
//                 question: "Is CuroAid old age home a paid service?",
//                 answer:
//                     "Yes. CuroAid old age home accommodation is a paid residential service. Residents are required to pay the applicable accommodation and service charges.",
//             },
//             {
//                 question: "Is food included in the monthly charges?",
//                 answer:
//                     "Yes. Daily food and meal arrangements are managed by CuroAid as part of the residential service package. Please confirm the applicable package and meal arrangements with our team.",
//             },
//             {
//                 question: "Is room maintenance included?",
//                 answer:
//                     "Yes. Regular room housekeeping, cleaning and general facility maintenance are managed by CuroAid as part of the residential service.",
//             },
//             {
//                 question: "Can elderly people receive daily assistance?",
//                 answer:
//                     "Yes. Daily living assistance can be arranged based on the resident's individual needs and the care facilities available.",
//             },
//             {
//                 question: "Is medical care available?",
//                 answer:
//                     "Doctor consultations, nursing support and other healthcare services can be coordinated based on medical requirements and availability. Additional charges may apply.",
//             },
//             {
//                 question: "How much does an old age home cost?",
//                 answer:
//                     "The charges depend on accommodation type, care requirements and selected facilities. Contact our team to understand the available packages and monthly fees.",
//             },
//             {
//                 question: "Can family members visit residents?",
//                 answer:
//                     "Family visits can be arranged according to the old age home's visiting policies and timings.",
//             },
//             {
//                 question: "How can I book an old age home?",
//                 answer:
//                     "Contact CuroAid, share the resident's details and care requirements, discuss the available facilities and charges, and confirm your booking.",
//             },
//         ],
//     },
// };

// export default async function OldAgeHomeContent() {
//     const oldAgeFaqs = await getServiceFaqs("Old Age Home");

//     const updatedData: ServiceData = {
//         ...oldAgeHomeData,
//         faq: {
//             ...oldAgeHomeData.faq,
//             items:
//                 oldAgeFaqs.length > 0
//                     ? oldAgeFaqs.map((faq) => ({
//                         question: faq.question,
//                         answer: faq.answer,
//                     }))
//                     : oldAgeHomeData.faq.items,
//         },
//     };

//     return <ServiceDesign data={updatedData} />;
// }
