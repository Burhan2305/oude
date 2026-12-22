import { BtnLink } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="wrap py-32 text-center">
      <p className="caps text-bronze">404</p>
      <h1 className="display mt-4 text-[clamp(3rem,1.5rem+5vw,6rem)]">This scent has <em>faded.</em></h1>
      <p className="mt-4 text-umber">The page you were looking for does not exist.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-4"><BtnLink href="/">Return home</BtnLink><BtnLink href="/shop" variant="line">Shop all</BtnLink></div>
    </section>
  );
}
