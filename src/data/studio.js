export const email = ''
export const whatsapp = ''
export const people = []
export const socials = []
const message = "Hello NEYRA Studio, I'm interested in discussing a project. I'd like to know more about your services."
export const contacts = [
 ['WhatsApp', whatsapp && 'https://wa.me/'+whatsapp+'?text='+encodeURIComponent(message)],
 ['Email', email && 'mailto:'+email+'?subject=Project%20inquiry%20for%20NEYRA%20Studio']
]
