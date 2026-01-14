import { Button } from '@/components/ui/button'
import React, { Suspense } from 'react'
import Header from './_components/Header'
import Hero from './_components/Hero'
import FeatureMarquee from './_components/FeatureMarquee'
import Features from './_components/Features'
import HowItWorks from './_components/HowItWorks'
import Testimonials from './_components/Testimonials'
import FAQ from './_components/FAQ'
import Footer from './_components/Footer'
import ImageGenFeatures from './_components/ImageGenFeatures'
import WebsiteBuilderShowcase from './_components/WebsiteBuilderShowcase'

const page = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <Suspense fallback={<div>Loading...</div>}>
          <Hero />
        </Suspense>
        <FeatureMarquee />
        <WebsiteBuilderShowcase />
        <Features />
        <HowItWorks />
        <ImageGenFeatures />
        <Testimonials />
        <FAQ />

        {/* CTA Section */}
        <section className="py-20 bg-blue-600 text-white text-center">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Build Your Dream Site?</h2>
            <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto">
              Join thousands of users who are creating professional websites in minutes with our AI-powered tool.
            </p>
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-bold px-8 h-12 text-lg shadow-xl">
              Start Building for Free
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default page