'use client'
import { Button } from '@/components/ui/button';
import { containerVariants, CreatePageCard, itemVariants } from '@/lib/constants';
import {motion} from 'framer-motion'
import RecentPrompts from '../GenerateAI/recent-prompts';
import { usePromptStore } from '@/store/usePromptStore';


export default function CreatePage ({
    onSelectOption
}:Readonly<{onSelectOption:(option:string)=>void}>)  {


    const prompts = usePromptStore((state)=>state.prompts);
    const setPage = usePromptStore((state)=>state.setPage);

  return (
   <motion.div
   variants={containerVariants}
   initial='hidden'
   animate='visible'
   className='space-y-8'
   >
    <motion.div
    variants={itemVariants}
    className='text-center space-y-2'
    >
        <h1 className='text-4xl font-bold text-primary'>
            How would you like to get started?
        </h1>
        <p className='text-foreground'>
            Choose your preferred method to begin
        </p>
    </motion.div>

    <motion.div
    className='grid gap-6 pb-8 md:grid-cols-3'
    variants={containerVariants}
    >
        {
            CreatePageCard.map((option)=>{
                return(
                    <motion.div key={option.type}
                    variants={itemVariants}
                    whileHover={{
                        scale:1.05,
                        rotate:1,
                        transition:{
                            duration:0.1
                        }
                    }}
                    className={`${option.highlight ? 'gradient-bg' : 'hover:gradient-bg border'} rounded-xl p-1 transition-all duration-300 ease-in-out`}
                    >

                        <motion.div 
                        className='w-full p-4 flex flex-col gap-y-6 items-start bg-white dark:bg-black rounded-xl'
                        whileHover={{
                            transition:{
                                duration:0.1
                            }
                        }}
                        >
                            <div className='flex flex-col items-start w-full gap-y-3'>
                                <div>
                                    <p className='text-primary text-lg font-semibold'>
                                        {option.title}
                                    </p>
                                    <p className={`${
                                        option.highlight ? 'text_nixon' :'tex-primary'
                                    } text-4xl font-bold`}>
                                        {option.highlightedText}
                                    </p>
                                </div>
                                <p className='text-accent-foreground'>
                                    {option.description}
                                </p>
                            </div>
                            <motion.div
                            className="self-end"
                            whileHover={{scale:1.05}}
                            whileTap={{scale:0.95}}
                            >
                                <Button
                                variant={option.highlight ? 'default' : 'outline'}
                                className={"w-fit rounded-xl font-bold"}
                                size={"sm"}
                                onClick={()=> onSelectOption(option.type)}
                                >
                                    {option.highlight ? 'Generate' :'Continue'}
                                </Button>
                                
                            </motion.div>

                        </motion.div>

                    </motion.div>
                )
            })
        }
    </motion.div>

    {
        prompts.length > 0 && <RecentPrompts/>
    }

   </motion.div>
     
  );
};
