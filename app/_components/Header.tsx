"use client";

import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { SignInButton, useUser } from '@clerk/nextjs'

const MenuOptions = [
  {
    name: 'Home',
    path: '/'
  },
  {
    name: 'Pricing',
    path: '/pricing'
  },
  {
    name: 'Docs',
    path: '/docs'
  },
  {
    name: 'Contact Us',
    path: '/contact-us'
  },
  {
    name: 'AI Image Gen',
    path: '/image-generator'
  },
  {
    name: 'VisionCraft',
    path: '/vision-craft'
  },
  {
    name: 'Web Assets',
    path: '/3d-hologram'
  },
  {
    name: 'MotionCraft',
    path: '/motion-craft'
  }
]

const Header = () => {
  const { user, isLoaded } = useUser();

  return (
    <div className='sticky top-0 z-50 flex items-center justify-between p-4 shadow-sm bg-white/80 backdrop-blur-md border-b border-gray-100 transition-all'>
      {/* Logo Section */}
      <div className='flex gap-2 items-center'>
        <Image src="/logo-craftly.png" alt="logo" width={35} height={35} loading="eager" />
        <h2 className='font-extrabold text-2xl tracking-tighter bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 bg-clip-text text-transparent hover:scale-105 transition-transform cursor-pointer drop-shadow-sm font-sans italic'>
          Craftly<span className='not-italic'>AI</span>
        </h2>
      </div>

      {/* Menu Buttons */}
      <div className='flex gap-3'>
        {MenuOptions.map((menu, index) => (
          <Link key={index} href={menu.path}>
            <Button
              variant='ghost'
              className={`transition-all duration-300 ${menu.name === 'AI Image Gen' || menu.name === 'Web Assets' || menu.name === 'VisionCraft' || menu.name === 'MotionCraft'
                ? 'text-purple-600 font-bold bg-purple-50 hover:bg-purple-100'
                : 'text-gray-600 font-medium hover:text-purple-600 hover:bg-gray-50'
                }`}
            >
              {menu.name}
              {(menu.name === 'AI Image Gen' || menu.name === 'Web Assets' || menu.name === 'VisionCraft' || menu.name === 'MotionCraft') && (
                <span className="ml-1 flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
                </span>
              )}
            </Button>
          </Link>
        ))}
      </div>

      {/* Action Buttons */}
      <div className='flex gap-2'>
        {isLoaded && !user && (
          <SignInButton mode='modal' forceRedirectUrl='/workspace'>
            <Button>
              Get Started <ArrowRight />
            </Button>
          </SignInButton>
        )}

        {user && (
          <Link href='/workspace'>
            <Button>Get Started</Button>
          </Link>
        )}
      </div>
    </div>
  )
}

export default Header
