import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Spinner } from '@/components/ui/spinner'
import type { CustomModalProps } from '@/interface/interface'

const CustomModal = ({open,onOpenChange,primaryAction,primaryDisabled,primaryLabel,secondaryLabel,children,title,description,classname}:CustomModalProps) => {
  return (
   <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className={`max-h-[70vh] overflow-y-auto rounded-xl p-4 border-2 ${classname}`}>
        
        <DialogHeader>
             <DialogTitle>{title}</DialogTitle>
            {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        

        <div>
            {children}
        </div>
        <DialogFooter>
        <div className='flex'>
            {secondaryLabel && <DialogClose asChild>
                <Button variant="outline">{secondaryLabel}</Button>
                </DialogClose>}

            {primaryLabel && <Button onClick={primaryAction} disabled={primaryDisabled}>{primaryDisabled?<div className='flex '>
                <span>{primaryLabel}</span>
                <Spinner/>
            </div>:<span>{primaryLabel}</span>}</Button>}
        </div>
        </DialogFooter>
    </DialogContent>
   </Dialog> 
  )
}

export default CustomModal