import{n as toESM}from"./rolldown-runtime-FPZURlb5.js";
import{Q as requireReact,W as CalendarIcon,V as ChevronLeftIcon,R as CheckCircleIcon,Z as ActivityIcon}from"./icons-07i0Z_sB.js";
import{y as getJsxRuntime}from"./ui-Ce-VyAPg.js";
import{a as CardTitle,c as Button,i as CardHeader,n as Card,o as Footer,r as CardContent,s as Header,t as SEO}from"./SEO-CXZqMQsC.js";
import{n as Input}from"./textarea-De7HgIV9.js";
import{o as useToast}from"./index-CZp5XzdT.js";

var jsx=getJsxRuntime();
var React=toESM(requireReact(),1);

var WEIGHT_LOSS_PAGE_URL="/services/weight-loss-treatment";
var EMAIL_PATTERN=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

var emptyForm={firstName:"",surname:"",dob:"",email:"",phone:"",consent:!1};

var W=function(){
  var stateHook=React.useState(emptyForm);
  var form=stateHook[0],setForm=stateHook[1];
  var submittingHook=React.useState(!1);
  var submitting=submittingHook[0],setSubmitting=submittingHook[1];
  var submittedHook=React.useState(!1);
  var submitted=submittedHook[0],setSubmitted=submittedHook[1];
  var toastApi=useToast();
  var toast=toastApi.toast;

  var handleChange=function(e){
    var target=e.target;
    var name=target.name;
    var value=target.type==="checkbox"?target.checked:target.value;
    setForm(function(prev){
      var next=Object.assign({},prev);
      next[name]=value;
      return next;
    });
  };

  var handleSubmit=async function(e){
    e.preventDefault();
    if(!form.firstName||!form.surname||!form.dob||!form.email||!form.phone){
      toast({title:"Missing information",description:"Please fill in every field before submitting.",variant:"destructive"});
      return;
    }
    if(!EMAIL_PATTERN.test(form.email)){
      toast({title:"Invalid email",description:"Please enter a valid email address.",variant:"destructive"});
      return;
    }
    if(!form.consent){
      toast({title:"Consent required",description:"Please tick the consent box to join the waiting list.",variant:"destructive"});
      return;
    }
    setSubmitting(!0);
    try{
      var res=await fetch("/api/send-waitinglist-email",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({firstName:form.firstName,surname:form.surname,dob:form.dob,email:form.email,phone:form.phone,consent:form.consent,submittedAt:new Date().toISOString()})});
      var data=await res.json().catch(function(){return{};});
      if(!res.ok){
        throw new Error(data.message||"Failed to submit waiting list request");
      }
      toast({title:"You're on the list!",description:"We'll be in touch when Wegovy tablets become available."});
      setForm(emptyForm);
      setSubmitted(!0);
    }catch(err){
      toast({title:"Something went wrong",description:"We couldn't submit your details. Please try again or call the pharmacy directly.",variant:"destructive"});
    }finally{
      setSubmitting(!1);
    }
  };

  return jsx.jsxs("div",{className:"min-h-screen",children:[
    jsx.jsx(SEO,{title:"Wegovy Tablets Waiting List",description:"Join the waiting list to be contacted when Wegovy tablets (oral semaglutide) become available at Northumbria Way Pharmacy in Cramlington.",path:"/services/weight-loss-treatment/wegovy-tablets-waiting-list"}),
    jsx.jsx(Header,{}),

    jsx.jsxs("main",{children:[
      jsx.jsx("section",{className:"section-hero",children:jsx.jsx("div",{className:"container mx-auto px-4 py-12",children:jsx.jsxs("div",{className:"max-w-2xl mx-auto text-center space-y-4",children:[
        jsx.jsx(Button,{asChild:!0,variant:"ghost",size:"sm",className:"mb-2",children:jsx.jsxs("a",{href:WEIGHT_LOSS_PAGE_URL,className:"flex items-center space-x-1",children:[jsx.jsx(ChevronLeftIcon,{className:"h-4 w-4"}),jsx.jsx("span",{children:"Back to Weight Loss page"})]})}),
        jsx.jsx("h1",{className:"text-4xl lg:text-5xl font-bold leading-tight",children:"Wegovy Tablets Waiting List"}),
        jsx.jsx("p",{className:"text-xl text-muted-foreground",children:"Wegovy tablets are expected to become available soon as a new oral weight loss treatment option. If you would like to be contacted when this service launches at Northumbria Way Pharmacy, please complete the short waiting list form below."}),
        jsx.jsx("p",{className:"text-muted-foreground",children:"Once Wegovy tablets become available, our pharmacy team will contact you with further information, pricing, suitability checks and appointment options."})
      ]})})}),

      jsx.jsx("section",{className:"py-12 bg-background",children:jsx.jsx("div",{className:"container mx-auto px-4",children:jsx.jsx("div",{className:"max-w-2xl mx-auto",children:

        submitted?jsx.jsx(Card,{className:"card-medical",children:jsx.jsxs(CardContent,{className:"p-8 text-center space-y-6",children:[
          jsx.jsx("div",{className:"w-14 h-14 mx-auto bg-primary/10 rounded-full flex items-center justify-center",children:jsx.jsx(CheckCircleIcon,{className:"h-8 w-8 text-primary"})}),
          jsx.jsx("h2",{className:"text-xl font-semibold",children:"Thank you. Your details have been submitted successfully."}),
          jsx.jsx("p",{className:"text-muted-foreground",children:"Our pharmacy team will contact you when Wegovy tablets become available."}),
          jsx.jsx(Button,{asChild:!0,className:"btn-medical",children:jsx.jsx("a",{href:WEIGHT_LOSS_PAGE_URL,children:"Back to Weight Loss page"})})
        ]})}):jsx.jsxs(Card,{className:"card-medical",id:"waiting-list-form",children:[
          jsx.jsx(CardHeader,{children:jsx.jsxs(CardTitle,{className:"text-2xl flex items-center space-x-2",children:[jsx.jsx(ActivityIcon,{className:"h-6 w-6 text-primary"}),jsx.jsx("span",{children:"Join the Waiting List"})]})}),
          jsx.jsx(CardContent,{children:jsx.jsxs("form",{onSubmit:handleSubmit,className:"space-y-6",children:[
            jsx.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[
              jsx.jsxs("div",{className:"space-y-2",children:[
                jsx.jsx("label",{htmlFor:"firstName",className:"text-sm font-medium",children:"First Name *"}),
                jsx.jsx(Input,{id:"firstName",name:"firstName",value:form.firstName,onChange:handleChange,required:!0,placeholder:"Your first name",className:"medical-focus"})
              ]}),
              jsx.jsxs("div",{className:"space-y-2",children:[
                jsx.jsx("label",{htmlFor:"surname",className:"text-sm font-medium",children:"Surname *"}),
                jsx.jsx(Input,{id:"surname",name:"surname",value:form.surname,onChange:handleChange,required:!0,placeholder:"Your surname",className:"medical-focus"})
              ]})
            ]}),
            jsx.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:[
              jsx.jsxs("div",{className:"space-y-2",children:[
                jsx.jsx("label",{htmlFor:"dob",className:"text-sm font-medium",children:"Date of Birth *"}),
                jsx.jsx(Input,{id:"dob",name:"dob",type:"date",value:form.dob,onChange:handleChange,required:!0,className:"medical-focus"})
              ]}),
              jsx.jsxs("div",{className:"space-y-2",children:[
                jsx.jsx("label",{htmlFor:"phone",className:"text-sm font-medium",children:"Phone Number *"}),
                jsx.jsx(Input,{id:"phone",name:"phone",type:"tel",value:form.phone,onChange:handleChange,required:!0,placeholder:"Your phone number",className:"medical-focus"})
              ]})
            ]}),
            jsx.jsxs("div",{className:"space-y-2",children:[
              jsx.jsx("label",{htmlFor:"email",className:"text-sm font-medium",children:"Email Address *"}),
              jsx.jsx(Input,{id:"email",name:"email",type:"email",value:form.email,onChange:handleChange,required:!0,placeholder:"your.email@example.com",className:"medical-focus"})
            ]}),
            jsx.jsxs("div",{className:"flex items-start space-x-3 bg-secondary/50 p-4 rounded-lg",children:[
              jsx.jsx("input",{type:"checkbox",id:"consent",name:"consent",checked:form.consent,onChange:handleChange,required:!0,className:"mt-1 h-4 w-4 rounded border-input flex-shrink-0",style:{accentColor:"hsl(var(--primary))"}}),
              jsx.jsx("label",{htmlFor:"consent",className:"text-sm text-muted-foreground",children:"I consent to Northumbria Way Pharmacy contacting me about the Wegovy Tablets Waiting List, including availability, pricing and appointment options."})
            ]}),
            jsx.jsxs(Button,{type:"submit",className:"btn-medical w-full",disabled:submitting,children:[
              jsx.jsx(CalendarIcon,{className:"h-4 w-4 mr-2"}),
              submitting?"Submitting...":"Join Waiting List"
            ]}),
            jsx.jsx("p",{className:"text-xs text-muted-foreground text-center",children:"Your details will only be used to contact you about the Wegovy Tablets Waiting List and related appointment availability. We will not use this form to provide medical advice or confirm treatment suitability."})
          ]})})
        ]})

      })})}),

    ]}),
    jsx.jsx(Footer,{})
  ]});
};

export{W as default};
