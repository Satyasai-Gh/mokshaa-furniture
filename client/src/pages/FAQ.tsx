import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  const faqs = [
    {
      question: "What is MOKSHAA's delivery area?",
      answer: "We currently offer white-glove delivery services to all major cities across India. For remote locations, please contact our support team to verify delivery availability."
    },
    {
      question: "How long does delivery take?",
      answer: "Standard delivery for in-stock items typically takes 5-7 business days. Custom or made-to-order pieces may take between 4-8 weeks depending on the craftsmanship required."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy for most items in their original condition. Please note that custom-made items and final sale pieces are non-returnable."
    },
    {
      question: "Do you offer assembly services?",
      answer: "Yes! Our white-glove delivery service includes professional assembly and placement of your furniture, as well as removal of all packaging materials."
    },
    {
      question: "What kind of warranty do you provide?",
      answer: "Most of our furniture comes with a comprehensive 10-year structural warranty, covering defects in materials and workmanship."
    },
    {
      question: "Can I customize the fabric or finish?",
      answer: "Absolutely. Many of our pieces offer customization options. You can explore these on individual product pages or visit one of our experience centers."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 py-20">
        <div className="container mx-auto px-4 md:px-8 max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4 text-center">Frequently Asked Questions</h1>
          <p className="text-muted-foreground text-center mb-12 text-lg">Everything you need to know about MOKSHAA products and services.</p>
          
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border/50">
                <AccordionTrigger className="text-left font-semibold text-lg hover:text-primary transition-colors py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </main>
      <Footer />
    </div>
  );
}
