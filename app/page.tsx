import { homeMetadata as metadata } from "./lib/constants";
import HomeHero from "./home/HomeHero";
import HomeHighlights from "./home/HomeHighlights";

export { metadata };

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeHighlights />
    </>
  );
}
