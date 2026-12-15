import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Clock, Users, Camera, Video, Sparkles } from "lucide-react";

const packages = [
  {
    name: "Basic Photography",
    type: "Photography",
    price: 25000,
    promotionalPrice: null,
    description: "Perfect for small events and intimate gatherings.",
    featured: false,
    isActive: true,
    coverageHours: 4,
    editedPhotos: 50,
    editedVideos: 0,
    albumIncluded: false,
    cinematicVideo: false,
    additionalPhotographers: 1,
    additionalVideographers: 0,
    droneCoverage: false,
    extraHours: 0,
    features: [
      { name: "Coverage Hours", value: "4 hours", included: true },
      { name: "Edited Photos", value: "50 photos", included: true },
      { name: "Online Gallery", value: "Yes", included: true },
      { name: "Album", value: "No", included: false },
      { name: "Cinematic Video", value: "No", included: false },
      { name: "Drone Coverage", value: "No", included: false },
    ],
  },
  {
    name: "Standard Photography",
    type: "Photography",
    price: 45000,
    promotionalPrice: 39999,
    description: "Our most popular package for weddings and events.",
    featured: true,
    isActive: true,
    coverageHours: 8,
    editedPhotos: 150,
    editedVideos: 0,
    albumIncluded: true,
    cinematicVideo: false,
    additionalPhotographers: 2,
    additionalVideographers: 0,
    droneCoverage: false,
    extraHours: 2,
    features: [
      { name: "Coverage Hours", value: "8 hours", included: true },
      { name: "Edited Photos", value: "150 photos", included: true },
      { name: "Online Gallery", value: "Yes", included: true },
      { name: "Album", value: "Basic Album", included: true },
      { name: "Cinematic Video", value: "No", included: false },
      { name: "Drone Coverage", value: "No", included: false },
    ],
  },
  {
    name: "Premium Wedding",
    type: "Combined",
    price: 75000,
    promotionalPrice: null,
    description: "Complete wedding experience with photography and videography.",
    featured: false,
    isActive: true,
    coverageHours: 12,
    editedPhotos: 300,
    editedVideos: 1,
    albumIncluded: true,
    cinematicVideo: true,
    additionalPhotographers: 3,
    additionalVideographers: 1,
    droneCoverage: true,
    extraHours: 4,
    features: [
      { name: "Coverage Hours", value: "12 hours", included: true },
      { name: "Edited Photos", value: "300 photos", included: true },
      { name: "Online Gallery", value: "Yes", included: true },
      { name: "Album", value: "Premium Album", included: true },
      { name: "Cinematic Video", value: "Yes (5-8 min)", included: true },
      { name: "Drone Coverage", value: "Yes", included: true },
    ],
  },
  {
    name: "Ultimate Wedding",
    type: "Combined",
    price: 120000,
    promotionalPrice: 99999,
    description: "The complete package with everything included.",
    featured: false,
    isActive: true,
    coverageHours: 16,
    editedPhotos: 500,
    editedVideos: 2,
    albumIncluded: true,
    cinematicVideo: true,
    additionalPhotographers: 4,
    additionalVideographers: 2,
    droneCoverage: true,
    extraHours: 6,
    features: [
      { name: "Coverage Hours", value: "16 hours", included: true },
      { name: "Edited Photos", value: "500 photos", included: true },
      { name: "Online Gallery", value: "Yes", included: true },
      { name: "Album", value: "Luxury Album", included: true },
      { name: "Cinematic Video", value: "Yes (10-15 min)", included: true },
      { name: "Drone Coverage", value: "Yes (Full day)", included: true },
    ],
  },
];

export default function PackagesPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-text-primary mb-4">Packages & Pricing</h1>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Choose from our carefully designed packages or contact us for a custom quotation tailored to your needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <Card
                key={pkg.name}
                className={`relative group transition-all duration-300 ${
                  pkg.featured ? "border-brand-primary ring-2 ring-brand-primary" : ""
                }`}
              >
                {pkg.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="brand">Most Popular</Badge>
                  </div>
                )}
                <CardHeader>
                  <CardTitle className="text-xl">{pkg.name}</CardTitle>
                  <p className="text-text-muted text-sm">{pkg.description}</p>
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-2xl font-bold text-text-primary">₹{pkg.price.toLocaleString("en-IN")}</span>
                    {pkg.promotionalPrice && (
                      <span className="text-lg font-medium text-brand-primary line-through">
                        ₹{pkg.promotionalPrice.toLocaleString("en-IN")}
                      </span>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-3 mb-6">
                    {pkg.features.map((feature, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <span className="text-text-muted">{feature.name}</span>
                        <span className="text-text-primary font-medium">
                          {feature.value} {feature.included ? "" : "(extra)"}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant={pkg.featured ? "brand" : "outline"} className="w-full" asChild>
                    <Link href="/booking">
                      Book This Package <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-text-secondary mb-4">
              Don't see what you're looking for? We offer custom packages tailored to your specific requirements.
            </p>
            <Button variant="outline" asChild>
              <Link href="/contact">Request Custom Quotation</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}