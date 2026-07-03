import{n as toESM}from"./rolldown-runtime-FPZURlb5.js";
import{Q as requireReact,d as StarIcon,y as PhoneIcon,E as MapPinIcon,W as CalendarIcon,F as ClockIcon,R as CheckCircleIcon,V as ChevronLeftIcon,B as ChevronRightIcon,i as UsersIcon,u as StethoscopeIcon,v as PillIcon,o as TruckIcon,S as MonitorIcon,w as MessageCircleIcon,s as AlertTriangleIcon,t as ZapIcon,Y as AwardIcon,c as TrendingUpIcon,l as TargetIcon,q as BellIcon,k as LifeBuoyIcon,J as BadgePercentIcon,g as ScaleIcon,a as UserCheckIcon}from"./icons-07i0Z_sB.js";
import{y as getJsxRuntime}from"./ui-Ce-VyAPg.js";
import{a as CardTitle,c as Button,i as CardHeader,n as Card,o as Footer,r as CardContent,s as Header,t as SEO}from"./SEO-CXZqMQsC.js";
import{t as Badge}from"./badge-BhdZjw-r.js";
import{t as FAQAccordion}from"./FAQAccordion-DuDZRaBx.js";

var jsx=getJsxRuntime();
var React=toESM(requireReact(),1);

var INITIAL_BOOKING_URL="https://shop.charac.co.uk/appointments/book/service/Weight%20Loss%20Treatment%20-%20Initial%20consultation?pharmacy=945&type=redirection";
var FOLLOWUP_BOOKING_URL="https://shop.charac.co.uk/appointments/book/service/Weight%20Loss%20Treatment%20%E2%80%93%20Follow-Up%20Appointment?pharmacy=945&type=redirection";
var WAITLIST_URL="/services/weight-loss-treatment/wegovy-tablets-waiting-list";
var GOOGLE_REVIEWS_URL="https://www.google.com/maps/search/?api=1&query=55.077353629155475,-1.5667047619153314";
var WHATSAPP_URL="https://wa.me/447780675847?text=Hi, I'd like to book a free weight loss consultation";

var trustPoints=[{icon:CheckCircleIcon,label:"Free consultation"},{icon:UserCheckIcon,label:"Face-to-face appointments available"},{icon:MonitorIcon,label:"Remote consultations available"},{icon:TruckIcon,label:"UK prescription delivery available"},{icon:LifeBuoyIcon,label:"Ongoing support included"},{icon:UsersIcon,label:"Local community pharmacy team"}];

var treatments=[{name:"Mounjaro",tag:"Weekly Injection",description:"Weekly injectable treatment used to support weight loss alongside diet and lifestyle changes. Available in different strengths depending on suitability and clinical review.",icon:PillIcon,cta:{label:"View Mounjaro prices",href:"#pricing"},available:!0},{name:"Wegovy Injection",tag:"Weekly Injection",description:"Weekly semaglutide injection for weight management, prescribed where clinically appropriate following consultation.",icon:PillIcon,cta:{label:"View Wegovy prices",href:"#pricing"},available:!0},{name:"Wegovy Tablets",tag:"Coming soon – Price TBC",description:"A new tablet option for weight management is expected soon. Join our waiting list and we will contact you when Wegovy tablets become available, pricing is confirmed and appointments can be booked.",icon:ZapIcon,cta:{label:"Join Wegovy Tablets Waiting List",href:WAITLIST_URL},available:!1}];

var mounjaroPrices=[{dose:"2.5mg",price:"\xA3159.97"},{dose:"5mg",price:"\xA3197.97"},{dose:"7.5mg",price:"\xA3248.97"},{dose:"10mg",price:"\xA3278.97"},{dose:"12.5mg",price:"\xA3288.97"},{dose:"15mg",price:"\xA3308.97"}];
var wegovyPrices=[{dose:"0.25mg",price:"\xA3145"},{dose:"0.5mg",price:"\xA3155"},{dose:"1mg",price:"\xA3185"},{dose:"1.7mg",price:"\xA3195"},{dose:"2.4mg",price:"\xA3269"}];
var pricingInclusions="Consultation, prescription, monitoring & face-to-face coaching";

