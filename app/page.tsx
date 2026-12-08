// import { AlieStorefront } from "@/components/AlieStorefront";

// export default function HomePage() {
//   return <AlieStorefront />;
// }
import { AlieStorefront } from "../components/AlieStorefront";
import { BrandIntro } from "../components/BrandIntro";

export default function Page() {
  return (
    <>
      <BrandIntro />
      <AlieStorefront />
    </>
  );
}
