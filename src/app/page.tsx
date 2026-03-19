"use client";

import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import AboutMetric from '@/components/sections/about/AboutMetric';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import { ThemeProvider } from '@/providers/themeProvider/ThemeProvider';
import { Award, Users, TrendingUp, Zap, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="directional-hover"
      defaultTextAnimation="background-highlight"
      borderRadius="rounded"
      contentWidth="mediumSmall"
      sizing="mediumSizeLargeTitles"
      background="fluid"
      cardStyle="gradient-radial"
      primaryButtonStyle="primary-glow"
      secondaryButtonStyle="solid"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="LeemaRose Mortgage"
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Services", id: "features" },
            { name: "Why Us", id: "metrics" },
            { name: "Contact", id: "contact" }
          ]}
          button={{
            text: "Get Started",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardRotatedCarousel
          title="Find Your Perfect Home with LeemaRose Mortgage"
          description="Expert mortgage solutions tailored to your dreams. We simplify the lending process with transparency, speed, and personalized service for every homebuyer."
          background={{ variant: "plain" }}
          tag="Trusted Partner"
          tagAnimation="slide-up"
          buttons={[
            { text: "Explore Options", href: "#features" },
            { text: "Learn More", href: "#about" }
          ]}
          buttonAnimation="slide-up"
          carouselItems={[
            {
              id: "carousel-1",              imageSrc: "http://img.b2bpic.net/free-photo/business-woman-resting-couch_23-2148095784.jpg",              imageAlt: "Modern home exterior with natural lighting"
            },
            {
              id: "carousel-2",              imageSrc: "http://img.b2bpic.net/free-photo/decorated-interior-christmas-beautiful-christmas-tree-near-modern-expensive-couch-big-clock-with-roman-numbers_132075-6150.jpg",              imageAlt: "Luxury living room with elegant furnishings"
            },
            {
              id: "carousel-3",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-senior-woman-dancing-music_23-2148440132.jpg",              imageAlt: "Bright kitchen with premium appliances"
            },
            {
              id: "carousel-4",              imageSrc: "http://img.b2bpic.net/free-photo/modern-styled-entryway_23-2150695835.jpg",              imageAlt: "Spacious bedroom with natural light"
            },
            {
              id: "carousel-5",              imageSrc: "http://img.b2bpic.net/free-photo/minimalist-business-desk-arrangement_23-2149073025.jpg",              imageAlt: "Home office with modern design"
            },
            {
              id: "carousel-6",              imageSrc: "http://img.b2bpic.net/free-photo/fountain-park-pedralbes-royal-palace_1398-4394.jpg",              imageAlt: "Backyard garden with professional landscaping"
            }
          ]}
          autoPlay={true}
          autoPlayInterval={5000}
          ariaLabel="Hero section showcasing beautiful homes"
        />
      </div>

      <div id="about" data-section="about">
        <AboutMetric
          title="Why Choose LeemaRose Mortgage"
          metrics={[
            { icon: Award, label: "Years Experience", value: "25+" },
            { icon: Users, label: "Happy Clients", value: "10K+" },
            { icon: TrendingUp, label: "Success Rate", value: "98%" },
            { icon: Zap, label: "Fast Approval", value: "48hrs" }
          ]}
          metricsAnimation="slide-up"
          useInvertedBackground={false}
          ariaLabel="About section with key metrics"
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwentySix
          title="Comprehensive Mortgage Solutions"
          description="From first-time buyers to refinancing experts, we offer tailored mortgage products designed to fit your unique financial situation and long-term goals."
          tag="Our Services"
          tagAnimation="slide-up"
          buttons={[
            { text: "Explore All Options", href: "#" }
          ]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          features={[
            {
              title: "Competitive Rates",              description: "Access industry-leading mortgage rates updated daily. We negotiate with top lenders to ensure you get the best possible terms for your financial future.",              imageSrc: "http://img.b2bpic.net/free-vector/flat-waterfall-chart-collection_23-2148591923.jpg",              imageAlt: "Competitive mortgage rates visualization",              buttonIcon: ArrowRight,
              buttonHref: "#"
            },
            {
              title: "Fast Processing",              description: "Get approved in as little as 48 hours with our streamlined digital process. No unnecessary paperwork, just efficient service from start to closing.",              imageSrc: "http://img.b2bpic.net/free-vector/linear-flat-real-estate-infographic-template_23-2149012295.jpg",              imageAlt: "Fast mortgage processing system",              buttonIcon: ArrowRight,
              buttonHref: "#"
            },
            {
              title: "Expert Guidance",              description: "Our certified mortgage specialists provide personalized advice throughout your journey. We explain every step and ensure you understand your options completely.",              imageSrc: "http://img.b2bpic.net/free-photo/people-using-digital-tablet-work_1098-21650.jpg",              imageAlt: "Mortgage specialist consultation",              buttonIcon: ArrowRight,
              buttonHref: "#"
            }
          ]}
          ariaLabel="Feature section highlighting mortgage services"
        />
      </div>

      <div id="metrics" data-section="metrics">
        <MetricCardEleven
          title="Industry-Leading Performance"
          description="Our commitment to excellence is reflected in the numbers. LeemaRose Mortgage consistently outperforms industry standards in customer satisfaction and loan approval rates."
          tag="Our Track Record"
          tagAnimation="slide-up"
          buttons={[
            { text: "View Case Studies", href: "#" }
          ]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          metrics={[
            {
              id: "metric-1",              value: "$5.2B",              title: "Mortgages Funded",              description: "Total mortgage volume processed and successfully funded for our valued clients nationwide.",              imageSrc: "http://img.b2bpic.net/free-vector/realistic-real-estate-infographics-template_23-2149031044.jpg",              imageAlt: "Mortgages funded visualization"
            },
            {
              id: "metric-2",              value: "99.2%",              title: "Customer Satisfaction",              description: "Client satisfaction rating based on comprehensive post-closing surveys and testimonials.",              imageSrc: "http://img.b2bpic.net/free-photo/smiling-businessman-listening-senior-man_1262-1970.jpg",              imageAlt: "Customer satisfaction metrics"
            },
            {
              id: "metric-3",              value: "2.3hrs",              title: "Avg Response Time",              description: "Average time to respond to client inquiries with accurate and helpful mortgage information.",              imageSrc: "http://img.b2bpic.net/free-vector/city-pharmacy-interior-isometric-composition-poster_1284-17305.jpg",              imageAlt: "Response time analytics"
            },
            {
              id: "metric-4",              value: "50+",              title: "Loan Products",              description: "Wide variety of mortgage options including conventional, FHA, VA, and USDA loans.",              imageSrc: "http://img.b2bpic.net/free-photo/real-estate-agent-young-couple-going-through-their-housing-plan-meeting_637285-3828.jpg",              imageAlt: "Loan products variety"
            }
          ]}
          ariaLabel="Metrics section showing performance indicators"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardTwo
          title="What Our Clients Say"
          description="Real stories from real homeowners. Discover how LeemaRose Mortgage helped families achieve their homeownership dreams with exceptional service and support."
          tag="Client Testimonials"
          tagAnimation="slide-up"
          buttons={[
            { text: "Read More Stories", href: "#" }
          ]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          animationType="slide-up"
          carouselMode="buttons"
          testimonials={[
            {
              id: "testimonial-1",              name: "Sarah Johnson",              role: "Homeowner",              testimonial: "LeemaRose Mortgage made our first home purchase seamless. The team was responsive, knowledgeable, and truly cared about finding us the best rate. Highly recommended!",              imageSrc: "http://img.b2bpic.net/free-photo/afro-american-woman-smiling-close-up_23-2148336947.jpg",              imageAlt: "Sarah Johnson"
            },
            {
              id: "testimonial-2",              name: "Michael Chen",              role: "Investment Property Owner",              testimonial: "I've worked with many lenders, but LeemaRose's expertise and competitive rates are unmatched. They handled our portfolio refinancing with professionalism and speed.",              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-young-man-looking-camera_23-2148289224.jpg",              imageAlt: "Michael Chen"
            },
            {
              id: "testimonial-3",              name: "Emily Rodriguez",              role: "First-Time Buyer",              testimonial: "The entire process was stress-free thanks to LeemaRose. Their specialists explained everything clearly and closed our loan in record time. Five stars!",              imageSrc: "http://img.b2bpic.net/free-photo/serious-senior-business-woman-office-desk_1262-3824.jpg",              imageAlt: "Emily Rodriguez"
            },
            {
              id: "testimonial-4",              name: "David Kim",              role: "Real Estate Agent",              testimonial: "I refer all my clients to LeemaRose Mortgage. Their reliability, transparency, and ability to close on time set them apart. They're partners I trust completely.",              imageSrc: "http://img.b2bpic.net/free-photo/young-businessman-happy-expression_1194-1649.jpg",              imageAlt: "David Kim"
            },
            {
              id: "testimonial-5",              name: "Jessica Martinez",              role: "Home Renovator",              testimonial: "The renovation loan options at LeemaRose are fantastic. They worked with us to finance both the purchase and renovation seamlessly. Truly innovative approach.",              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-businesswoman-looking-camera-office_1301-7794.jpg",              imageAlt: "Jessica Martinez"
            },
            {
              id: "testimonial-6",              name: "Robert Thompson",              role: "Refinance Client",              testimonial: "Refinancing was easier than expected. LeemaRose's team saved us thousands in interest while keeping closing costs minimal. Excellent service from start to finish.",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-cheerful-hairless-elder-man-dressed-dark-blue-suit-against-dark-background_613910-17566.jpg",              imageAlt: "Robert Thompson"
            }
          ]}
          ariaLabel="Testimonials section with client success stories"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqDouble
          title="Frequently Asked Questions"
          description="Have questions about mortgages? We've compiled answers to common inquiries to help you understand the process and find what works best for you."
          tag="FAQs"
          tagAnimation="slide-up"
          buttons={[
            { text: "Contact Support", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          faqsAnimation="slide-up"
          faqs={[
            {
              id: "faq-1",              title: "What credit score do I need to qualify?",              content: "While credit score requirements vary by loan type, we work with clients across the spectrum. Conventional loans typically require 620+, but we also offer FHA loans with lower requirements. Our specialists can review your specific situation."
            },
            {
              id: "faq-2",              title: "How long does the mortgage approval process take?",              content: "Our streamlined process typically takes 48-72 hours from application to pre-approval. Final closing can occur within 21-45 days depending on the complexity of your loan and property appraisal."
            },
            {
              id: "faq-3",              title: "What documents do I need to apply?",              content: "We typically require recent pay stubs, tax returns, bank statements, and employment verification. Our team will provide a complete checklist after your initial consultation to make preparation easy."
            },
            {
              id: "faq-4",              title: "Can I refinance my current mortgage?",              content: "Absolutely! We specialize in refinancing options that can lower your monthly payment, reduce your loan term, or switch from adjustable to fixed rates. Let's explore options that fit your goals."
            },
            {
              id: "faq-5",              title: "What are the different types of mortgages available?",              content: "We offer conventional loans, FHA loans for first-time buyers, VA loans for veterans, USDA loans for rural properties, and jumbo mortgages for high-value homes. Each has unique advantages we can discuss."
            },
            {
              id: "faq-6",              title: "What fees are involved in getting a mortgage?",              content: "Common fees include origination fees, processing fees, underwriting fees, and appraisal fees. We provide transparent fee disclosures upfront so there are no surprises. We'll also explain which fees are negotiable."
            }
          ]}
          ariaLabel="FAQ section addressing common mortgage questions"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Get in Touch"
          tagAnimation="slide-up"
          title="Ready to Start Your Mortgage Journey?"
          description="Connect with our expert mortgage specialists today. We're available to answer your questions, review your options, and help you find the perfect financing solution."
          buttons={[
            { text: "Schedule Consultation", href: "tel:+1-800-LEEMROSE" },
            { text: "Apply Now", href: "#" }
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "gradient-bars" }}
          useInvertedBackground={true}
          ariaLabel="Contact call-to-action section"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoReveal
          logoText="LeemaRose Mortgage"
          leftLink={{
            text: "Privacy Policy",            href: "#"
          }}
          rightLink={{
            text: "Terms & Conditions",            href: "#"
          }}
          ariaLabel="Site footer"
        />
      </div>
    </ThemeProvider>
  );
}