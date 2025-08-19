import React, { useRef, useState } from 'react'
import { contactItems, contactPublicKey, contactServiceId, contactTemplateId } from './Utils'
import emailjs from '@emailjs/browser';
const Contact = ({cuRef}) => {
    const [canSend, setCanSend] = useState(true);
    const [formData, setFormData] = useState({});
    const handleChange = (obj) => {
        setFormData({ ...formData, [obj.target.name]: obj.target.value });
        // console.log(formData)
    }
   
    const ref = useRef(null);

    const sendEmail = (e) => {
        e.preventDefault();
        if(!canSend) return;
        setCanSend(false);
        emailjs.send(
            contactServiceId,
            contactTemplateId,
            {
                name: e.target.name.value,
                email: e.target.email.value,
                subject: e.target.subject.value,
                message: e.target.message.value,
            },
            contactPublicKey
        ).then(
            (result) => {
                ref.current.innerHTML = 'Successfully Sent';
                ref.current.classList.add('send-success');
        
                setTimeout(() => {
                    ref.current.classList.remove('send-success');
                    setCanSend(true);
                }, 3000);
                // console.log("Success:", result.text);
            },
            (error) => {
                console.log("Error:", error.text);
            }
        );

        e.target.name.value = '';
        e.target.email.value = '';
        e.target.subject.value = '';
        e.target.message.value = '';


        
    };

    return (
        <section  ref={cuRef} id='contact' className='first-load w-screen min-h-screen h-full bg-gray-900 flex flex-col gap-3 justify-start items-center px-0'>
            <h1 className='text-4xl font-bold bg-gradient-to-r bg-clip-text text-transparent from-blue-700 to-purple-600 text-center'>
                Get in Touch
            </h1>

            <div className='w-2/3 min-h-[500px] h-fit flex justify-center flex-wrap'>

                {/* Left side: contact info */}
                <div className='w-1/2 h-full min-w-fit flex flex-col items-center justify-start gap-12 ' style={{ padding: '15px 0' }}>
                    <div className='w-3/5 h-fit flex justify-center gap-4 items-center rounded-[10px]'>
                        <h2 className='text-white text-2xl font-bold'>Let's Connect</h2>
                    </div>
                    {contactItems.map((item, key) => (
                        <div key={key} className='scale-effect min-w-[350px] w-3/5 h-[70px] bg-gray-800 flex justify-start gap-4 items-center rounded-[10px]' style={{ padding: '0 15px' }}>
                            <div className='bg-gray-900 w-[45px] h-[45px] flex justify-center items-center rounded-[5px]'>
                                <i className={`scale-[1.4] fa-solid ${item.icon} bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-purple-600`}></i>
                            </div>
                            <div className='flex flex-col'>
                                <span className='text-white text-1/5 font-bold'>{item.title}</span>
                                <span className='text-gray-500 text-[14px] font-semibold'>{item.body}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Right side: contact form */}
                <div className='w-1/2 h-fit min-w-fit flex flex-col items-center justify-start gap-6' style={{ padding: '15px 0', minWidth: '350px' }}>
                    <h2 className='text-white text-2xl font-bold'>Contact</h2>
                    <form onSubmit={sendEmail} className='w-full max-w-[500px] h-fit bg-gray-900 p-6 rounded-[10px] flex flex-col gap-4'>
                        <div className='flex justify-between gap-3'>
                            <input
                                onChange={handleChange}
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                className="w-1/2 rounded-md h-[40px] bg-gray-800 border-[1px] border-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-600"
                                style={{ padding: '0 10px', fontFamily: 'monospace' }}
                            />
                            <input
                                onChange={handleChange}
                                type="email"
                                name="email"
                                placeholder="Your Email"
                                className=" w-1/2 rounded-md h-[40px]  bg-gray-800 border-[1px] border-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-600"
                                style={{ padding: '0 10px', fontFamily: 'monospace' }}
                            />
                        </div>

                        <input
                            onChange={handleChange}
                            type="text"
                            name="subject"
                            placeholder="Subject"
                            className="rounded-md h-[40px]  bg-gray-800 border-[1px] border-gray-700 text-white outline-none focus:ring-2 focus:ring-blue-600"
                            style={{ padding: '0 10px', fontFamily: 'monospace' }}
                        />
                        <textarea
                            onChange={handleChange}
                            name="message"
                            placeholder="Your Message"
                            rows="5"
                            className="rounded-md  bg-gray-800 border-[1px] border-gray-700 text-white outline-none resize-none focus:ring-2 focus:ring-blue-600"
                            style={{ padding: '10px 10px', fontFamily: 'monospace' }}
                        ></textarea>
                        <button 
                            type="submit"
                            className="scale-effect relative h-[50px] bg-gradient-to-r from-blue-700 to-purple-600 text-white font-semibold py-3 rounded-md hover:opacity-90 transition"
                        >
                            Send Message
                        <div ref={ref} className='w-full text-[0px] h-0  bg-red-400 absolute top-0 rounded-md flex justify-center items-center font-semibold'></div>
                        </button>
                    </form>
                </div>

            </div>
        </section>
    )
}

export default Contact
