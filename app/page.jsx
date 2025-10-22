import HeroSection from "../components/hero";
import { Card, CardContent } from "@/components/ui/card";
import React from "react";
import { features } from "../data/features";
import { howItWorks } from "../data/howItWorks";
import { it } from "node:test";
import { testimonial } from "../data/testimonial";
import Image from "next/image";
import { faqs } from "../data/faqs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from '@/components/ui/button'



export default function Home() {


  return <div>
    <div className="grid-background"></div>
    <HeroSection />

    <section className=" w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8">
          Everything You Need to Grow — All in One Place
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => {

            return (
              <Card key={feature.title || index} className=" border-2 border-pink-500 hover:border-primary transition-colors duration-300">
                <CardContent className="flex flex-col items-center text-center pt-6">
                  <div className="flex flex-col items-center justify-center">
                    {feature.icon}
                    <h3 className="text-lg font-semibold mt-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>



    <section className=" w-full py-12 md:py-24 bg-muted/50">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="flex flex-col items-center text-center p-6 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold">55+</h3>
            <p className="text-sm text-muted-foreground">Industry Experts</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold">100+</h3>
            <p className="text-sm text-muted-foreground">Success Stories</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold">30+</h3>
            <p className="text-sm text-muted-foreground">Companies Partnered</p>
          </div>
        </div>
      </div>
    </section>






    <section className=" w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold mb-4">

            Mission Control
          </h2>
          <p className=" text-muted-foreground ">
            Set Sail on Your Career Journey — 4 Steps to Greatnessy.
          </p>

        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {howItWorks.map((iteam, index) => {

            return (
              <div key={iteam.title || index} className="flex flex-col items-center text-center p-6 rounded-lg shadow-md">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                  {iteam.icon}
                </div>
                <h3 className=" font-semibold text-xl">{iteam.title}</h3>
                <p className=" text-muted-foreground">{iteam.description}</p>
              </div>

            );
          })}
        </div>
      </div>
    </section>







    <section className=" w-full py-12 md:py-24 lg:py-32 bg-muted/55">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8">
          Real Legends. Real Words.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonial.map((testimonial, index) => {

            return (
              <Card key={index} className=" border-2 border-pink-500 hover:border-primary transition-colors duration-300">
                <CardContent className="pt-6">
                  <div className=" flex flex-col space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="relative h-12 w-12 flex-shrink-0">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.author}
                          width={40}
                          height={40}
                          className="rounded-full mb-4"
                        />

                      </div>
                      <div>
                        <p className=" font-semibold">{testimonial.author}</p>
                        <p className=" text-sm text-muted-foreground">{testimonial.role}</p>
                        <p className="text-sm text-primary">{testimonial.company}</p>
                      </div>
                    </div>
                    <blockquote>
                      <p className="text-muted-foreground italic relative">
                        <span className="text-3xl text-primary absolute-top-4-left-2">
                          &quot;
                        </span>
                        {testimonial.quote}
                        <span className="text-3xl text-primary absolute-bottom-4">&quot;</span>
                      </p>
                    </blockquote>
                  </div>

                </CardContent>

              </Card>
            );
          })}
        </div>
      </div>
    </section>



    <section className=" w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-8 lg:px-16">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Frequently Asked Question
          </h2>
          <p className=" text-muted-foreground ">
            find the answers to common questions about our platform
          </p>

        </div>
        <div className=" max-w-6xl mx-auto">
          <Accordion type="single" collapsible>

          {faqs.map((faqs, index) => {

            return (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger>{faqs.question}</AccordionTrigger>
                <AccordionContent>
                  {faqs.answer}
                </AccordionContent>
              </AccordionItem>
              
            );
          })}
        </Accordion>
      </div>
    </div>
    </section>





<section className=" w-full ">
      <div className="mx-auto py-24 gradient rounded-lg">
        <div className="flex flex-col items-center justify-center space-y-4 text center max-w-3xl mx-auto">
          <h2 className="text-3xl tracking-tighter text-primary-foreground sm:text-4xl font-bold  md:text-5xl">
           Ready to Chase Your Big Dream?
          </h2>
          <p className="mx-auto max-w-[600px] text-blue-50  md:text-xl">
           
          Why guess your next step? Join the thousands using AI to master theirs.
          </p>
          <Link href={"/dashboard"} passHref>
          <Button
          size="lg"
          variant="secondary"
          className="h-11 mt-5 animate-bounce"
          >
            Start Your Journey Today <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          </Link>

        </div>
        
    </div>
    </section>
  </div>

  
}