'use client'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogTrigger } from '@/components/ui/dialog'
import { useState } from 'react'

export default function AppLink({ appLink, appName, content, icon }: { appLink: string, appId: string, appName: string, icon: React.ReactElement, content: string }) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size={'icon'}>
          {icon}
        </Button>
      </DialogTrigger>

      <DialogContent>
        <p>{content}</p>

        <DialogFooter>
          <Button className="w-full hover:bg-green-1 bg-green-1" onClick={() => { window.location.href = appLink }}>
            {icon}
            <span className='text-white flex gap-1'>
              <span>بازکردن</span>
              <span>{appName}</span>
              </span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>

  )

}