var includedItems=[{icon:CheckCircleIcon,label:"Free initial consultation"},{icon:StethoscopeIcon,label:"Suitability assessment"},{icon:TrendingUpIcon,label:"Treatment advice"},{icon:PillIcon,label:"Private prescription where appropriate"},{icon:UsersIcon,label:"Face-to-face support at the pharmacy"},{icon:MonitorIcon,label:"Remote consultation option"},{icon:TruckIcon,label:"UK delivery option"},{icon:LifeBuoyIcon,label:"Face-to-face coaching"},{icon:TargetIcon,label:"Dose guidance"},{icon:AlertTriangleIcon,label:"Side effect support"},{icon:BellIcon,label:"Ongoing monitoring and follow-up"}];

var journeySteps=[{title:"Book your free consultation",text:"Reserve your slot online, by phone or WhatsApp – face-to-face or remote."},{title:"Complete your health assessment",text:"Tell us about your health, goals and medical history ahead of your appointment."},{title:"Speak with our pharmacy team",text:"Discuss suitable treatment options with our specialist prescribing pharmacist."},{title:"Start treatment if suitable",text:"Begin your plan the same day, with your prescription and first dose guidance."},{title:"Receive ongoing support, monitoring and coaching",text:"Regular check-ins, dose advice and face-to-face coaching at the pharmacy are included as you progress."},{title:"Review progress and adjust treatment where needed",text:"We monitor your results and adapt your plan to help you reach your goals safely."}];

var testimonials=[{name:"J. Thompson",location:"Cramlington",quote:"Friendly, professional and made me feel completely at ease. The face-to-face support has made a huge difference compared to an online-only service."},{name:"S. Patel",location:"Cramlington",quote:"Booking was easy and the pharmacist explained everything clearly. I like that I can just walk in and speak to someone if I have a question."},{name:"M. Wright",location:"Northumberland",quote:"Really pleased with the ongoing support and check-ins. It doesn't feel like I was just handed a prescription and left to get on with it."},{name:"K. Ahmed",location:"Cramlington",quote:"Convenient local pharmacy with a real clinic feel. The team were knowledgeable and I never felt rushed during my consultation."},{name:"L. Fenwick",location:"Northumberland",quote:"I appreciated being able to have a remote follow-up when I couldn't get into Cramlington. Great communication throughout."}];

var faqs=[{q:"Do I need a consultation before starting weight loss treatment?",a:"Yes. Every patient must complete a consultation with our specialist prescribing pharmacist so we can assess suitability before any treatment is prescribed."},{q:"Is the consultation free?",a:"Yes, your initial weight loss consultation is free, with no obligation to start treatment afterwards."},{q:"Do you offer face-to-face appointments?",a:"Yes, we are primarily a local, face-to-face clinic based at Northumbria Way Pharmacy in Cramlington, and you're welcome to visit us in person for every stage of your treatment."},{q:"Can I have a remote consultation?",a:"Yes. Where suitable, we offer remote consultations for patients who are unable to attend the pharmacy in person."},{q:"Can you deliver weight loss treatment in the UK?",a:"Yes, we offer UK prescription delivery where clinically appropriate, alongside collection in person at the pharmacy."},{q:"What is included in the price?",a:"Our prices include your consultation, prescription where suitable, ongoing support, dose guidance, monitoring and face-to-face coaching at the pharmacy."},{q:"Do you offer Mounjaro?",a:"Yes, we offer Mounjaro across a range of strengths, subject to a suitability assessment and clinical review."},{q:"Do you offer Wegovy?",a:"Yes, we offer Wegovy injections across a range of strengths, subject to a suitability assessment and clinical review."},{q:"Are Wegovy tablets available yet?",a:"Wegovy tablets (oral semaglutide) are coming soon and pricing is still to be confirmed. You can join our waiting list to be notified as soon as they're available."},{q:"How often do I need follow-up appointments?",a:"Follow-up frequency depends on your treatment plan and how you respond, and will be agreed with you by our prescribing pharmacist – ongoing monitoring is included in your price."},{q:"Can I speak to someone if I get side effects?",a:"Yes, our pharmacy team are available to support you with any side effects and can advise on dose changes where needed."},{q:"How do I book?",a:"You can book your free consultation online using our booking links, by calling the pharmacy, or by messaging us on WhatsApp."}];

var faqSchema={"@context":"https://schema.org","@type":"FAQPage","mainEntity":faqs.map(function(f){return{"@type":"Question","name":f.q,"acceptedAnswer":{"@type":"Answer","text":f.a}}})};

var W=function(){
  var carouselRef=React.useRef(null);
  var reviewsRef=React.useRef(null);
  var scrollCarousel=function(ref,dir){
    var node=ref.current;
    if(!node)return;
    node.scrollBy({left:dir*320,behavior:"smooth"});
  };

  return jsx.jsxs("div",{className:"min-h-screen wl-page",children:[
    jsx.jsx(SEO,{title:"Weight Loss Clinic Cramlington | Mounjaro & Wegovy | Northumbria Way Pharmacy",description:"Book a free weight loss consultation at Northumbria Way Pharmacy in Cramlington. Face-to-face and remote consultations available. Mounjaro, Wegovy and ongoing support included.",path:"/services/weight-loss-treatment"}),
    jsx.jsx("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify(faqSchema)}}),
    jsx.jsx(Header,{}),

    jsx.jsxs("main",{children:[

      jsx.jsx("section",{className:"section-hero",children:jsx.jsx("div",{className:"container mx-auto px-4 py-2",children:jsx.jsxs("div",{className:"max-w-3xl mx-auto text-center space-y-6",children:[
        jsx.jsxs("div",{className:"space-y-4",children:[
          jsx.jsx(Badge,{className:"bg-primary/10 text-primary border-primary/20 px-4 py-2 hover:bg-primary/10",children:"Local Weight Loss Clinic"}),
          jsx.jsx("h1",{className:"text-4xl lg:text-5xl font-bold leading-tight",children:"Weight Loss Clinic in Cramlington"}),
          jsx.jsx("p",{className:"text-xl text-muted-foreground",children:"Expert-led weight loss support from your local community pharmacy, with face-to-face consultations, ongoing monitoring and personalised treatment plans."}),
          jsx.jsxs("div",{className:"space-y-3 text-muted-foreground",children:[
            jsx.jsx("p",{children:"At Northumbria Way Pharmacy, we provide private weight loss consultations for patients looking for safe, structured and professional support. Our service is led by trained pharmacy professionals and includes expert advice, treatment options, regular follow-up, monitoring and face-to-face coaching."}),
            jsx.jsx("p",{children:"We are primarily a local face-to-face clinic, but we also offer remote consultations and prescription delivery across the UK where suitable."})
          ]})
        ]}),
        jsx.jsxs("div",{className:"flex flex-col sm:flex-row gap-4 justify-center",children:[
          jsx.jsx(Button,{asChild:!0,className:"w-full sm:w-auto bg-[#37ae5f] hover:bg-[#63ce87]",children:jsx.jsxs("a",{href:INITIAL_BOOKING_URL,target:"_blank",rel:"noopener noreferrer",className:"flex items-center justify-center space-x-2",children:[jsx.jsx(CalendarIcon,{className:"mr-2 h-4 w-4"}),"Book Initial Consultation"]})}),
          jsx.jsx(Button,{asChild:!0,className:"w-full sm:w-auto bg-[#37ae5f] hover:bg-[#63ce87]",children:jsx.jsxs("a",{href:FOLLOWUP_BOOKING_URL,target:"_blank",rel:"noopener noreferrer",className:"flex items-center justify-center space-x-2",children:[jsx.jsx(CalendarIcon,{className:"mr-2 h-4 w-4"}),"Book Follow-up Consultation"]})})
        ]}),
        jsx.jsx(Button,{asChild:!0,variant:"outline",className:"w-full sm:w-auto",children:jsx.jsxs("a",{href:"#pricing",className:"flex items-center justify-center space-x-2",children:[jsx.jsx(BadgePercentIcon,{className:"mr-2 h-4 w-4"}),"View treatment prices"]})}),
        jsx.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-xl mx-auto text-left",children:trustPoints.map(function(pt,idx){return jsx.jsxs("div",{className:"flex items-center space-x-2",children:[jsx.jsx(pt.icon,{className:"h-4 w-4 text-healthcare-green flex-shrink-0"}),jsx.jsx("span",{className:"text-sm",children:pt.label})]},idx);})}),
        jsx.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 pt-2",children:[
          jsx.jsxs(Badge,{variant:"outline",className:"flex items-center space-x-2 px-3 py-1.5",children:[jsx.jsx(ScaleIcon,{className:"h-4 w-4 text-healthcare-green"}),jsx.jsx("span",{children:"Mounjaro & Wegovy"})]}),
          jsx.jsxs(Badge,{variant:"outline",className:"flex items-center space-x-2 px-3 py-1.5",children:[jsx.jsx(UserCheckIcon,{className:"h-4 w-4 text-healthcare-green"}),jsx.jsx("span",{children:"Face-to-Face"})]})
        ]})
      ]})})}),

      jsx.jsx("section",{className:"py-12 bg-background",children:jsx.jsx("div",{className:"container mx-auto px-4",children:jsx.jsxs("div",{className:"max-w-3xl mx-auto text-center space-y-4",children:[
        jsx.jsx("h2",{className:"text-2xl lg:text-3xl font-bold",children:"Personalised Weight Loss Support That Goes Beyond a Prescription"}),
        jsx.jsx("p",{className:"text-muted-foreground",children:"Losing weight can be difficult without the right support. Our clinic is designed to help you understand your options, choose the most suitable treatment where appropriate, and stay supported throughout your journey."}),
        jsx.jsx("p",{className:"text-muted-foreground",children:"We do not simply issue a prescription and leave you to manage alone. Our service includes consultation, guidance, progress reviews, side effect support, dose advice, monitoring and face-to-face coaching as part of the price."}),
        jsx.jsx("p",{className:"text-muted-foreground",children:"Our coaching is delivered face-to-face at the pharmacy rather than online, so you get real accountability and support to help you achieve the best possible results from your treatment."})
      ]})})}),

      jsx.jsx("section",{className:"py-12 bg-accent/5",children:jsx.jsxs("div",{className:"container mx-auto px-4",children:[
        jsx.jsxs("div",{className:"flex items-center justify-between mb-6",children:[
          jsx.jsx("h2",{className:"text-2xl lg:text-3xl font-bold",children:"Private Weight Loss Treatment"}),
          jsx.jsxs("div",{className:"hidden sm:flex gap-2",children:[
            jsx.jsx("button",{"aria-label":"Scroll left",onClick:function(){scrollCarousel(carouselRef,-1);},className:"w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors",children:jsx.jsx(ChevronLeftIcon,{className:"h-4 w-4"})}),
            jsx.jsx("button",{"aria-label":"Scroll right",onClick:function(){scrollCarousel(carouselRef,1);},className:"w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors",children:jsx.jsx(ChevronRightIcon,{className:"h-4 w-4"})})
          ]})
        ]}),
        jsx.jsx("div",{ref:carouselRef,className:"wl-carousel flex gap-6 pb-2",children:treatments.map(function(t,idx){return jsx.jsxs(Card,{className:"wl-carousel-item border-0 shadow-card relative",children:[
          !t.available&&jsx.jsx(Badge,{variant:"secondary",className:"absolute top-4 right-4",children:t.tag}),
          jsx.jsxs(CardHeader,{children:[
            jsx.jsx("div",{className:"w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-2",children:jsx.jsx(t.icon,{className:"h-6 w-6 text-primary"})}),
            jsx.jsx(CardTitle,{children:t.name}),
            t.available&&jsx.jsx(Badge,{className:"bg-primary/10 text-primary border-primary/20 hover:bg-primary/10 w-fit",children:t.tag})
          ]}),
          jsx.jsxs(CardContent,{className:"space-y-4",children:[
            jsx.jsx("p",{className:"text-sm text-muted-foreground",children:t.description}),
            jsx.jsx(Button,{asChild:!0,variant:t.available?"default":"outline",className:t.available?"w-full btn-medical":"w-full",children:jsx.jsx("a",{href:t.cta.href,children:t.cta.label})})
          ]})
        ]},idx);})})
      ]})}),

      jsx.jsx("section",{id:"pricing",className:"py-12 bg-background scroll-mt-24",children:jsx.jsxs("div",{className:"container mx-auto px-4",children:[
        jsx.jsxs("div",{className:"max-w-2xl mx-auto text-center space-y-3 mb-10",children:[
          jsx.jsx("h2",{className:"text-2xl lg:text-3xl font-bold",children:"Weight Loss Treatment Prices"}),
          jsx.jsx("p",{className:"text-muted-foreground",children:"Our prices include your consultation, prescription where suitable, ongoing support, monitoring and face-to-face coaching."})
        ]}),
        jsx.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8",children:[
          jsx.jsxs(Card,{className:"border-0 shadow-card overflow-hidden",children:[
            jsx.jsx(CardHeader,{children:jsx.jsxs(CardTitle,{className:"flex items-center space-x-2",children:[jsx.jsx(PillIcon,{className:"h-5 w-5 text-primary"}),jsx.jsx("span",{children:"Mounjaro Prices"})]})}),
            jsx.jsx(CardContent,{className:"p-0",children:jsx.jsxs("table",{className:"wl-price-table",children:[
              jsx.jsx("thead",{children:jsx.jsxs("tr",{children:[jsx.jsx("th",{children:"Dose / Strength"}),jsx.jsx("th",{children:"Price"}),jsx.jsx("th",{children:"What's included"})]})}),
              jsx.jsx("tbody",{children:mounjaroPrices.map(function(row,idx){return jsx.jsxs("tr",{children:[jsx.jsx("td",{className:"font-medium",children:row.dose}),jsx.jsx("td",{className:"font-semibold text-primary",children:row.price+" / month"}),jsx.jsx("td",{className:"text-muted-foreground",children:pricingInclusions})]},idx);})})
            ]})})
          ]}),
          jsx.jsxs(Card,{className:"border-0 shadow-card overflow-hidden",children:[
            jsx.jsx(CardHeader,{children:jsx.jsxs(CardTitle,{className:"flex items-center space-x-2",children:[jsx.jsx(PillIcon,{className:"h-5 w-5 text-primary"}),jsx.jsx("span",{children:"Wegovy Injection Prices"})]})}),
            jsx.jsx(CardContent,{className:"p-0",children:jsx.jsxs("table",{className:"wl-price-table",children:[
              jsx.jsx("thead",{children:jsx.jsxs("tr",{children:[jsx.jsx("th",{children:"Dose / Strength"}),jsx.jsx("th",{children:"Price"}),jsx.jsx("th",{children:"What's included"})]})}),
              jsx.jsx("tbody",{children:wegovyPrices.map(function(row,idx){return jsx.jsxs("tr",{children:[jsx.jsx("td",{className:"font-medium",children:row.dose}),jsx.jsx("td",{className:"font-semibold text-primary",children:row.price+" / month"}),jsx.jsx("td",{className:"text-muted-foreground",children:pricingInclusions})]},idx);})})
            ]})})
          ]})
        ]}),
        jsx.jsx(Card,{className:"border-0 shadow-card bg-gradient-to-r from-primary/5 to-primary/10 max-w-3xl mx-auto",children:jsx.jsxs(CardContent,{className:"p-6 flex flex-col sm:flex-row items-center justify-between gap-4",children:[
          jsx.jsxs("div",{children:[
            jsx.jsxs("div",{className:"flex items-center space-x-2 mb-1",children:[jsx.jsx(ZapIcon,{className:"h-5 w-5 text-primary"}),jsx.jsx("h3",{className:"font-semibold",children:"Wegovy Tablets / Oral Semaglutide"})]}),
            jsx.jsx("p",{className:"text-sm text-muted-foreground",children:"Coming soon – Price TBC. A new tablet option for weight management is expected soon."})
          ]}),
          jsx.jsx(Button,{asChild:!0,className:"btn-medical whitespace-nowrap",children:jsx.jsx("a",{href:WAITLIST_URL,children:"Join Wegovy Tablets Waiting List"})})
        ]})})
      ]})}),

      jsx.jsx("section",{className:"py-12 bg-accent/5",children:jsx.jsxs("div",{className:"container mx-auto px-4",children:[
        jsx.jsx("h2",{className:"text-2xl lg:text-3xl font-bold text-center mb-8",children:"What's Included In Your Weight Loss Programme?"}),
        jsx.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4",children:includedItems.map(function(item,idx){return jsx.jsx(Card,{className:"border-0 shadow-card",children:jsx.jsxs(CardContent,{className:"p-4 flex items-center space-x-3",children:[
          jsx.jsx("div",{className:"w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0",children:jsx.jsx(item.icon,{className:"h-5 w-5 text-primary"})}),
          jsx.jsx("span",{className:"text-sm font-medium",children:item.label})
        ]})},idx);})})
      ]})}),

      jsx.jsx("section",{className:"py-12 bg-background",children:jsx.jsxs("div",{className:"container mx-auto px-4",children:[
        jsx.jsx("h2",{className:"text-2xl lg:text-3xl font-bold text-center mb-8",children:"How It Works"}),
        jsx.jsx("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-6",children:journeySteps.map(function(step,idx){return jsx.jsx(Card,{className:"border-0 shadow-card",children:jsx.jsxs(CardContent,{className:"p-5 flex items-start space-x-4",children:[
          jsx.jsx("div",{className:"w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0",children:jsx.jsx("span",{className:"text-sm font-semibold text-primary",children:idx+1})}),
          jsx.jsxs("div",{children:[jsx.jsx("h3",{className:"font-semibold mb-1",children:step.title}),jsx.jsx("p",{className:"text-sm text-muted-foreground",children:step.text})]})
        ]})},idx);})})
      ]})}),

      jsx.jsx("section",{className:"py-12 bg-accent/5",children:jsx.jsx("div",{className:"container mx-auto px-4",children:jsx.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-8 items-center",children:[
        jsx.jsx("img",{src:"/cloudinary/pharmacy_po3cew.jpg",alt:"Northumbria Way Pharmacy & Clinic storefront in Cramlington",className:"w-full h-[360px] object-cover rounded-2xl shadow-medical"}),
        jsx.jsxs("div",{className:"space-y-4",children:[
          jsx.jsx("h2",{className:"text-2xl lg:text-3xl font-bold",children:"A Local Weight Loss Clinic You Can Actually Speak To"}),
          jsx.jsx("p",{className:"text-muted-foreground",children:"Unlike large online-only providers, Northumbria Way Pharmacy offers local, face-to-face care from a real community pharmacy team. Patients can visit us in person, ask questions, receive support and be monitored throughout their treatment."}),
          jsx.jsx("p",{className:"text-muted-foreground",children:"For patients who cannot attend the pharmacy, we can also offer remote consultations and UK prescription delivery where suitable."}),
          jsx.jsxs("div",{className:"flex items-center space-x-3 text-sm text-muted-foreground",children:[jsx.jsx(MapPinIcon,{className:"h-4 w-4 text-primary flex-shrink-0"}),jsx.jsx("span",{children:"Unit 1, Northumbria Health and Care Academy, Cramlington, NE23 6NZ"})]})
        ]})
      ]})})}),

      jsx.jsx("section",{className:"py-12 bg-background",children:jsx.jsxs("div",{className:"container mx-auto px-4",children:[
        jsx.jsxs("div",{className:"flex items-center justify-between mb-6",children:[
          jsx.jsxs("div",{children:[
            jsx.jsx("h2",{className:"text-2xl lg:text-3xl font-bold",children:"Trusted By Our Local Community"}),
            jsx.jsx("p",{className:"text-muted-foreground mt-1",children:"See what patients say about Northumbria Way Pharmacy and Clinic."})
          ]}),
          jsx.jsxs("div",{className:"hidden sm:flex gap-2",children:[
            jsx.jsx("button",{"aria-label":"Scroll left",onClick:function(){scrollCarousel(reviewsRef,-1);},className:"w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors",children:jsx.jsx(ChevronLeftIcon,{className:"h-4 w-4"})}),
            jsx.jsx("button",{"aria-label":"Scroll right",onClick:function(){scrollCarousel(reviewsRef,1);},className:"w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-secondary transition-colors",children:jsx.jsx(ChevronRightIcon,{className:"h-4 w-4"})})
          ]})
        ]}),
        jsx.jsx("div",{ref:reviewsRef,className:"wl-carousel flex gap-6 pb-2",children:testimonials.map(function(rev,idx){return jsx.jsx(Card,{className:"wl-carousel-item border-0 shadow-card",children:jsx.jsxs(CardContent,{className:"p-5 space-y-3",children:[
          jsx.jsx("div",{className:"flex space-x-1",children:[0,1,2,3,4].map(function(s){return jsx.jsx(StarIcon,{className:"h-4 w-4 text-yellow-500",fill:"currentColor"},s);})}),
          jsx.jsxs("p",{className:"text-sm text-muted-foreground italic",children:["“",rev.quote,"”"]}),
          jsx.jsxs("p",{className:"text-sm font-medium",children:[rev.name,", ",rev.location]})
        ]})},idx);})}),
        jsx.jsx("div",{className:"text-center mt-6",children:jsx.jsx(Button,{asChild:!0,variant:"outline",children:jsx.jsxs("a",{href:GOOGLE_REVIEWS_URL,target:"_blank",rel:"noopener noreferrer",className:"flex items-center justify-center space-x-2 w-fit mx-auto",children:[jsx.jsx(StarIcon,{className:"mr-2 h-4 w-4"}),"Read our reviews on Google"]})})})
      ]})}),

      jsx.jsx("section",{className:"py-12 bg-accent/5",children:jsx.jsx("div",{className:"container mx-auto px-4",children:jsx.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2 gap-8",children:[
        jsx.jsx(FAQAccordion,{faqs:faqs,title:"Frequently Asked Questions"}),
        jsx.jsxs("div",{className:"space-y-6",children:[
          jsx.jsx("h2",{className:"text-2xl lg:text-3xl font-bold",children:"Start Your Weight Loss Journey"}),
          jsx.jsx(Card,{className:"border-0 shadow-card",children:jsx.jsxs(CardContent,{className:"p-6 space-y-4",children:[
            jsx.jsx("p",{className:"text-muted-foreground",children:"Book your free consultation and speak to our pharmacy team about the treatment that's right for you."}),
            jsx.jsx(Button,{asChild:!0,className:"w-full bg-[#37ae5f] hover:bg-[#63ce87] text-white",children:jsx.jsxs("a",{href:INITIAL_BOOKING_URL,target:"_blank",rel:"noopener noreferrer",className:"flex items-center justify-center space-x-2",children:[jsx.jsx(CalendarIcon,{className:"mr-2 h-4 w-4"}),"Book Initial Consultation"]})}),
            jsx.jsx(Button,{asChild:!0,className:"w-full bg-[#37ae5f] hover:bg-[#63ce87] text-white",children:jsx.jsxs("a",{href:FOLLOWUP_BOOKING_URL,target:"_blank",rel:"noopener noreferrer",className:"flex items-center justify-center space-x-2",children:[jsx.jsx(CalendarIcon,{className:"mr-2 h-4 w-4"}),"Book Follow-up"]})}),
            jsx.jsxs(Button,{onClick:function(){window.open("tel:+447780675847","_self");},className:"w-full btn-medical",children:[jsx.jsx(PhoneIcon,{className:"mr-2 h-4 w-4"}),"Speak to our pharmacy team"]}),
            jsx.jsxs(Button,{onClick:function(){window.open(WHATSAPP_URL,"_blank");},variant:"outline",className:"w-full",children:[jsx.jsx(MessageCircleIcon,{className:"mr-2 h-4 w-4"}),"WhatsApp Us"]}),
            jsx.jsx(Button,{asChild:!0,variant:"ghost",className:"w-full",children:jsx.jsxs("a",{href:WAITLIST_URL,className:"flex items-center justify-center space-x-2",children:[jsx.jsx(AwardIcon,{className:"mr-2 h-4 w-4"}),"Join Wegovy Tablets Waiting List"]})})
          ]})}),
          jsx.jsx(Card,{className:"border-0 shadow-card",children:jsx.jsxs(CardContent,{className:"p-6 space-y-3",children:[
            jsx.jsxs("div",{className:"flex items-center space-x-2",children:[jsx.jsx(ClockIcon,{className:"h-5 w-5 text-primary"}),jsx.jsx("h3",{className:"font-semibold",children:"Service Hours"})]}),
            jsx.jsxs("div",{className:"flex justify-between text-sm",children:[jsx.jsx("span",{className:"font-medium",children:"Monday - Friday:"}),jsx.jsx("span",{children:"8:30 am – 6:30 pm"})]}),
            jsx.jsxs("div",{className:"flex justify-between text-sm",children:[jsx.jsx("span",{className:"font-medium",children:"Saturday:"}),jsx.jsx("span",{children:"9:00 am – 5:00 pm"})]}),
            jsx.jsxs("div",{className:"flex justify-between text-sm",children:[jsx.jsx("span",{className:"font-medium",children:"Sunday:"}),jsx.jsx("span",{children:"1:00 pm – 5:00 pm"})]}),
            jsx.jsx("div",{className:"bg-accent/10 border-l-4 border-accent p-3 rounded",children:jsx.jsx("p",{className:"text-sm font-medium text-accent",children:"We're here for you every day of the week!"})})
          ]})})
        ]})
      ]})})}),

    ]}),
    jsx.jsx(Footer,{}),

    jsx.jsxs("div",{className:"wl-mobile-cta fixed bottom-0 inset-x-0 z-50 bg-primary text-primary-foreground shadow-medical flex md:hidden",children:[
      jsx.jsxs("a",{href:INITIAL_BOOKING_URL,target:"_blank",rel:"noopener noreferrer",className:"flex-1 flex items-center justify-center space-x-2 py-3 font-medium text-sm",children:[jsx.jsx(CalendarIcon,{className:"h-4 w-4"}),jsx.jsx("span",{children:"Book Free Consultation"})]}),
      jsx.jsx("a",{href:"tel:+447780675847","aria-label":"Call the pharmacy",className:"flex items-center justify-center px-5 border-l border-primary-foreground/20",children:jsx.jsx(PhoneIcon,{className:"h-4 w-4"})})
    ]})
  ]});
};

export{W as default};
