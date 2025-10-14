"use client";
import { ThemeProvider } from '@/providers/ThemeProvider';
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import TextAbout from '@/components/sections/about/TextAbout';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';

const assetMap: { id: string; url: string; alt?: string }[] = [
  { "id": "heroImage", "url": "https://images.pexels.com/photos/32710321/pexels-photo-32710321.png?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "Close-up of a croissant on a patterned plate, accompanied by coffee and pastry." },
  { "id": "aboutImage", "url": "https://images.pexels.com/photos/11646621/pexels-photo-11646621.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "Freshly baked artisan bread on a wooden board, featuring slices in a basket for healthy breakfast." },
  { "id": "productImage1", "url": "https://images.pexels.com/photos/587739/pexels-photo-587739.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "A beautifully arranged dessert table at an outdoor summer party near a pool." },
  { "id": "productImage2", "url": "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "Freshly sliced whole grain bread with oats and flour provides a rustic and nutritious appeal." },
  { "id": "productImage3", "url": "https://images.pexels.com/photos/34278820/pexels-photo-34278820.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "assorted pastries - Photo by Justin Agyarko" },
  { "id": "contactImage", "url": "https://images.pexels.com/photos/5964562/pexels-photo-5964562.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "alt": "A baker in gloves skillfully slices a chocolate cake with a spatula on a metal table." }
];

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal brandName="Sweet Bakery" buttonText="Join Now" />
      </div>
      <div id="hero" data-section="hero" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <HeroBillboard
            title="Welcome to Sweet Bakery"
            description="Home of the finest baked goods crafted with love."
            imageSrc={assetMap.find(a => a.id === "heroImage")?.url}
            buttons={[
              { text: "Explore", href: "products" },
              { text: "Contact Us", href: "contact" }
            ]}
            className="bg-pink-100"
            titleClassName="text-gray-900"
            descriptionClassName="text-gray-800"
          />
        </div>
      </div>
      <div id="about" data-section="about" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <TextAbout
            title="Passionate about Baking Excellence"
            buttons={[
              { text: "Learn More", href: "about" }
            ]}
            className="bg-blue-100"
            titleClassName="text-gray-900"
          />
        </div>
      </div>
      <div id="product" data-section="product" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <ProductCardTwo
            products={[
              { id: "1", brand: "Sweet Bakery", name: "Cupcakes", price: "$4", rating: 5, reviewCount: "120", imageSrc: assetMap.find(a => a.id === "productImage1")?.url },
              { id: "2", brand: "Sweet Bakery", name: "Artisan Bread", price: "$6", rating: 5, reviewCount: "90", imageSrc: assetMap.find(a => a.id === "productImage2")?.url },
              { id: "3", brand: "Sweet Bakery", name: "Pastries", price: "$5", rating: 5, reviewCount: "150", imageSrc: assetMap.find(a => a.id === "productImage3")?.url }
            ]}
            title="Our Delicious Products"
            className="bg-yellow-100"
          />
        </div>
      </div>
      <div id="contact" data-section="contact" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <ContactSplit
            tag="Newsletter"
            title="Stay in Touch with Sweet Bakery"
            description="Join our newsletter and stay updated with our new delights and offers."
            imageSrc={assetMap.find(a => a.id === "contactImage")?.url}
            inputPlaceholder="Your email address"
            buttonText="Subscribe"
            className="bg-green-100"
          />
        </div>
      </div>
      <div id="footer" data-section="footer" className="scroll-mt-24">
        <div className="mx-auto px-4 md:px-6">
          <FooterLogoEmphasis
            columns={[
              { items: [{ label: "Home", href: "home" }, { label: "About Us", href: "about" }] },
              { items: [{ label: "Our Menu", href: "menu" }, { label: "Contact", href: "contact" }] }
            ]}
            logoText="Sweet Bakery"
            className="bg-brown-100"
          />
        </div>
      </div>
    </ThemeProvider>
  );
}