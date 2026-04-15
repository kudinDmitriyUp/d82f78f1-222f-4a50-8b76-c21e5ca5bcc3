"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumSizeLargeTitles"
        background="noiseDiagonalGradient"
        cardStyle="inset"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Collection",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Mistika"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "sparkles-gradient",
      }}
      title="Artistry in Bloom"
      description="Mistika Flowers Studio creates bespoke arrangements that capture the ephemeral beauty of nature with timeless elegance."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-with-colorful-leaves-flowers_23-2149289815.jpg",
          imageAlt: "elegant bouquet fresh flowers",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/aesthetic-spring-wallpaper-with-carnation-high-angle_23-2149446748.jpg",
          imageAlt: "luxurious botanical composition",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-floral-design-studio_23-2151910704.jpg",
          imageAlt: "elegant bouquet fresh flowers",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-chrysanthemum-stones-arrangement_23-2149307871.jpg",
          imageAlt: "luxurious botanical composition",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-floral-design-studio_23-2151910700.jpg",
          imageAlt: "elegant bouquet fresh flowers",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-flower-decor-transparent-stand_23-2149270639.jpg",
          imageAlt: "luxurious botanical composition",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/digital-art-organic-floral-shapes-pattern_23-2151072774.jpg",
          imageAlt: "elegant bouquet fresh flowers",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-floral-design-studio_23-2151910708.jpg",
          imageAlt: "luxurious botanical composition",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/bouquets-wonderful-bright-flowers-vases-with-water_23-2148069334.jpg",
          imageAlt: "elegant bouquet fresh flowers",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-plant-illustration_23-2151931376.jpg",
          imageAlt: "luxurious botanical composition",
        },
      ]}
      buttons={[
        {
          text: "Explore Collection",
          href: "#products",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/abstract-floral-design-studio_23-2151910666.jpg",
          alt: "Abstract floral design in studio",
        },
        {
          src: "http://img.b2bpic.net/free-photo/abstract-floral-design-studio_23-2151910682.jpg",
          alt: "Abstract floral design in studio",
        },
        {
          src: "http://img.b2bpic.net/free-photo/abstract-floral-design-studio_23-2151910701.jpg",
          alt: "Abstract floral design in studio",
        },
        {
          src: "http://img.b2bpic.net/free-photo/abstract-floral-design-studio_23-2151910703.jpg",
          alt: "Abstract floral design in studio",
        },
        {
          src: "http://img.b2bpic.net/free-photo/yellow-flowers-near-bottle_23-2147766574.jpg",
          alt: "Yellow flowers near bottle",
        },
      ]}
      avatarText="Join 5,000+ satisfied flower lovers"
      marqueeItems={[
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/hand-drawn-muted-colors-logo-design_23-2150037964.jpg",
          alt: "flower studio logo vector",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-vector/wedding-florist-logo-templates-collection_23-2148248342.jpg",
          alt: "flower delivery brand logo",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/high-angle-flower-press-technique-still-life_23-2150276348.jpg",
          alt: "florist design logo symbol",
        },
        {
          type: "image",
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=961stu",
          alt: "floral logo brand design",
        },
        {
          type: "image",
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/default/no-image.jpg?id=ti3xsa",
          alt: "luxury floral brand logo",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Our Botanical Philosophy"
      description={[
        "At Mistika, we believe flowers tell stories of moments, emotions, and memories. Our studio combines traditional floral craftsmanship with contemporary design sensibilities to create arrangements that transform spaces and touch souls.",
        "Every bloom is hand-selected from sustainable local farms, ensuring each piece is as fresh as it is exquisite.",
      ]}
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Midnight Grace",
          price: "$120",
          variant: "Luxury Bouquet",
          imageSrc: "http://img.b2bpic.net/free-photo/stunning-wedding-bouquet-made-red-flowers-greenery-lies-o_8353-722.jpg",
        },
        {
          id: "p2",
          name: "Golden Meadow",
          price: "$95",
          variant: "Seasonal",
          imageSrc: "http://img.b2bpic.net/free-photo/bouquet-fabric_23-2147694327.jpg",
        },
        {
          id: "p3",
          name: "Lavender Dream",
          price: "$110",
          variant: "Classic",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-composition-with-flowers-vase_23-2147601272.jpg",
        },
        {
          id: "p4",
          name: "Velvet Roses",
          price: "$150",
          variant: "Exclusive",
          imageSrc: "http://img.b2bpic.net/free-photo/minimal-floral-arrangement-red-surface_58702-17262.jpg",
        },
        {
          id: "p5",
          name: "Spring Awakening",
          price: "$85",
          variant: "Fresh",
          imageSrc: "http://img.b2bpic.net/free-photo/ice-cream-cone-with-flowers-pink-wall-side-view-copy-space-spring-flowers-concept_333098-140.jpg",
        },
        {
          id: "p6",
          name: "Mistika Original",
          price: "$135",
          variant: "Signature",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-drawn-flower-frame-with-acrylic-paint_171337-10973.jpg",
        },
      ]}
      title="Our Signature Arrangements"
      description="Discover a selection of handcrafted floral designs for every occasion, from intimate gatherings to grand celebrations."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "1.2k+",
          title: "Bouquets Designed",
          description: "Unique floral arrangements crafted with love.",
          imageSrc: "http://img.b2bpic.net/free-vector/cute-background-with-floral-watercolor_1035-6589.jpg",
        },
        {
          id: "m2",
          value: "850+",
          title: "Happy Clients",
          description: "Delivering joy to homes and events across the city.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-flowers-seen-humidity-glass_23-2149453616.jpg",
        },
        {
          id: "m3",
          value: "15+",
          title: "Award Winning",
          description: "Recognized for excellence in floral artistry.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-bordeaux-coat-holding-bouquet-mixed-flowers_114579-2485.jpg",
        },
      ]}
      title="Craftsmanship in Numbers"
      description="Our passion for floral design shows in every detail, reflected through our dedication to quality and client satisfaction."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Elena Rossi",
          role: "Wedding Planner",
          company: "Dream Events",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiley-woman-holding-flowers_23-2149050747.jpg",
        },
        {
          id: "t2",
          name: "Julian Thorne",
          role: "Architect",
          company: "Thorne Studio",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/experienced-florist-smelling-white-roses_23-2148435663.jpg",
        },
        {
          id: "t3",
          name: "Sarah Jenkins",
          role: "Manager",
          company: "Growth Group",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-woman-hat-red-wall_343596-5432.jpg",
        },
        {
          id: "t4",
          name: "Mark Miller",
          role: "Director",
          company: "Innovate Lab",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/florist-makes-beautiful-bouquet-studio_1157-28407.jpg",
        },
        {
          id: "t5",
          name: "Clara Wu",
          role: "Curator",
          company: "Art Space",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-woman-enjoying-spring_1098-726.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "5.0",
          label: "Average Rating",
        },
        {
          value: "98%",
          label: "Client Retention",
        },
        {
          value: "500+",
          label: "Yearly Events",
        },
      ]}
      title="Client Stories"
      description="Read what our wonderful clients have to say about the Mistika floral experience."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do you deliver?",
          content: "Yes, we offer local delivery across the city for all bouquet orders.",
        },
        {
          id: "f2",
          title: "Can I request custom arrangements?",
          content: "Absolutely. We specialize in bespoke floral designs tailored to your specific vision.",
        },
        {
          id: "f3",
          title: "How long do flowers last?",
          content: "With proper care, our arrangements typically last 5-10 days.",
        },
      ]}
      title="Frequently Asked"
      description="Answers to common questions about our floral studio and delivery services."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="social" data-section="social">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Bloom Media",
        "Art & Style",
        "City Living",
        "Modern Florist",
        "Botanical Daily",
        "Floral World",
        "Studio Decor",
      ]}
      title="As Featured In"
      description="We are honored to have been recognized by leading lifestyle and floral publications."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      text="Ready to bloom with us? Reach out for inquiries, event bookings, or custom orders."
      buttons={[
        {
          text: "Contact Us",
          href: "mailto:hello@mistika.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="MISTIKA"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Mistika Studio © 2024",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
