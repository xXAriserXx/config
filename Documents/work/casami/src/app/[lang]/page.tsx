import { getDictionary } from "../../get-dictionary";
import { Locale } from "../../i18n-config";
import Hero from "../../components/Hero";
import About from "../../components/About";
import Rooms from "../../components/Rooms";
import Amenities from "../../components/Amenities";
import Gallery from "../../components/Gallery";
import Location from "../../components/Location";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang as Locale);

  return (
    <main>
      <Hero dict={dict.hero} />
      <About dict={dict.about} />
      <Rooms dict={dict.rooms} />
      <Gallery dict={dict.gallery} />
      <Amenities dict={dict.amenities} />
      <Location dict={dict.location} />
    </main>
  );
}
