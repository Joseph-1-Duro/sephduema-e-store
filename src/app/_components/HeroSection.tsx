import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="hero">
        {/* styled name */}
        <h2 className="outside">Sephduema</h2>
        <div className="content-wrapper">
            <div className="hero__content">
                <h4>Elevate your style</h4>
                <h1 className="brand-name rogre-font">Sephduema</h1>
                <p className="tag-line">
                    Explore exquisite jewelry and precision timepieces that speak to your success.
                </p>
                <div className="ctas">
                    <Link href={'/shop'}>Shop Now <ArrowUpRight aria-hidden /></Link>
                </div>
            </div>
        </div>
    </section>
  )
}