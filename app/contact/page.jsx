import CTA from "../../components/home/CTA";
import Location from "../../components/home/Location";
import PageHero from "../../components/ui/PageHero";

const title = "Contact A&G Branding | Branding Company in Abuja, Nigeria";
const description = "Visit A&G Consolidated Graphics at Suite 10, Noble Plaza, Area 10, Garki, Abuja, call 0703 748 4248, or request a quote on WhatsApp.";

export const metadata = {
  title,
  description,
  openGraph: { title, description, images: ["/logo/mark.png"], type: "website" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero kicker="Contact" title="Come and" accent="talk to us." intro="Visit our office in Garki, call, or send your project details on WhatsApp." />
      <Location />
      <CTA index={null} />
    </>
  );
}
