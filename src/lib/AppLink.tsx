'use client'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogTrigger } from '@/components/ui/dialog'
import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'

export default function AppLink({ appLink, appName, icon, appId }: { appLink: string, appId: string, appName: string, icon: React.ReactElement }) {
  const [open, setOpen] = useState(false)
  const [copyRefId, setCopyRefId] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size={'icon'}>
          {icon}
        </Button>
      </DialogTrigger>

      <DialogContent>
        <button onClick={async () => {
          try {
            await navigator.clipboard.writeText(appId ? appId : '')
            setCopyRefId(true)
          } catch {
            toast.error('کپی کردن انجام نشد ❌')
          }
        }} className="text-sm text-gray-500 dark:text-gray-400 mb-4 flex justify-center items-center gap-1">
          {copyRefId ? <Check size={15} className="text-gray-500 dark:text-gray-400" /> : <Copy size={15} className="text-gray-500 dark:text-gray-400" />}
          <h3 className="text-[14px] dark:text-gray-400">
            {`آیدی : ${appId}`}
          </h3>
        </button>
        <DialogFooter>
          <Button className="w-full hover:bg-green-1 bg-green-1" onClick={() => { window.location.href = appLink }}>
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
