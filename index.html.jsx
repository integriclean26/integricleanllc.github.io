import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Flame, ShieldCheck, MapPin, Phone, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function IntegricleanWebsite() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-700 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Integriclean LLC
            </h1>
            <p className="mt-4 text-xl text-gray-200">
              Professional Commercial Exhaust Hood Cleaning
            </p>
            <p className="mt-4 max-w-xl text-gray-300">
              NFPA 96–compliant kitchen exhaust system cleaning serving South Carolina, Georgia, and North Carolina.
            </p>
            <div className="mt-8 flex gap-4">
              <Button className="text-lg px-6 py-5">Request a Quote</Button>
              <Button variant="outline" className="text-lg px-6 py-5 text-white border-white">
                Call Now
              </Button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/10 rounded-2xl p-8 shadow-lg"
          >
            <ul className="space-y-4 text-lg">
              <li className="flex items-center gap-3"><ShieldCheck /> NFPA 96 Compliant</li>
              <li className="flex items-center gap-3"><Flame /> Fire Risk Reduction</li>
              <li className="flex items-center gap-3"><MapPin /> Multi‑State Service Coverage</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {["Exhaust Hood Cleaning", "Duct & Fan Cleaning", "Rooftop Grease Containment"].map(
            (service) => (
              <Card key={service} className="rounded-2xl shadow-md">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold mb-3">{service}</h3>
                  <p className="text-gray-600">
                    Thorough commercial kitchen cleaning performed to code with detailed before-and-after documentation.
                  </p>
                </CardContent>
              </Card>
            )
          )}
        </div>
      </section>

      {/* Service Area */}
      <section className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <h2 className="text-3xl font-bold text-center mb-8">Service Areas</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-10">
            We proudly serve restaurants, hotels, hospitals, and commercial kitchens across the Southeast.
          </p>
          <div className="flex justify-center gap-6 text-lg font-medium">
            <span className="px-6 py-3 bg-gray-100 rounded-xl">South Carolina</span>
            <span className="px-6 py-3 bg-gray-100 rounded-xl">Georgia</span>
            <span className="px-6 py-3 bg-gray-100 rounded-xl">North Carolina</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Stay Compliant & Protected?</h2>
          <p className="text-gray-300 mb-8">
            Schedule your professional exhaust hood cleaning today.
          </p>
          <Button className="text-lg px-8 py-6">Get Your Free Quote</Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg">Integriclean LLC</h3>
            <p className="text-gray-600 mt-2">Quality Over Quantity</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Contact</h4>
            <p className="flex items-center gap-2 text-gray-600"><Phone size={16}/> (XXX) XXX‑XXXX</p>
            <p className="flex items-center gap-2 text-gray-600"><Mail size={16}/> info@integriclean.com</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2">Compliance</h4>
            <p className="text-gray-600">NFPA 96 Standard</p>
          </div>
        </div>
        <div className="text-center text-sm text-gray-500 pb-6">
          © {new Date().getFullYear()} Integriclean LLC. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
