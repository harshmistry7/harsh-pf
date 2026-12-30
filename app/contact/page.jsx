import Form from "@/components/Form";
import { MailIcon, HomeIcon, PhoneCall } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { PERSON_ID, SITE_URL } from "@/lib/site";

const title = "Hire a Freelance ERP & Web Developer | Contact Harsh Mistry";
const description =
  "Need a custom ERP, CA practice software, web app or AI automation? Contact Harsh Mistry, a freelance developer in Surat, by email, phone or WhatsApp.";

export const metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, url: "/contact", siteName: "Harsh Mistry", images: ["/og-image.jpg"], type: "website" },
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Harsh Mistry",
  url: `${SITE_URL}/contact`,
  mainEntity: {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Harsh Mistry",
    email: "harshmistryarm@gmail.com",
    telephone: "+917016400310",
  },
};

const Contact = () => {
  return (
    <section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <div className="container mx-auto">
        {/* text & illustration */}
        <div className='grid xl:grid-cols-2 pt-12 xl:h-[480px] mb-6 xl:mb-24'>
          {/* text */}
          <div className="flex flex-col justify-center">
            <div className='flex items-center gap-x-4 text-primary text-lg mb-4'>
              <span className='w-[30px] h-[2px] bg-primary'></span>
              <div>Say Hello 👋</div>
            </div>
            <h1 className='h1 max-w-md mb-8'>Let&apos;s Work Together</h1>
            <p className='subtitle max-w-[400px]'>Have a project in mind? I&apos;m always excited to collaborate with passionate individuals and businesses.  Let&apos;s chat about how I can help you bring your vision to life.</p>
          </div>
          {/* illustration */} 
          <div className='hidden xl:flex w-full bg-contact_illustration_light
          dark:bg-contact_illustration_dark bg-contain bg-top bg-no-repeat'></div>
        </div>
        {/* info text & form */}
        <div className='grid xl:grid-cols-2 mb-24 xl:mb-32'>
          {/* info text */}
          <div className='flex flex-col gap-y-4 xl:gap-y-14 mb-12 xl:mb-24 text-base
          xl:text-lg'>
            {/* mail */}
            <div className='flex items-center gap-x-8'>
              <MailIcon size={18} className='text-primary' />
              <a href="mailto:harshmistryarm@gmail.com" className="hover:text-primary transition-colors">harshmistryarm@gmail.com</a>
            </div>
             {/* address */}
            <div className='flex items-center gap-x-8'>
              <HomeIcon size={18} className='text-primary' />
              <div>Surat, India</div>
            </div >
             {/* phone */}
            <div className='flex items-center gap-x-8'>
              <PhoneCall size={18} className='text-primary' />
              <a href="tel:+917016400310" className="hover:text-primary transition-colors">+91 7016400310</a>
            </div>
            {/* whatsapp */}
            <Button asChild className='gap-x-2 self-start'>
              <a href="https://wa.me/917016400310?text=Hi%20Harsh%2C%20I%20found%20your%20portfolio%20and%20would%20like%20to%20talk." target="_blank" rel="noopener noreferrer">
                <FaWhatsapp size={20} aria-hidden="true" /> Chat on WhatsApp
              </a>
            </Button>
          </div>
          <Form />
        </div>
      </div>
    </section>
  );
};

export default Contact;
