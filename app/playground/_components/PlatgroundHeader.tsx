"use client";
import React from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'

const PlatgroundHeader = () => {
  const router = useRouter();

  return (
    <div className='flex justify-between items-center p-4 shadow bg-white'>
      <div className='flex items-center gap-3'>
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className='w-5 h-5' />
        </Button>
        <Image src={'/logo.svg'} alt='logo' width={40} height={40} />
      </div>

    </div>
  )
}

export default PlatgroundHeader
