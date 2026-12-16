import { createPageMetadata } from '@/lib/metadata';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ContactPageClient } from '@/components/forms/ContactPageClient';

export const metadata = createPageMetadata({
  title: 'Contact Us — Start a Project with loyallmenu',
  description:
    'Get in touch with loyallmenu to enquire about Digital Menu, Digital Loyalty Card, Menu + Loyalty Combo, or a Full Business Website for your restaurant.',
  path: '/contact',
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ package?: string }>;
}) {
  const resolved = await searchParams;
  const initialPackage = typeof resolved.package === 'string' ? resolved.package : 'menu-loyalty-combo';

  return (
    <section className="bg-ivory pb-20 pt-14 lg:pb-28 lg:pt-20">
      <Container>
        <SectionHeading
          as="h1"
          eyebrow="Contact & Enquiries"
          title="Let's Build Something Better for Your Business."
          description="Select an enquiry option or submit your details below. We will confirm what is needed to get your digital menu, loyalty card, or website ready."
        />

        <div className="mt-10 lg:mt-12">
          <ContactPageClient initialPackage={initialPackage} />
        </div>
      </Container>
    </section>
  );
}
