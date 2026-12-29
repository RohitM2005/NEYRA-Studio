const defaults = {client:null,githubUrl:null,technologies:[],image:null,gallery:[],featured:true}
export const projects = [
 {
  ...defaults,id:'vishwakarma',slug:'vishwakarma',title:'Vishwakarma Group',
  category:'Corporate Website',status:'Website Prototype',tags:['Web Development'],art:'architecture',
  description:"A corporate website prototype designed to present the company’s services and digital presence.",
  liveUrl:'https://vishwakarma-website-prototype1.vercel.app/projects',
  caseStudy:{
   overview:'The prototype explores how Vishwakarma Group can introduce its services and projects through a corporate website.',
   challenge:'How can a prospective customer connect the services a company offers with examples of its work?',
   approach:'The concept puts the company’s work at the centre of its online presentation.',
   solution:'A web prototype with a dedicated projects destination.',
   features:['Company service presentation','Projects page'],
   outcome:'Website prototype available for review.'
  }
 },
 {
  ...defaults,id:'agentshield',slug:'agentshield',title:'AgentShield',
  category:'AI / Cybersecurity',status:'Project Prototype',tags:['AI & Automation'],art:'security',
  description:'An AI agent security concept exploring risk assessment, sensitive information and human approvals.',
  liveUrl:'https://agentshield-web-2507.onrender.com/',
  caseStudy:{
   overview:'AgentShield explores how teams could govern interactions between AI agents and business data.',
   challenge:'When should an agent pause and ask a person to review a potentially sensitive action?',
   approach:'The proposed workflow connects risk evaluation with a human approval step.',
   solution:'The concept would flag sensitive information, assess the interaction and route higher-risk decisions to a reviewer.',
   features:['AI interaction security','Sensitive data protection','Risk assessment','Human approval workflow','AI agent governance'],
   outcome:'Prototype stage. The capabilities described here are design goals. Implementation and security effectiveness have not been verified.'
  }
 }
]
