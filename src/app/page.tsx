"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="mediumLarge"
        background="none"
        cardStyle="gradient-bordered"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="glass"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Experiences",
          id: "#experiences",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Fantasy Shaqlawa Castle"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "downward-rays-static-grid",
      }}
      logoText="FANTASY TOWN SHAQLAWA"
      description="سیحراویترین شوێنی وێنەگرتن لە پارێزگای هەولێر. هەڵهاتنێکی ئەفسوناویە کە فانتاسیا لەگەڵ راستیدا یەکدەگرێتەوە، دەورە دراوە بە جوانی سروشتی هەناسەبڕکێ. ڕۆژانە کاتژمێر ٩ی بەیانی کراوە دەبێت"
      buttons={[
        {
          text: "پلانی سەردانەکەت دابنێ",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/view-castle-with-fog-nature-landscape_23-2150743784.jpg?_wi=1"
      imageAlt="Fantasy Shaqlawa Castle against a sunset mountain backdrop"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="هەنگاو بنێنە ناو جیهانێکی چیرۆکی ئەفسانەیی"
      description="لە بەرامبەر دیمەنە هەناسەبڕکێکانی بەرزاییەکانی شەقڵاوە، قەڵاکەمان نوێنەرایەتی دەستکەوتێکی گرینگ دەکات لە تەلارسازی میراتیدا. میوانەکان پێشوازییان لێدەکرێت لە جیهانێکی ڕەنگینیی کۆکراوەدا - لە باخچە پەیکەرسازییەکان و حەوشە ڕازاوەییەکانەوە تا دەگاتە گەورەیی هۆڵە ئاهەنگەکانی - هەر توخمێک ڕێزگرتنێکی بە ئەنقەست بۆ کاری دەستی و میراتی کولتووری"
      imageSrc="http://img.b2bpic.net/free-photo/king-palace-shiva-kingdom-mahal_1376-61.jpg?_wi=1"
      imageAlt="Interior view of Fantasy Shaqlawa Castle, showcasing intricate architecture"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Instagrammable Locations",
          description: "Discover countless spots perfect for your next viral photo, set against breathtaking mountain scenery and unique castle architecture.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-teenage-girl-recording-reels-herself-outdoors-social-media_23-2149749778.jpg?_wi=1",
          imageAlt: "A tourist taking a photo of Fantasy Shaqlawa Castle",
        },
        {
          title: "Family-Friendly Activities",
          description: "Engage in scavenger hunts, interact with costumed characters, and enjoy spacious areas for children to play and explore safely.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-squeezing-lady-s-hand_23-2148293882.jpg?_wi=1",
          imageAlt: "A family enjoying activities within the castle grounds",
        },
        {
          title: "Authentic Cultural Touches",
          description: "Experience local folklore, traditional music, and artisan crafts, celebrating the rich heritage of Kurdistan within our magical setting.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-little-red-riding-hood_23-2149165034.jpg?_wi=1",
          imageAlt: "Traditional cultural performance at Fantasy Shaqlawa Castle",
        },
      ]}
      title="ئەزموونی لەبیرنەکراو چاوەڕێ دەکەین"
      description=" پابەندبوونمان بە ئەزموونێکی ناوازەی میوان لە هەموو وردەکارییەکدا ڕەنگ دەداتەوە. لە گەشتە ڕێنمایی کراوەکانەوە کە گێڕانەوەی مێژوویی دەوڵەمەندی قەڵاکە ڕووناک دەکەنەوە، تا دەگاتە جوانترین دیمەنەکانی سروشتدا، هەر ئاسانکارییەک بە بیرکردنەوە دیزاین کراوە بۆ گۆڕینی سەردانێک بۆ یادەوەرییەکی بەردەوام و  بەنرخ"
    />
  </div>

  <div id="experiences" data-section="experiences">
      <ProductCardFour
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "standard-entry",
          name: "Standard Entry Ticket",
          price: "$20",
          variant: "Per Person",
          imageSrc: "http://img.b2bpic.net/free-psd/international-museum-day-template-design_23-2151382780.jpg",
          imageAlt: "Illustration of a castle entry ticket",
          rating: 5,
        },
        {
          id: "photography-pass",
          name: "Photography Pass",
          price: "$35",
          variant: "Special Access",
          imageSrc: "http://img.b2bpic.net/free-photo/attractive-asian-female-traveller-tourism-hand-use-camera-sightseeing-old-house-building-architecture-cartagena-spain-with-happiness-cheerful-travel-journey-concept_609648-839.jpg",
          imageAlt: "Camera icon with castle background",
          rating: 5,
        },
        {
          id: "guided-tour",
          name: "Guided Castle Tour",
          price: "$45",
          variant: "Per Person",
          imageSrc: "http://img.b2bpic.net/free-photo/as-map-says-we-should-go-this-way_329181-8486.jpg",
          imageAlt: "Tour guide leading a group through the castle",
          rating: 5,
        },
        {
          id: "couples-package",
          name: "Romantic Couple's Package",
          price: "$99",
          variant: "Exclusive Experience",
          imageSrc: "http://img.b2bpic.net/free-photo/orange-tuxedo-couple-tradicional-fun_1153-2197.jpg",
          imageAlt: "A couple silhouetted against a castle sunset",
          rating: 5,
        },
        {
          id: "family-bundle",
          name: "Family Day Out Bundle",
          price: "$75",
          variant: "Up to 4 People",
          imageSrc: "http://img.b2bpic.net/free-photo/mother-with-daughters-park_1303-9643.jpg",
          imageAlt: "A family enjoying a day out at the castle",
          rating: 5,
        },
        {
          id: "vip-access",
          name: "VIP All-Access Experience",
          price: "$150",
          variant: "Premium Benefits",
          imageSrc: "http://img.b2bpic.net/free-photo/tilt-shift-medieval-fantasy-landscape_23-2150916578.jpg",
          imageAlt: "Golden key unlocking castle entrance",
          rating: 5,
        },
      ]}
      title="Choose Your Royal Adventure"
      description="Select from our curated experiences designed for every type of visitor, from quick photo tours to immersive day-long explorations."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Anya Sharma",
          date: "October 2023",
          title: "Absolutely Magical!",
          quote: "This castle is a dream come true for photographers! Every corner is stunning, and the mountain backdrop is just incredible. My Instagram feed has never looked better!",
          tag: "Photography Enthusiast",
          avatarSrc: "http://img.b2bpic.net/free-photo/close-up-shot-smiling-attractive-female-tourist-yellow-coat-carries-rucsack_273609-25705.jpg",
          avatarAlt: "Anya Sharma",
          imageSrc: "http://img.b2bpic.net/free-photo/view-castle-with-fog-nature-landscape_23-2150743784.jpg?_wi=2",
          imageAlt: "happy young woman smiling portrait",
        },
        {
          id: "2",
          name: "Omar Hussein",
          date: "September 2023",
          title: "A Must-Visit in Kurdistan",
          quote: "Fantasy Shaqlawa Castle exceeded all my expectations. The blend of history and fantasy is unique, and the staff were incredibly welcoming. Highly recommend the guided tour!",
          tag: "International Tourist",
          avatarSrc: "http://img.b2bpic.net/free-photo/traveler-photographer-studio-portrait-handsome-bearded_613910-12325.jpg",
          avatarAlt: "Omar Hussein",
          imageSrc: "http://img.b2bpic.net/free-photo/king-palace-shiva-kingdom-mahal_1376-61.jpg?_wi=2",
          imageAlt: "happy young woman smiling portrait",
        },
        {
          id: "3",
          name: "The Al-Saadi Family",
          date: "August 2023",
          title: "Perfect Family Outing",
          quote: "We spent a wonderful day here with our children. They loved exploring, and there were so many beautiful spots for family photos. A truly enchanting experience for all ages!",
          tag: "Family Visitor",
          avatarSrc: "http://img.b2bpic.net/free-photo/family-forest_1303-4665.jpg",
          avatarAlt: "Al-Saadi Family",
          imageSrc: "http://img.b2bpic.net/free-photo/young-teenage-girl-recording-reels-herself-outdoors-social-media_23-2149749778.jpg?_wi=2",
          imageAlt: "happy young woman smiling portrait",
        },
        {
          id: "4",
          name: "Lana Zaki",
          date: "July 2023",
          title: "Content Creator's Paradise",
          quote: "As a travel blogger, I'm always looking for unique locations, and this castle is a gem! The atmosphere is captivating, and the opportunities for stunning content are endless. Loved every moment.",
          tag: "Travel Blogger",
          avatarSrc: "http://img.b2bpic.net/free-photo/beautiful-smiling-model-with-afro-curls-hairstyle-dressed-summer-hipster-white-dress_158538-639.jpg",
          avatarAlt: "Lana Zaki",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-squeezing-lady-s-hand_23-2148293882.jpg?_wi=2",
          imageAlt: "happy young woman smiling portrait",
        },
        {
          id: "5",
          name: "Mr. & Mrs. Kadir",
          date: "June 2023",
          title: "Romantic Escape",
          quote: "My husband and I celebrated our anniversary at the castle, and it felt like a real-life fairytale. The views were breathtaking, and it was such a peaceful and romantic setting.",
          tag: "Couple's Retreat",
          avatarSrc: "http://img.b2bpic.net/free-photo/cheerful-man-with-mustache-glasses-light-shirt-smiling-with-woman-with-short-hair-striped-blue-clothes-park_197531-19164.jpg",
          avatarAlt: "Mr. & Mrs. Kadir",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-little-red-riding-hood_23-2149165034.jpg?_wi=2",
          imageAlt: "happy young woman smiling portrait",
        },
      ]}
      title="Memories Made, Stories Shared"
      description="Hear from visitors who have lived their own fairytale moments at Fantasy Shaqlawa Castle and captured breathtaking memories."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "hours",
          title: "What are the operating hours of Fantasy Shaqlawa Castle?",
          content: "Fantasy Shaqlawa Castle is open daily from 9:00 AM to 6:00 PM. Last entry is at 5:00 PM. Please check our website or contact us for holiday hours or special event closures.",
        },
        {
          id: "directions",
          title: "How do I get to the castle?",
          content: "The castle is located in the beautiful mountains of Shaqlawa, Erbil, Kurdistan Region. We recommend using a private car or local taxi service. Detailed directions and GPS coordinates are available on our 'Plan Your Visit' page.",
        },
        {
          id: "accessibility",
          title: "Is the castle wheelchair accessible?",
          content: "While some areas of the historic castle grounds may present challenges due to ancient architecture, we offer accessible routes and facilities for visitors with mobility needs. Please contact us in advance for specific accommodations.",
        },
        {
          id: "dining",
          title: "Are there dining options available on-site?",
          content: "Yes, we have a charming café offering light refreshments, snacks, and local delicacies. Additionally, picnic areas are available for those who wish to bring their own food.",
        },
        {
          id: "events",
          title: "Can I host private events or photoshoots at the castle?",
          content: "Absolutely! Fantasy Shaqlawa Castle provides a magical setting for weddings, corporate events, and professional photoshoots. Please visit our 'Contact Us' section to inquire about bookings and packages.",
        },
      ]}
      title="Your Questions Answered"
      description="Find practical information about planning your visit, amenities, accessibility, and more to ensure a smooth and enjoyable experience."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Travelista Magazine",
        "Kurdish Wonders Blog",
        "Erbil Lifestyle Guide",
        "Wanderlust Diaries",
        "Mountain Escape Monthly",
        "Heritage Explorer",
        "Photography Hub Journal",
      ]}
      title="Proudly Featured In"
      description="Our unique destination has garnered attention from leading travel blogs, magazines, and local media for its enchanting beauty and visitor experience."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={true}
      background={{
        variant: "plain",
      }}
      tag="Connect With Us"
      title="Plan Your Dream Visit"
      description="Have questions or want to arrange a special visit for your group? Reach out to our dedicated team, and we'll help you create an unforgettable experience."
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-castle-architecture_23-2150754924.jpg"
      imageAlt="Exterior of Shaqlawa Castle with a contact form overlay"
      mediaAnimation="opacity"
      mediaPosition="left"
      inputPlaceholder="Your Email"
      buttonText="Send Message"
      termsText="By sending your message, you're confirming that you agree with our Privacy Policy."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-shot-building-tree-silhouettes-sunset_181624-16715.jpg"
      imageAlt="Fantasy Shaqlawa Castle at twilight"
      logoText="Fantasy Shaqlawa Castle"
      columns={[
        {
          title: "Explore",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Features",
              href: "#features",
            },
          ],
        },
        {
          title: "Visit",
          items: [
            {
              label: "Experiences",
              href: "#experiences",
            },
            {
              label: "Testimonials",
              href: "#testimonials",
            },
            {
              label: "FAQ",
              href: "#faq",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Instagram",
              href: "https://instagram.com",
            },
            {
              label: "Facebook",
              href: "https://facebook.com",
            },
          ],
        },
      ]}
      copyrightText="© 2024 Fantasy Shaqlawa Castle. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
