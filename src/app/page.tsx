import AllProjects from "@/components/custom/all-projects";
import Footer from "@/components/custom/footer";
import Hero from "@/components/custom/hero";
import HeroTwo from "@/components/custom/hero2";
import ImageScene from "@/components/custom/image-scene";
import ImageTwo from "@/components/custom/image-two";
import { Separator } from "@/components/ui/separator";

const Page = () => {
  return (
    <div>
      <Hero />
      <HeroTwo />
      <ImageScene />
      <Separator className="mt-2 bg-black px-5" />
      <AllProjects />
      <img src={"/team.jpg"} className="w-full h-screen object-cover mb-5" />
      <HeroTwo /> {/* Repeats...*/}
      <ImageTwo />
      <Footer />
    </div>
  );
};

export default Page;
