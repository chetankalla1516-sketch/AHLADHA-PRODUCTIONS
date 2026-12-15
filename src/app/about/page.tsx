import Link from "next/link";
import Image from "next/image";
import { Camera, Play, Clock, MapPin, Users, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  { value: "10+", label: "Years of Experience" },
  { value: "500+", label: "Events Captured" },
  { value: "200+", label: "Happy Clients" },
  { value: "50+", label: "Awards & Recognition" },
];

const team = [
  {
    name: "Ahladha Reddy",
    role: "Lead Photographer",
    bio: "Specializing in wedding and candid photography with 10+ years of experience.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80",
  },
  {
    name: "Sneha Rao",
    role: "Lead Videographer",
    bio: "Creating cinematic wedding films that tell your unique love story.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80",
  },
  {
    name: "Karthik Mehta",
    role: "Editor & Colorist",
    bio: "Expert in photo editing and color grading for a premium finish.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <section className="relative h-[60vh] w-full overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516035069371-29a1b2440342?w=1920&q=80')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-transparent" />
        <div className="relative z-10 flex h-full items-center justify-center px-6">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white text-center">
            About Us
          </h1>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-3xl font-bold text-text-primary mb-6">Our Story</h2>
              <p className="text-text-secondary text-lg leading-relaxed mb-6">
                Ahladha Productions was founded with a simple vision: to capture life's most precious moments with
                artistic excellence and genuine emotion. Based in Hyderabad, Telangana, we specialize in wedding
                photography, pre-wedding shoots, corporate photography, and videography.
              </p>
              <p className="text-text-secondary text-lg leading-relaxed mb-8">
                Every wedding, every event, every portrait tells a story. Our team of passionate photographers and
                videographers is dedicated to preserving those stories in the most beautiful way possible.
              </p>
              <Button asChild>
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>
            <div className="relative">
              <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl border border-border">
                <Image
  src="https://images.unsplash.com/photo-1519741497674-611481863152?w=800&q=80"
  alt="Our Team"
  className="w-full h-full object-cover"
  priority
  width={800}
  height={400}
/>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-brand-dark text-white">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl font-bold text-center mb-12">By the Numbers</h2>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label} className="p-6">
                <div className="text-4xl font-bold text-brand-primary mb-2">{stat.value}</div>
                <div className="text-brand-light text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl font-bold text-text-primary mb-12 text-center">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member) => (
              <Card key={member.name} className="hover:border-brand-primary/50 transition-all">
                <div className="relative h-48 overflow-hidden rounded-lg mb-4">
                  <Image
  src={member.image}
  alt={member.name}
  className="w-full h-full object-cover"
  priority
  width={300}
  height={300}
/>
                </div>
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <p className="text-sm text-brand-primary font-medium">{member.role}</p>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-text-secondary text-sm">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
