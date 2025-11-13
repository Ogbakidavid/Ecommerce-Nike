import { Button } from "@/components/ui/button"
import { Input } from '@/components/ui/input'
import { Facebook, Twitter, Instagram, } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const Footer = () => {
    const footerLinks =[
        {
            title: 'about us',
            links: ['company', 'contact', 'careers', 'affiliates', 'stores'],
        },
        {
            title: 'useful links',
            links: ['support', 'refund', 'FAQ', 'feedback', 'stories'],
        },
        {
            title: 'products',
            links: ['air force', 'air jordan', 'blazer', 'crater', 'hippie'],
        },
    ];

    const newsletter = {
        title: 'Subscribe to our newsletter',
        placeholder: 'johndoe@email.com',
        button: 'join!',
        subTitle: 'follow us'
    }

    return (
        <footer className='text-black z-50'>
            <div className="container mx-auto px-3 lg:px-3.5 grid grid-cols-4">
                {footerLinks.map((section, i) => (
                    <div key={i}>
                        <h2>{section.title}</h2>
                        <ul>
                            {section.links.map((link, l) => (
                                <li key={l}>{link}</li>
                            ))}
                        </ul>
                    </div>
                ))}
                <div>
                    <h2>{newsletter.title}</h2>
                    <form className='flex -gap-2'>
                        <Input
                        type='email'
                        placeholder={newsletter.placeholder}
                        />
                        <Button type="submit">{newsletter.button}</Button>
                    </form>
                    <h4>{newsletter.subTitle}</h4>
                    <div>
                        <Facebook />
                        <Twitter />
                        <Instagram />
                        <FaWhatsapp size={26} />
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer